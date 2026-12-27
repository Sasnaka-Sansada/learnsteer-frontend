// Run with: npm test (node:test, no extra dependencies)
import test from 'node:test';
import assert from 'node:assert/strict';
import * as Sentry from '@sentry/react';
import { buildSentryOptions, initSentry, sentryEnabled, shouldInitSentry } from './instrument.js';

// Built from parts so no DSN-shaped string sits in the repo. Not a real project.
const DUMMY_DSN = ['https:', '', ['examplePublicKey', ['o0', 'ingest', 'us', 'sentry', 'io'].join('.')].join('@'), '0'].join('/');

function fakeSdk() {
    const calls = [];
    return {
        calls,
        init: (options) => calls.push(options),
        breadcrumbsIntegration: (options) => ({ name: 'Breadcrumbs', options }),
    };
}

test('Sentry.init is NOT called without a DSN', () => {
    for (const env of [{ PROD: true }, { PROD: true, VITE_SENTRY_DSN: '' }, { PROD: true, VITE_SENTRY_DSN: '   ' }, undefined]) {
        const sdk = fakeSdk();
        assert.equal(shouldInitSentry(env), false);
        assert.equal(initSentry(env, sdk), false);
        assert.equal(sdk.calls.length, 0);
    }
});

test('Sentry.init is NOT called outside a production build', () => {
    for (const env of [{ PROD: false, VITE_SENTRY_DSN: DUMMY_DSN }, { DEV: true, VITE_SENTRY_DSN: DUMMY_DSN }]) {
        const sdk = fakeSdk();
        assert.equal(initSentry(env, sdk), false);
        assert.equal(sdk.calls.length, 0);
    }
});

test('Sentry.init is called once for a production build with a DSN', () => {
    const sdk = fakeSdk();
    assert.equal(initSentry({ PROD: true, VITE_SENTRY_DSN: DUMMY_DSN, VITE_SENTRY_RELEASE: 'abc123' }, sdk), true);
    assert.equal(sdk.calls.length, 1);
    const o = sdk.calls[0];
    assert.equal(o.dsn, DUMMY_DSN);
    assert.equal(o.environment, 'production');
    assert.equal(o.release, 'abc123');
});

test('importing the module under Node (no import.meta.env) leaves Sentry off', () => {
    assert.equal(sentryEnabled, false);
    assert.equal(Sentry.getClient(), undefined);
});

test('options are privacy-first and errors-only', () => {
    const sdk = fakeSdk();
    const o = buildSentryOptions({ PROD: true, VITE_SENTRY_DSN: DUMMY_DSN, VITE_SENTRY_ENV: 'staging' }, sdk);
    assert.equal(o.environment, 'staging');
    assert.equal('release' in o, false);
    assert.equal(o.sendDefaultPii, false);
    assert.equal(o.dataCollection.userInfo, false);
    assert.equal(o.dataCollection.cookies, false);
    assert.equal(o.dataCollection.httpHeaders, false);
    assert.deepEqual(o.dataCollection.httpBodies, []);
    assert.equal(o.dataCollection.urlQueryParams, false);
    assert.equal(o.sendClientReports, false);
    for (const key of ['tracesSampleRate', 'tracesSampler', 'replaysSessionSampleRate', 'replaysOnErrorSampleRate', 'enableLogs', 'profilesSampleRate']) {
        assert.equal(key in o, false, `${key} must not be set`);
    }
    assert.ok(!o.ignoreErrors.some((e) => /AbortError|Load failed|Failed to fetch/.test(String(e))));

    const defaults = ['EventFilters', 'FunctionToString', 'ConversationId', 'BrowserApiErrors', 'Breadcrumbs', 'Console',
        'GlobalHandlers', 'LinkedErrors', 'Dedupe', 'HttpContext', 'CultureContext', 'BrowserSession'].map((name) => ({ name }));
    const result = o.integrations(defaults);
    const names = result.map((i) => i.name);
    for (const kept of ['EventFilters', 'FunctionToString', 'BrowserApiErrors', 'GlobalHandlers', 'LinkedErrors', 'Dedupe', 'HttpContext', 'Breadcrumbs']) {
        assert.equal(names.includes(kept), true, `${kept} must be kept`);
    }
        for (const dropped of ['Console', 'BrowserSession', 'CultureContext', 'ConversationId']) {
        assert.equal(names.includes(dropped), false, `${dropped} must be dropped`);
    }
    const crumbs = result.filter((i) => i.name === 'Breadcrumbs');
    assert.equal(crumbs.length, 1);
    assert.equal(crumbs[0].options.dom, false);
});

test('React root error handlers are harmless when Sentry is not initialised', () => {
    assert.equal(Sentry.getClient(), undefined);
    let called = 0;
    const handler = Sentry.reactErrorHandler(() => {
        called += 1;
    });
    assert.doesNotThrow(() => handler(new Error('render failed'), { componentStack: '\n    at App' }));
    assert.doesNotThrow(() => Sentry.reactErrorHandler()(new Error('x'), {}));
    assert.equal(called, 1);
});
