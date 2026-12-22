import { flushSync } from 'react-dom';

/**
 * Theme preference utility
 *
 * 'light' (default) and 'dark' are fixed. 'auto' follows the device setting
 * (`prefers-color-scheme: dark`); SolarThemeController listens for changes.
 * No location lookup and no network requests.
 */

const LEGACY_LOCATION_CACHE_KEY = 'ls_solar_location_v1';
const DARK_SCHEME_QUERY = '(prefers-color-scheme: dark)';

export const THEME_PREF_KEY = 'ls_solar_theme_pref_v1';
export const THEME_CHANGE_EVENT = 'ls-solar-theme-change';

/**
 * Returns the user's theme preference: 'light' (default for first-time users),
 * 'auto' (follows the device), or 'dark'.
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
 * The media query list for the device's dark-mode setting, or null if unsupported.
 */
export function getDarkSchemeQuery() {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return null;
    return window.matchMedia(DARK_SCHEME_QUERY);
}

/**
 * Removes the location cache written by older versions (IP lookup). Its value is never read.
 */
export function removeLegacyLocationCache() {
    try {
        localStorage.removeItem(LEGACY_LOCATION_CACHE_KEY);
    } catch {
        // Ignore storage errors
    }
}

/**
 * Resolves the visual state for a theme preference ('light' | 'dark' | 'auto').
 */
export function resolveThemeSolarState(pref) {
    if (pref === 'dark') {
        return { phase: 'night', nightFactor: 1, sunsetGlow: 0 };
    }
    if (pref === 'auto' && getDarkSchemeQuery()?.matches) {
        return { phase: 'night', nightFactor: 1, sunsetGlow: 0 };
    }
    return { phase: 'day', nightFactor: 0, sunsetGlow: 0 };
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
                .catch(() => {})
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
