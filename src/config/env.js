/**
 * Centralized environment resolver.
 * Priority:
 *  1. Runtime container env injected via /env-config.js (window.__ENV__)
 *  2. Build-time Vite env (import.meta.env)
 *  3. Explicit fallback default
 */
const readRuntimeEnv = (key) => {
    if (typeof window === 'undefined') return '';
    const value = window.__ENV__?.[key];
    if (typeof value !== 'string') return '';
    const trimmed = value.trim();
    // Ignore unresolved template placeholders (e.g. "${VITE_GOOGLE_CLIENT_ID}")
    if (!trimmed || /^\$\{[^}]+\}$/.test(trimmed)) return '';
    return trimmed;
};

const readBuildEnv = (key) => {
    const value = import.meta.env?.[key];
    return typeof value === 'string' ? value.trim() : '';
};

export const getEnv = (key, fallback = '') => {
    return readRuntimeEnv(key) || readBuildEnv(key) || fallback;
};

export const API_BASE_URL = getEnv(
    'VITE_API_BASE_URL',
    'http://localhost:8080/api/v1'
);

export const GOOGLE_CLIENT_ID = getEnv(
    'VITE_GOOGLE_CLIENT_ID',
    '1024151991715-88jsidl68p1u2qbam53m0df5nhpul6k9.apps.googleusercontent.com'
);

export const WAITLIST_WEBHOOK_URL = getEnv('VITE_WAITLIST_WEBHOOK_URL', '');
