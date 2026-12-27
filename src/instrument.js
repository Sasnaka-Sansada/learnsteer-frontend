/**
 * Error monitoring (Sentry), errors only.
 *
 * Off unless the production build has VITE_SENTRY_DSN set. Nothing is sent from local or
 * staging dev runs. No tracing, no session replay, no logs, no profiling, no feedback widget.
 * All personal data is removed in the browser before an event is sent (see utils/sentryScrub.js).
 */
import { breadcrumbsIntegration, captureReactException, init } from '@sentry/react';
import { beforeBreadcrumb, beforeSend } from './utils/sentryScrub.js';

// Only the integrations needed to catch and group errors. Dropped on purpose:
// Console (console breadcrumbs), BrowserSession (session tracking), CultureContext,
// ConversationId, and the default Breadcrumbs (replaced below without DOM capture).
const KEEP_INTEGRATIONS = new Set([
    'EventFilters',
    'FunctionToString',
    'BrowserApiErrors',
    'GlobalHandlers',
    'LinkedErrors',
    'Dedupe',
    'HttpContext',
]);

// Named imports only: passing the whole SDK namespace around would stop the bundler from
// dropping the parts we do not use (tracing, replay, feedback).
const defaultSdk = { init, breadcrumbsIntegration };

const readEnv = (env, key) => (typeof env?.[key] === 'string' ? env[key].trim() : '');

/** True only for a production build with a DSN. */
export function shouldInitSentry(env) {
    return Boolean(env?.PROD) && readEnv(env, 'VITE_SENTRY_DSN') !== '';
}

export function buildSentryOptions(env, sdk = defaultSdk) {
    const release = readEnv(env, 'VITE_SENTRY_RELEASE');
    return {
        dsn: readEnv(env, 'VITE_SENTRY_DSN'),
        environment: readEnv(env, 'VITE_SENTRY_ENV') || 'production',
        ...(release ? { release } : {}),
        sendDefaultPii: false,
        // From SDK 11 these categories are collected unless switched off here.
        dataCollection: {
            userInfo: false,
            cookies: false,
            httpHeaders: false,
            httpBodies: [],
            urlQueryParams: false,
            graphQL: { document: false, variables: false },
            genAI: { inputs: false, outputs: false },
            mcp: { inputs: false, outputs: false },
            databaseQueryData: false,
            queues: false,
            stackFrameVariables: false,
        },
        sendClientReports: false,
        integrations: (defaults) => [
            ...defaults.filter((integration) => KEEP_INTEGRATIONS.has(integration.name)),
            // Navigation and request URLs only; scrubbed in beforeBreadcrumb. No DOM (typed text).
            sdk.breadcrumbsIntegration({ dom: false, fetch: true, xhr: true, history: true, sentry: false }),
        ],
        beforeSend,
        beforeBreadcrumb,
        denyUrls: [/^chrome-extension:\/\//i, /^moz-extension:\/\//i, /^safari-extension:\/\//i, /^safari-web-extension:\/\//i],
        ignoreErrors: ['ResizeObserver loop', 'Non-Error promise rejection captured'],
    };
}

/** Initialises Sentry when allowed. Returns true if it did. */
export function initSentry(env, sdk = defaultSdk) {
    if (!shouldInitSentry(env)) return false;
    sdk.init(buildSentryOptions(env, sdk));
    return true;
}

export const sentryEnabled = initSentry(import.meta.env);

/**
 * Reports an error that the app already handled (for example in an error boundary).
 * Does nothing when Sentry is off.
 */
export function reportHandledError(error, componentStack) {
    if (!sentryEnabled) return;
    captureReactException(error, { componentStack });
}
