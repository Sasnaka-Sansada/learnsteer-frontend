import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
    getDarkSchemeQuery,
    removeLegacyLocationCache,
    resolveThemeSolarState,
    applySolarRootAttributes,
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
 * Applies the Light / Dark / Auto theme on logged-in Learn-Steer pages by setting
 * the existing CSS variables on <html>. Auto follows the device's
 * `prefers-color-scheme` setting and updates when it changes. No network requests.
 */
export default function SolarThemeController() {
    const location = useLocation();
    const active = isLoggedInPath(location.pathname);
    const [themePref, setThemePref] = useState(() => getThemePreference());
    const [deviceDark, setDeviceDark] = useState(() => Boolean(getDarkSchemeQuery()?.matches));

    // Older versions cached an IP-based location here; remove it once.
    useEffect(() => {
        removeLegacyLocationCache();
    }, []);

    // Follow the device's light/dark setting while Auto is selected
    useEffect(() => {
        if (themePref !== 'auto') return undefined;
        const mql = getDarkSchemeQuery();
        if (!mql) return undefined;
        const handleChange = (e) => setDeviceDark(e.matches);
        // Safari 13 and older only have the deprecated addListener/removeListener
        // (https://developer.mozilla.org/en-US/docs/Web/API/MediaQueryList/addListener)
        if (typeof mql.addEventListener === 'function') {
            mql.addEventListener('change', handleChange);
            return () => mql.removeEventListener('change', handleChange);
        }
        if (typeof mql.addListener === 'function') {
            mql.addListener(handleChange);
            return () => mql.removeListener(handleChange);
        }
        return undefined;
    }, [themePref]);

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

    // Apply the theme while on logged-in pages
    useEffect(() => {
        const root = document.documentElement;

        if (!active) {
            root.removeAttribute('data-solar-active');
            root.removeAttribute('data-solar-phase');
            root.style.removeProperty('--solar-night');
            root.style.removeProperty('--solar-glow');
            return;
        }

        applySolarRootAttributes(resolveThemeSolarState(themePref));
    }, [active, themePref, deviceDark]);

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

    return null;
}
