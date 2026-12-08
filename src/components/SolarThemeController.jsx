import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
    getNetworkLocation,
    computeSolarState,
    getThemePreference,
    THEME_CHANGE_EVENT,
    THEME_PREF_KEY,
} from '../utils/solarCycle';

// Public / unauthenticated routes where automatic night mode should NOT apply
const PUBLIC_PATHS = new Set([
    '/',
    '/landing',
    '/about',
    '/contact',
    '/help',
    '/forum',
    '/privacy',
    '/terms',
    '/login',
    '/register',
]);

function isLoggedInPath(pathname) {
    const normalized = (pathname || '/').replace(/\/+$/, '') || '/';
    return !PUBLIC_PATHS.has(normalized);
}

/**
 * SolarThemeController
 *
 * Automatically manages the sunset-to-night and sunrise-to-day theme across all
 * logged-in Learn-Steer pages using network-derived location (no geolocation
 * permission prompt). Smoothly updates CSS variables every 30 seconds and renders
 * a subtle warm twilight atmosphere overlay during sunset and sunrise transitions.
 */
export default function SolarThemeController() {
    const location = useLocation();
    const active = isLoggedInPath(location.pathname);
    const [coords, setCoords] = useState(null);
    const [themePref, setThemePref] = useState(() => getThemePreference());
    const [solarState, setSolarState] = useState({
        phase: 'day',
        nightFactor: 0,
        sunsetGlow: 0,
    });

    // Listen for manual Light / Dark / Auto switches (same tab + cross-tab)
    useEffect(() => {
        const handlePrefChange = (e) => {
            const next = e?.detail || getThemePreference();
            setThemePref(next);
        };
        const handleStorage = (e) => {
            if (e.key === THEME_PREF_KEY) {
                setThemePref(getThemePreference());
            }
        };
        window.addEventListener(THEME_CHANGE_EVENT, handlePrefChange);
        window.addEventListener('storage', handleStorage);
        return () => {
            window.removeEventListener(THEME_CHANGE_EVENT, handlePrefChange);
            window.removeEventListener('storage', handleStorage);
        };
    }, []);

    // Resolve network location once when entering a logged-in page
    useEffect(() => {
        if (!active || coords) return;
        let cancelled = false;

        getNetworkLocation().then((loc) => {
            if (!cancelled && loc) {
                setCoords({ lat: loc.lat, lon: loc.lon });
            }
        });

        return () => {
            cancelled = true;
        };
    }, [active, coords]);

    // Recalculate solar state immediately and every 30s while on logged-in pages
    useEffect(() => {
        const root = document.documentElement;

        if (!active) {
            root.removeAttribute('data-solar-active');
            root.removeAttribute('data-solar-phase');
            root.style.removeProperty('--solar-night');
            root.style.removeProperty('--solar-glow');
            return;
        }

        const applySolarTheme = () => {
            let state;
            if (themePref === 'light') {
                state = { phase: 'day', nightFactor: 0, sunsetGlow: 0 };
            } else if (themePref === 'dark') {
                state = { phase: 'night', nightFactor: 1, sunsetGlow: 0 };
            } else {
                if (!coords) return;
                state = computeSolarState(new Date(), coords.lat, coords.lon);
            }

            setSolarState(state);
            root.setAttribute('data-solar-active', 'true');
            root.setAttribute('data-solar-phase', state.phase);
            root.style.setProperty('--solar-night', state.nightFactor.toFixed(4));
            root.style.setProperty('--solar-glow', state.sunsetGlow.toFixed(4));
        };

        applySolarTheme();
        const intervalId = themePref === 'auto' ? setInterval(applySolarTheme, 30_000) : null;

        return () => {
            if (intervalId) clearInterval(intervalId);
        };
    }, [active, coords, themePref]);

    // Clean up on unmount
    useEffect(() => {
        return () => {
            const root = document.documentElement;
            root.removeAttribute('data-solar-active');
            root.removeAttribute('data-solar-phase');
            root.style.removeProperty('--solar-night');
            root.style.removeProperty('--solar-glow');
        };
    }, []);

    if (!active || solarState.sunsetGlow <= 0.005) {
        return null;
    }

    const isSunrise = solarState.phase === 'sunrise';

    return (
        <div
            aria-hidden="true"
            className="fixed inset-0 pointer-events-none z-[9998] transition-opacity duration-[3000ms] ease-in-out"
            style={{
                opacity: Math.min(1, solarState.sunsetGlow),
                background: isSunrise
                    ? 'radial-gradient(120% 70% at 50% 0%, rgba(251, 191, 36, 0.14) 0%, rgba(249, 115, 22, 0.06) 40%, rgba(15, 23, 42, 0) 78%)'
                    : 'radial-gradient(120% 75% at 50% 0%, rgba(251, 146, 60, 0.18) 0%, rgba(244, 114, 182, 0.08) 38%, rgba(30, 41, 59, 0.06) 72%, rgba(11, 18, 32, 0) 100%)',
            }}
        />
    );
}
