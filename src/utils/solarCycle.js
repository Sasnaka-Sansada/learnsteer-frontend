import { flushSync } from 'react-dom';

/**
 * Solar Cycle & Network Geolocation Utility
 *
 * Determines the user's approximate coordinates via IP geolocation (no browser
 * permission prompt) and computes exact local sunrise & sunset times using the
 * NOAA solar calculation equations.
 *
 * Transition behavior:
 *  - Daytime:   nightFactor = 0, sunsetGlow = 0
 *  - Sunset:    starts at exact sunset and eases smoothly to full night over
 *               TRANSITION_MINUTES (45 min) with a warm sunset glow curve.
 *  - Nighttime: nightFactor = 1, sunsetGlow = 0
 *  - Sunrise:   starts at exact sunrise and eases smoothly back to light mode
 *               over TRANSITION_MINUTES (45 min) with a gentle dawn glow.
 */

const LOCATION_CACHE_KEY = 'ls_solar_location_v1';
const LOCATION_CACHE_TTL_MS = 6 * 60 * 60 * 1000; // 6 hours
const TRANSITION_MINUTES = 45;

export const THEME_PREF_KEY = 'ls_solar_theme_pref_v1';
export const THEME_CHANGE_EVENT = 'ls-solar-theme-change';

/**
 * Returns the user's theme preference: 'light' (default for first-time users),
 * 'auto' (follows sunrise/sunset), or 'dark'.
 */
export function getThemePreference() {
    try {
        const val = localStorage.getItem(THEME_PREF_KEY);
        if (val === 'light' || val === 'dark' || val === 'auto') {
            return val;
        }
    } catch {
        // Ignore storage errors
    }
    return 'light';
}

/**
 * Returns cached IP geolocation coordinates synchronously if present, else Colombo fallback.
 */
export function getCachedCoordinates() {
    try {
        const cachedRaw = localStorage.getItem(LOCATION_CACHE_KEY);
        if (cachedRaw) {
            const cached = JSON.parse(cachedRaw);
            if (cached && typeof cached.lat === 'number' && typeof cached.lon === 'number') {
                return { lat: cached.lat, lon: cached.lon };
            }
        }
    } catch {
        // Ignore storage errors
    }
    return { lat: DEFAULT_LOCATION.lat, lon: DEFAULT_LOCATION.lon };
}

/**
 * Resolves the target solar visual state for any theme preference ('light' | 'dark' | 'auto').
 */
export function resolveThemeSolarState(pref, coords) {
    if (pref === 'light') {
        return { phase: 'day', nightFactor: 0, sunsetGlow: 0 };
    }
    if (pref === 'dark') {
        return { phase: 'night', nightFactor: 1, sunsetGlow: 0 };
    }
    const loc = coords && typeof coords.lat === 'number' && typeof coords.lon === 'number'
        ? coords
        : getCachedCoordinates();
    return computeSolarState(new Date(), loc.lat, loc.lon);
}

/**
 * Applies solar CSS attributes and variables directly onto <html>.
 */
export function applySolarRootAttributes(state) {
    if (typeof document === 'undefined' || !state) return;
    const root = document.documentElement;
    root.setAttribute('data-solar-active', 'true');
    root.setAttribute('data-solar-phase', state.phase);
    root.style.setProperty('--solar-night', state.nightFactor.toFixed(4));
    root.style.setProperty('--solar-glow', state.sunsetGlow.toFixed(4));
}

function getTransitionOrigin(originEvent) {
    if (typeof window === 'undefined') return { x: 0, y: 0 };

    if (originEvent) {
        if (typeof originEvent.clientX === 'number' && typeof originEvent.clientY === 'number' &&
            (originEvent.clientX !== 0 || originEvent.clientY !== 0)) {
            return { x: originEvent.clientX, y: originEvent.clientY };
        }
        const target = originEvent.currentTarget || originEvent.target;
        if (target && typeof target.getBoundingClientRect === 'function') {
            const rect = target.getBoundingClientRect();
            return {
                x: rect.left + rect.width / 2,
                y: rect.top + rect.height / 2,
            };
        }
    }

    return { x: window.innerWidth - 64, y: 36 };
}

let fastFallbackTimer = null;

/**
 * Persists the user's theme preference and triggers a smooth circular View Transition
 * expanding from the clicked control when supported by the browser.
 */
export function setThemePreference(pref, originEvent = null, onSyncUpdate = null) {
    const valid = pref === 'auto' || pref === 'dark' ? pref : 'light';
    try {
        localStorage.setItem(THEME_PREF_KEY, valid);
    } catch {
        // Ignore storage errors
    }

    if (typeof window === 'undefined' || typeof document === 'undefined') {
        return valid;
    }

    const root = document.documentElement;
    const prefersReducedMotion =
        window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSolarActive = root.getAttribute('data-solar-active') === 'true';

    const applyUpdate = () => {
        if (isSolarActive) {
            applySolarRootAttributes(resolveThemeSolarState(valid));
        }
        if (typeof onSyncUpdate === 'function') {
            onSyncUpdate(valid);
        }
        window.dispatchEvent(new CustomEvent(THEME_CHANGE_EVENT, { detail: valid }));
    };

    if (!prefersReducedMotion && typeof document.startViewTransition === 'function') {
        const { x, y } = getTransitionOrigin(originEvent);
        const endRadius = Math.hypot(
            Math.max(x, window.innerWidth - x),
            Math.max(y, window.innerHeight - y)
        );

        root.setAttribute('data-theme-vt', 'true');

        try {
            const transition = document.startViewTransition(() => {
                flushSync(applyUpdate);
            });

            transition.ready
                .then(() => {
                    root.animate(
                        {
                            clipPath: [
                                `circle(0px at ${x}px ${y}px)`,
                                `circle(${endRadius}px at ${x}px ${y}px)`,
                            ],
                        },
                        {
                            duration: 620,
                            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
                            pseudoElement: '::view-transition-new(root)',
                        }
                    );
                })
                .catch(() => {
                    // Ignore interrupted transitions
                });

            transition.finished
                .catch(() => { })
                .finally(() => {
                    root.removeAttribute('data-theme-vt');
                });
        } catch {
            root.removeAttribute('data-theme-vt');
            applyUpdate();
        }

        return valid;
    }

    // Fallback for browsers without View Transitions API
    if (!prefersReducedMotion) {
        root.setAttribute('data-theme-fast', 'true');
        if (fastFallbackTimer) clearTimeout(fastFallbackTimer);
        fastFallbackTimer = setTimeout(() => {
            root.removeAttribute('data-theme-fast');
        }, 500);
    }

    applyUpdate();
    return valid;
}

// Fallback coordinates (Colombo, Sri Lanka) if network geo lookup is blocked/offline
const DEFAULT_LOCATION = {
    lat: 6.9271,
    lon: 79.8612,
    city: 'Colombo',
    country: 'Sri Lanka',
    fallback: true,
};

const DEG2RAD = Math.PI / 180;
const RAD2DEG = 180 / Math.PI;

/**
 * Fetch user's approximate location via network IP (no device permission needed).
 * Cached in localStorage for 6 hours.
 */
export async function getNetworkLocation() {
    try {
        const cachedRaw = localStorage.getItem(LOCATION_CACHE_KEY);
        if (cachedRaw) {
            const cached = JSON.parse(cachedRaw);
            if (
                cached &&
                typeof cached.lat === 'number' &&
                typeof cached.lon === 'number' &&
                Date.now() - (cached.timestamp || 0) < LOCATION_CACHE_TTL_MS
            ) {
                return cached;
            }
        }
    } catch {
        // Ignore storage parse errors
    }

    // Primary: ipwho.is (HTTPS, CORS-enabled, no key required)
    const providers = [
        async () => {
            const res = await fetch('https://ipwho.is/', { signal: AbortSignal.timeout(5000) });
            if (!res.ok) throw new Error('ipwho.is failed');
            const data = await res.json();
            if (!data.success || typeof data.latitude !== 'number' || typeof data.longitude !== 'number') {
                throw new Error('ipwho.is invalid payload');
            }
            return {
                lat: data.latitude,
                lon: data.longitude,
                city: data.city || '',
                country: data.country || '',
                fallback: false,
            };
        },
        // Secondary: geojs.io (HTTPS, CORS-enabled, no key required)
        async () => {
            const res = await fetch('https://get.geojs.io/v1/ip/geo.json', {
                signal: AbortSignal.timeout(5000),
            });
            if (!res.ok) throw new Error('geojs failed');
            const data = await res.json();
            const lat = parseFloat(data.latitude);
            const lon = parseFloat(data.longitude);
            if (Number.isNaN(lat) || Number.isNaN(lon)) {
                throw new Error('geojs invalid coords');
            }
            return {
                lat,
                lon,
                city: data.city || '',
                country: data.country || '',
                fallback: false,
            };
        },
    ];

    for (const fetchProvider of providers) {
        try {
            const loc = await fetchProvider();
            const payload = { ...loc, timestamp: Date.now() };
            try {
                localStorage.setItem(LOCATION_CACHE_KEY, JSON.stringify(payload));
            } catch {
                // Ignore storage quota errors
            }
            return payload;
        } catch {
            // Try next provider
        }
    }

    return DEFAULT_LOCATION;
}

/**
 * NOAA Solar Calculation for exact local sunrise & sunset times on a given Date.
 * Uses solar zenith 90.833° (accounts for atmospheric refraction + solar radius).
 */
export function getSunTimes(date, lat, lon) {
    const year = date.getFullYear();
    const month = date.getMonth();
    const day = date.getDate();

    // Day of year (1..366)
    const startOfYear = new Date(year, 0, 0);
    const diff = new Date(year, month, day) - startOfYear;
    const dayOfYear = Math.floor(diff / 86400000);

    // Fractional year (radians) at local noon
    const gamma = ((2 * Math.PI) / 365) * (dayOfYear - 1);

    // Equation of time (minutes)
    const eqTime =
        229.18 *
        (0.000075 +
            0.001868 * Math.cos(gamma) -
            0.032077 * Math.sin(gamma) -
            0.014615 * Math.cos(2 * gamma) -
            0.040849 * Math.sin(2 * gamma));

    // Solar declination angle (radians)
    const decl =
        0.006918 -
        0.399912 * Math.cos(gamma) +
        0.070257 * Math.sin(gamma) -
        0.006758 * Math.cos(2 * gamma) +
        0.000907 * Math.sin(2 * gamma) -
        0.002697 * Math.cos(3 * gamma) +
        0.00148 * Math.sin(3 * gamma);

    const latRad = lat * DEG2RAD;
    const zenithRad = 90.833 * DEG2RAD;

    const cosH =
        Math.cos(zenithRad) / (Math.cos(latRad) * Math.cos(decl)) -
        Math.tan(latRad) * Math.tan(decl);

    // Handle polar day / polar night edge cases gracefully
    if (cosH > 1) {
        // Sun never rises (polar night)
        return { sunrise: null, sunset: null, polarNight: true, polarDay: false };
    }
    if (cosH < -1) {
        // Sun never sets (polar day)
        return { sunrise: null, sunset: null, polarNight: false, polarDay: true };
    }

    const hourAngleDeg = Math.acos(cosH) * RAD2DEG;

    // UTC minutes from midnight
    const sunriseUTCMin = 720 - 4 * (lon + hourAngleDeg) - eqTime;
    const sunsetUTCMin = 720 - 4 * (lon - hourAngleDeg) - eqTime;

    const utcMidnight = Date.UTC(year, month, day, 0, 0, 0);
    const sunrise = new Date(utcMidnight + sunriseUTCMin * 60000);
    const sunset = new Date(utcMidnight + sunsetUTCMin * 60000);

    return { sunrise, sunset, polarNight: false, polarDay: false };
}

/**
 * Smooth cubic easing (smoothstep) for natural, unhurried transitions.
 */
function smoothstep(t) {
    const x = Math.max(0, Math.min(1, t));
    return x * x * (3 - 2 * x);
}

/**
 * Bell-shaped glow curve that rises gently, peaks around t = 0.35, and fades out at t = 1.
 */
function twilightGlowCurve(t) {
    const x = Math.max(0, Math.min(1, t));
    return Math.sin(Math.PI * Math.pow(x, 0.78));
}

/**
 * Computes the current solar theme state for a given timestamp and coordinates.
 *
 * @returns {{
 *   phase: 'day' | 'sunset' | 'night' | 'sunrise',
 *   nightFactor: number,   // 0 (full day) -> 1 (full night)
 *   sunsetGlow: number,    // 0 -> 1 warm amber/twilight glow during sunset/sunrise
 *   sunrise: Date | null,
 *   sunset: Date | null,
 * }}
 */
export function computeSolarState(now, lat, lon) {
    const { sunrise, sunset, polarNight, polarDay } = getSunTimes(now, lat, lon);

    if (polarNight) {
        return { phase: 'night', nightFactor: 1, sunsetGlow: 0, sunrise: null, sunset: null };
    }
    if (polarDay) {
        return { phase: 'day', nightFactor: 0, sunsetGlow: 0, sunrise: null, sunset: null };
    }

    const nowMs = now.getTime();
    const sunriseMs = sunrise.getTime();
    const sunsetMs = sunset.getTime();
    const transitionMs = TRANSITION_MINUTES * 60 * 1000;

    // 1. Before exact sunrise -> full night
    if (nowMs < sunriseMs) {
        return { phase: 'night', nightFactor: 1, sunsetGlow: 0, sunrise, sunset };
    }

    // 2. Morning sunrise transition: sunrise -> sunrise + 45 min (slowly returning to light mode)
    if (nowMs >= sunriseMs && nowMs < sunriseMs + transitionMs) {
        const progress = (nowMs - sunriseMs) / transitionMs; // 0 -> 1
        const nightFactor = 1 - smoothstep(progress);
        const sunsetGlow = twilightGlowCurve(progress) * 0.65; // softer warm dawn glow
        return { phase: 'sunrise', nightFactor, sunsetGlow, sunrise, sunset };
    }

    // 3. Daytime: sunrise + 45 min -> exact sunset
    if (nowMs >= sunriseMs + transitionMs && nowMs < sunsetMs) {
        return { phase: 'day', nightFactor: 0, sunsetGlow: 0, sunrise, sunset };
    }

    // 4. Evening sunset transition: exact sunset -> sunset + 45 min (slowly easing into night mode)
    if (nowMs >= sunsetMs && nowMs < sunsetMs + transitionMs) {
        const progress = (nowMs - sunsetMs) / transitionMs; // 0 -> 1
        const nightFactor = smoothstep(progress);
        const sunsetGlow = twilightGlowCurve(progress); // rich warm sunset glow
        return { phase: 'sunset', nightFactor, sunsetGlow, sunrise, sunset };
    }

    // 5. After sunset transition -> full night
    return { phase: 'night', nightFactor: 1, sunsetGlow: 0, sunrise, sunset };
}
