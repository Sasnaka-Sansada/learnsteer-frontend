// Run with: npm test (node:test, no extra dependencies)
import test from 'node:test';
import assert from 'node:assert/strict';
import {
    MAX_TEXT_LENGTH,
    REDACTED,
    TRUNCATED,
    beforeBreadcrumb,
    beforeSend,
    scrubBreadcrumb,
    scrubEvent,
    scrubAdminPath,
    scrubText,
    stripUrl,
} from './sentryScrub.js';

const R = REDACTED;

test('emails are redacted', () => {
    assert.equal(scrubText('login failed for kasun.perera+exam@gmail.com today'), `login failed for ${R} today`);
    assert.equal(scrubText('not an email: user at example dot com'), 'not an email: user at example dot com');
});

test('Sri Lankan national ID numbers are redacted (old and new format)', () => {
    assert.equal(scrubText('nic 199912345V bad'), `nic ${R} bad`);
    assert.equal(scrubText('nic 991234567x bad'), `nic ${R} bad`);
    assert.equal(scrubText('nic 200012345678 bad'), `nic ${R} bad`);
    assert.equal(scrubText('code A199912345V9'), 'code A199912345V9');
});

test('phone-like numbers are redacted', () => {
    assert.equal(scrubText('call 0771234567'), `call ${R}`);
    assert.equal(scrubText('call +94 77 123 4567'), `call ${R}`);
    assert.equal(scrubText('call 077-123-4567 now'), `call ${R} now`);
    assert.equal(scrubText('call 1234567'), `call ${R}`);
});

test('normal numbers, scores and dates are NOT redacted', () => {
    assert.equal(scrubText('score 123456 of 999999'), 'score 123456 of 999999');
    assert.equal(scrubText('quiz 42 failed with status 500'), 'quiz 42 failed with status 500');
    assert.equal(scrubText('exam on 2026-12-28 at 09:30'), 'exam on 2026-12-28 at 09:30');
    assert.equal(scrubText('at 2026-12-28T09:30:00Z'), 'at 2026-12-28T09:30:00Z');
    assert.equal(scrubText('version 1.2.3 build 7'), 'version 1.2.3 build 7');
});

test('JWT-like strings are redacted', () => {
    const jwt = 'eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxMjM0NTY3ODkwIn0.dBjftJeZ4CVPmB92K27uhbUJU1p1r_wW1gFWFOEjXk';
    assert.equal(scrubText(`token ${jwt} expired`), `token ${R} expired`);
    assert.equal(scrubText('see accounts.google.com/gsi'), 'see accounts.google.com/gsi');
});

test('long hex and base64url tokens are redacted, long plain words are not', () => {
    assert.equal(scrubText('id 3f9a2b7c4d1e8f6a0b5c9d2e7f1a'), `id ${R}`);
    assert.equal(scrubText('key Ab3dEf6hIj9kLm2nOp5qRs8tUv_x-z'), `key ${R}`);
    assert.equal(scrubText('in AdminPlatformDashboardComponentView'), 'in AdminPlatformDashboardComponentView');
    assert.equal(scrubText('short abc123def456'), 'short abc123def456');
});

test('URL query string and hash are stripped', () => {
    assert.equal(stripUrl('https://app.example/quiz/5?email=a@b.co&t=1#top'), 'https://app.example/quiz/5');
    assert.equal(stripUrl('/login?next=/dashboard'), '/login');
    assert.equal(stripUrl('/plain/path'), '/plain/path');
    assert.equal(scrubText('Failed to fetch https://api.example/v1/users?search=kasun'), 'Failed to fetch https://api.example/v1/users');
});

test('user, cookies, headers and body are removed from the event', () => {
    const event = {
        user: { id: '7', email: 'a@b.co', ip_address: '1.2.3.4' },
        request: {
            url: 'https://app.example/results?nic=199912345V#x',
            headers: { 'User-Agent': 'x', Referer: 'https://app.example/?q=1', Authorization: 'Bearer abc' },
            cookies: { session: 'secret' },
            data: { password: 'hunter2' },
            query_string: 'nic=199912345V',
        },
    };
    const out = scrubEvent(event);
    assert.equal(out.user, undefined);
    assert.deepEqual(out.request, { url: 'https://app.example/results' });
});

test('exception values, messages, breadcrumbs and extra are scrubbed', () => {
    const event = {
        message: 'contact 0771234567',
        exception: {
            values: [
                {
                    type: 'Error',
                    value: 'No user for kasun@gmail.com',
                    stacktrace: { frames: [{ filename: 'https://app.example/assets/x.js?v=3', vars: { nic: '199912345V' } }] },
                },
            ],
        },
        breadcrumbs: [
            { category: 'navigation', data: { from: '/a?x=1', to: '/b#h' } },
            { category: 'fetch', data: { url: 'https://api.example/users?search=a@b.co', method: 'GET', status_code: 500 } },
            { category: 'console', message: 'debug kasun@gmail.com' },
            { category: 'ui.input', message: 'input[name=nic]' },
        ],
        extra: { note: 'guardian 0712345678', nested: { list: ['x@y.lk', 5] } },
    };
    const out = scrubEvent(event);
    assert.equal(out.message, `contact ${R}`);
    assert.equal(out.exception.values[0].value, `No user for ${R}`);
    assert.equal(out.exception.values[0].stacktrace.frames[0].filename, 'https://app.example/assets/x.js');
    assert.equal(out.exception.values[0].stacktrace.frames[0].vars, undefined);
    assert.equal(out.breadcrumbs.length, 2, 'console and ui breadcrumbs are dropped');
    assert.deepEqual(out.breadcrumbs[0].data, { from: '/a', to: '/b' });
    assert.deepEqual(out.breadcrumbs[1].data, { url: 'https://api.example/users', method: 'GET', status_code: 500 });
    assert.deepEqual(out.extra, { note: `guardian ${R}`, nested: { list: [R, 5] } });
});

test('breadcrumb bodies are removed and console/dom breadcrumbs dropped by the hook', () => {
    assert.equal(beforeBreadcrumb({ category: 'console', message: 'x' }), null);
    assert.equal(beforeBreadcrumb({ category: 'ui.click', message: 'button' }), null);
    const b = scrubBreadcrumb({ category: 'xhr', data: { url: '/api/x?y=1', body: '{"nic":"1"}', response_body: 'r' } });
    assert.deepEqual(b.data, { url: '/api/x' });
});

test('an event with nothing to scrub passes through unchanged', () => {
    const make = () => ({
        event_id: 'abc',
        level: 'error',
        message: 'Quiz 12 failed to load',
        request: { url: 'https://app.example/quiz/12' },
        exception: { values: [{ type: 'TypeError', value: "Cannot read properties of undefined (reading 'map')" }] },
        breadcrumbs: [{ category: 'navigation', data: { from: '/a', to: '/b' } }],
        extra: { attempt: 2 },
        contexts: { react: { version: '19.2.0' } },
    });
    assert.deepEqual(beforeSend(make()), make());
});

test('a scrubber failure drops the event instead of throwing', () => {
    const hostile = {};
    Object.defineProperty(hostile, 'exception', {
        get() {
            throw new Error('boom');
        },
    });
    assert.equal(beforeSend(hostile), null);

    const badCrumb = {};
    Object.defineProperty(badCrumb, 'category', {
        get() {
            throw new Error('boom');
        },
    });
    assert.equal(beforeBreadcrumb(badCrumb), null);
});

test('Unicode and URL-encoded emails are redacted', () => {
    assert.equal(scrubText('from josé.pérez@example.com today'), `from ${R} today`);
    assert.equal(scrubText('to user@exämple.com'), `to ${R}`);
    assert.equal(scrubText('to නිමල්@example.lk'), `to ${R}`);
    assert.equal(scrubText('q=kasun%40gmail.com&x=1'), `q=${R}&x=1`);
    assert.equal(scrubText('to kasun+exam@gmail.com'), `to ${R}`);
    assert.equal(scrubText('to plain.ascii@example.org.'), `to ${R}.`);
    assert.equal(scrubText('meet @ 5pm, see @media rules and user@localhost'), 'meet @ 5pm, see @media rules and user@localhost');
});

test('student ids (LS-...) are redacted', () => {
    assert.equal(scrubText('student LS-A1B2C3D4E5 failed'), `student ${R} failed`);
    assert.equal(scrubText('student ls-0042 failed'), `student ${R} failed`);
    assert.equal(scrubText('ALS-level results'), 'ALS-level results');
    assert.equal(scrubText('LS alone and LS-12 short'), 'LS alone and LS-12 short');
});

test('admin path ids become :id, student content ids stay', () => {
    assert.equal(scrubAdminPath('/admin/profile-pictures/123/approve'), '/admin/profile-pictures/:id/approve');
    assert.equal(scrubAdminPath('/api/v1/admin/invite-codes/45'), '/api/v1/admin/invite-codes/:id');
    assert.equal(scrubAdminPath('/quiz/12'), '/quiz/12');
    const out = scrubEvent({
        request: { url: 'https://app.example/admin/users/77?tab=1' },
        message: 'PUT https://api.example/api/v1/admin/profile-pictures/123/reject failed',
        breadcrumbs: [{ category: 'fetch', data: { url: 'https://api.example/api/v1/admin/invite-codes/45?x=1' } },
            { category: 'navigation', data: { from: '/quiz/12', to: '/admin/users/9' } }],
    });
    assert.equal(out.request.url, 'https://app.example/admin/users/:id');
    assert.equal(out.message, 'PUT https://api.example/api/v1/admin/profile-pictures/:id/reject failed');
    assert.equal(out.breadcrumbs[0].data.url, 'https://api.example/api/v1/admin/invite-codes/:id');
    assert.deepEqual(out.breadcrumbs[1].data, { from: '/quiz/12', to: '/admin/users/:id' });
});

test('request url path, frames, transaction, tags, fingerprint, type and mechanism data are scrubbed', () => {
    const out = scrubEvent({
        request: { url: 'https://app.example/u/kasun@gmail.com/0771234567?x=1' },
        transaction: '/profile/kasun@gmail.com',
        tags: { student: 'LS-A1B2C3D4E5', page: 'quiz' },
        fingerprint: ['{{ default }}', 'nic 199912345V'],
        exception: {
            values: [
                {
                    type: 'Error for kasun@gmail.com',
                    value: { detail: 'phone 0771234567', code: 7 },
                    mechanism: { type: 'generic', data: { note: 'LS-0042', handled: true } },
                    stacktrace: { frames: [{ filename: 'https://app.example/u/a@b.co/x.js', abs_path: '/u/0771234567/x.js' }] },
                },
            ],
        },
    });
    assert.equal(out.request.url, `https://app.example/u/${R}/${R}`);
    assert.equal(out.transaction, `/profile/${R}`);
    assert.deepEqual(out.tags, { student: R, page: 'quiz' });
    assert.deepEqual(out.fingerprint, ['{{ default }}', `nic ${R}`]);
    const ex = out.exception.values[0];
    assert.equal(ex.type, `Error for ${R}`);
    assert.deepEqual(ex.value, { detail: `phone ${R}`, code: 7 });
    assert.deepEqual(ex.mechanism, { type: 'generic', data: { note: R, handled: true } });
    assert.equal(ex.stacktrace.frames[0].filename, `https://app.example/u/${R}/x.js`);
    assert.equal(ex.stacktrace.frames[0].abs_path, `/u/${R}/x.js`);
});

test('contexts are scrubbed', () => {
    const out = scrubEvent({ contexts: { react: { componentStack: 'at Profile (kasun@gmail.com)' }, app: { who: 'LS-0042' } } });
    assert.deepEqual(out.contexts, { react: { componentStack: `at Profile (${R})` }, app: { who: R } });
});

test('very long strings are truncated', () => {
    const out = scrubText('x '.repeat(MAX_TEXT_LENGTH));
    assert.equal(out.length, MAX_TEXT_LENGTH + TRUNCATED.length);
    assert.ok(out.endsWith(TRUNCATED));
});

test('1 MB of near-matches is scrubbed quickly (no slow regex)', () => {
    const MB = 1024 * 1024;
    const inputs = [
        'a'.repeat(MB),
        'a1'.repeat(MB / 2),
        'a.'.repeat(MB / 2),
        'aaaaaaaaaa.'.repeat(MB / 11),
        'a@a.'.repeat(MB / 4),
        'a%40'.repeat(MB / 4),
        '%+-.'.repeat(MB / 4),
        '1 '.repeat(MB / 2),
        '1-'.repeat(MB / 2),
        '123456789'.repeat(MB / 9),
        'LS-'.repeat(MB / 3),
        'é'.repeat(MB),
        '/admin/1'.repeat(MB / 8),
        'http://a?'.repeat(MB / 9),
        // One long unbroken run followed by the separator a pattern looks for.
        'a'.repeat(MB) + '.',
        'a'.repeat(MB) + '@',
        'a1'.repeat(MB / 2) + '.x',
        'é'.repeat(MB) + '%40',
    ];
    for (const input of inputs) {
        const start = performance.now();
        scrubText(input);
        const ms = performance.now() - start;
        assert.ok(ms < 500, `${JSON.stringify(input.slice(0, 12))}... took ${ms.toFixed(0)} ms`);
    }
});

// ---- Fix round 2 ----

const FILLER = (n) => 'word '.repeat(Math.ceil(n / 5)).slice(0, n);

function assertNoFragment(out, secret) {
    for (let len = 3; len <= secret.length; len += 1) {
        for (let i = 0; i + len <= secret.length; i += 1) {
            const piece = secret.slice(i, i + len);
            if (i === 0 || len === secret.length) assert.ok(!out.includes(piece), `fragment "${piece}" of the secret remains`);
        }
    }
}

test('truncation never leaves the start of a secret that crosses the cut', () => {
    const secrets = [
        'kasun@gmail.com',
        '0771234567',
        'LS-abcdefghjk',
        'eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxMjM0NTY3ODkwIn0.dBjftJeZ4CVPmB92K27uhbUJU1p1',
        'a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0',
        '077 123 4567',
    ];
    for (const secret of secrets) {
        for (const before of [4, 3, 7, Math.floor(secret.length / 2)]) {
            const lead = MAX_TEXT_LENGTH - before;
            const text = FILLER(lead - 1) + ' ' + secret + ' tail text';
            const out = scrubText(text);
            assert.ok(out.endsWith(TRUNCATED), 'marked as truncated');
            assertNoFragment(out, secret);
        }
    }
    // The example from the review: 19,996 filler characters, then the email across the boundary.
    const out = scrubText('x'.repeat(19995) + ' kasun@gmail.com and more');
    assertNoFragment(out, 'kasun@gmail.com');
});

test('a single 30,000-character run is dropped, not cut in half', () => {
    const out = scrubText('a1'.repeat(15000));
    assert.equal(out, TRUNCATED);
    const out2 = scrubText('start ' + 'b'.repeat(30000));
    assert.equal(out2, 'start ' + TRUNCATED);
});

test('truncation keeps all content up to the cut when nothing straddles it', () => {
    const text = 'x '.repeat(MAX_TEXT_LENGTH);
    const out = scrubText(text);
    assert.equal(out, text.slice(0, MAX_TEXT_LENGTH) + TRUNCATED);
});

test('phone-like runs of any length from 7 digits are redacted', () => {
    for (const n of [7, 10, 25, 26, 40, 100]) {
        const digits = '9'.repeat(n);
        assert.equal(scrubText(`n ${digits} end`), `n ${R} end`, `${n} digits`);
    }
    assert.equal(scrubText('call (077) 123.4567'), `call ${R}`);
    assert.equal(scrubText('call 077 123 4567 now'), `call ${R} now`);
    assert.equal(scrubText('date 28-12-2026 and 28.12.2026'), 'date 28-12-2026 and 28.12.2026');
    assert.equal(scrubText('score 123456 on 2026-12-28'), 'score 123456 on 2026-12-28');
});

test('long digit runs scrub quickly', () => {
    const MB = 1024 * 1024;
    for (const input of ['7'.repeat(MB), '1 '.repeat(MB / 2), '1-'.repeat(MB / 2), '1.'.repeat(MB / 2), '(1)'.repeat(MB / 3)]) {
        const start = performance.now();
        scrubText(input);
        const ms = performance.now() - start;
        assert.ok(ms < 500, `${JSON.stringify(input.slice(0, 6))}... took ${ms.toFixed(0)} ms`);
    }
});

test('relative URLs in text lose their query and hash; normal sentences stay', () => {
    assert.equal(scrubText('Request failed: /admin/users/123?email=a@b.com#x'), 'Request failed: /admin/users/:id');
    assert.equal(scrubText('GET /api/v1/quizzes?search=kasun failed'), 'GET /api/v1/quizzes failed');
    assert.equal(scrubText('open "/results#nic=199912345V"'), 'open "/results"');
    assert.equal(scrubText('what? issue #12, a ? b, and/or c?'), 'what? issue #12, a ? b, and/or c?');
    assert.equal(scrubText('ratio 3/4? yes'), 'ratio 3/4? yes');
});

test('long paths without a query scrub quickly', () => {
    const MB = 1024 * 1024;
    for (const input of [' /' + 'a'.repeat(MB), ' /a'.repeat(MB / 3), '/='.repeat(MB / 2), ' ' + '/'.repeat(MB) + '?']) {
        const start = performance.now();
        scrubText(input);
        const ms = performance.now() - start;
        assert.ok(ms < 500, `${JSON.stringify(input.slice(0, 6))}... took ${ms.toFixed(0)} ms`);
    }
});

test('student ids in the backend format are redacted with or without digits', () => {
    assert.equal(scrubText('id LS-abcdefghjk ok'), `id ${R} ok`);
    assert.equal(scrubText('id LS-2345678923 ok'), `id ${R} ok`);
    assert.equal(scrubText('id LS-ab3de5gh7k ok'), `id ${R} ok`);
    assert.equal(scrubText('id ls-mnpqrstuvw ok'), `id ${R} ok`);
    assert.equal(scrubText('code LS-ADM-1A2B-3C4D used'), `code ${R} used`);
    assert.equal(scrubText('ALS-level, LS-12 and LS alone'), 'ALS-level, LS-12 and LS alone');
});

// ---- Fix round 3 ----

function keptBeforeMarker(out) {
    assert.ok(out.endsWith(TRUNCATED), 'marked as truncated');
    return out.slice(0, out.length - TRUNCATED.length);
}

test('long spaced, dashed, dotted and bracketed digit runs across the cut leave no digit', () => {
    const runs = {
        spaced: '1 '.repeat(40).trim(), // 79 characters
        dashed: '77-123-4567-'.repeat(10),
        dotted: '077.123.4567.'.repeat(10),
        bracketed: '(077) 123 4567 '.repeat(8),
    };
    for (const [name, run] of Object.entries(runs)) {
        for (const before of [5, 30, 64, 70, run.length - 5]) {
            const lead = MAX_TEXT_LENGTH - before;
            const text = FILLER(lead - 1) + ' ' + run + ' after';
            const kept = keptBeforeMarker(scrubText(text));
            assert.ok(!/\d/.test(kept), `${name} cut ${before} chars into the run: digits remain`);
            assert.ok(kept.startsWith('word word'), `${name}: text before the run is kept`);
        }
    }
});

test('a 5,000-character digits-and-spaces table at the cut is dropped whole', () => {
    const table = '12 34 56 78 90\n'.repeat(400).slice(0, 5000);
    const lead = MAX_TEXT_LENGTH - 2500;
    const before = 'intro text ' + FILLER(lead - 12);
    const kept = keptBeforeMarker(scrubText(before + ' ' + table + ' end'));
    assert.ok(!/\d/.test(kept), 'no digit of the table remains');
    assert.equal(kept.trimEnd(), before.trimEnd(), 'the text before the table is kept');
});

test('a token that ends in a digit run is dropped whole when the run is dropped', () => {
    // e.g. an id followed by a spaced number: "LS-abcd-12 34 5" cut inside the number.
    const tail = 'LS-abcd-12 34 56 78 90 12 34';
    const lead = MAX_TEXT_LENGTH - 10;
    const kept = keptBeforeMarker(scrubText(FILLER(lead - 1) + ' ' + tail + ' x'));
    assert.ok(!kept.includes('LS-'), 'no fragment of the id remains');
    assert.ok(!/\d/.test(kept));

    // A token whose own end is digits: dropping only the digit run would leave "abcdefabcdef...",
    // which no longer looks like a token and would be kept.
    const token = 'abcdefabcdefabcdef0123456789';
    for (const before of [3, 8, 12]) {
        const text = FILLER(MAX_TEXT_LENGTH - token.length - 6 - 1) + ' ' + token + ' 45 67 89 01' + ' x';
        const kept2 = keptBeforeMarker(scrubText(text.slice(0, MAX_TEXT_LENGTH + before) + ' tail'));
        assertNoFragment(kept2, token);
    }
});

test('1 MB of spaced, dashed and dotted digits still scrubs quickly', () => {
    const MB = 1024 * 1024;
    for (const input of ['1 '.repeat(MB / 2), '1-.'.repeat(MB / 3), '-.'.repeat(MB / 2), '1.-1 '.repeat(MB / 5)]) {
        const start = performance.now();
        scrubText(input);
        const ms = performance.now() - start;
        assert.ok(ms < 500, `${JSON.stringify(input.slice(0, 6))}... took ${ms.toFixed(0)} ms`);
    }
});
