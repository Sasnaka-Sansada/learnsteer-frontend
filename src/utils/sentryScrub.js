/**
 * Privacy scrubbing for error reports.
 *
 * Every event and breadcrumb passes through these functions before it leaves the browser.
 * They remove anything that can identify a student: the user block, cookies, request headers
 * and bodies, URL query strings and hashes, and personal values inside error text.
 *
 * Kept free of any Sentry import so it can be unit-tested with plain Node.
 */

export const REDACTED = '[redacted]';

const MAX_DEPTH = 6;

// Longest part of any single string that is scanned; the rest is cut off.
export const MAX_TEXT_LENGTH = 20000;
export const TRUNCATED = '[truncated]';

// Every pattern starts with a lookbehind guard, so a match can only begin at the start of a
// run of characters, never in the middle of one. Together with the length cap this keeps
// scanning linear on long input. Order matters: the most specific patterns run first.

// JWT-like: three base64url parts separated by dots.
const JWT_RE = /(?<![A-Za-z0-9_-])[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}/g;
// Email, Unicode-aware (letters, marks and digits of any script), also URL-encoded (%40).
const EMAIL_RE = /(?<![\p{L}\p{M}\p{N}._%+-])[\p{L}\p{M}\p{N}._%+-]+(?:@|%40)[\p{L}\p{M}\p{N}-]+(?:\.[\p{L}\p{M}\p{N}-]+)*\.\p{L}{2,}/gu;
// Learn-Steer ids: LS- followed by 4+ letters or digits in any mix, case-insensitive. The backend
// makes student ids as LS- + 10 characters from "abcdefghjkmnpqrstuvwxyz23456789", so about 5% have
// no digit at all. Dash-separated groups after it (admin invite codes, LS-ADM-1A2B-3C4D) are included.
const STUDENT_ID_RE = /(?<![\p{L}\p{N}])LS-(?:[A-Za-z0-9]{4,}|[A-Za-z0-9]+(?=-[A-Za-z0-9]))(?:-[A-Za-z0-9]+)*/giu;
// 24+ characters of hex or base64url that contain at least one digit and one letter,
// so long plain words (component or property names) are left alone.
const TOKEN_RE = /(?<![A-Za-z0-9_-])(?=[A-Za-z0-9_-]*\d)(?=[A-Za-z0-9_-]*[A-Za-z])[A-Za-z0-9_-]{24,}(?![A-Za-z0-9_-])/g;
// Sri Lankan national ID: old format 9 digits + V/X, new format 12 digits.
const NIC_RE = /(?<![A-Za-z0-9])(?:\d{9}[VvXx]|\d{12})(?![A-Za-z0-9])/g;
// Phone-like: 7 or more digits, optional leading + and bracket, up to two spaces, dashes, dots or
// brackets between digits. No trailing check, so a match never backtracks; a match can only start where
// the previous character is not a letter or digit.
const PHONE_RE = /(?<![\p{L}\p{N}])\+?\(?\d(?:[\s().-]{0,2}\d){6,}/gu;
// Dates and times look like long digit runs; never redact them (YYYY-MM-DD, DD-MM-YYYY, DD.MM.YYYY).
const DATE_RE = /^\d{4}-\d{2}-\d{2}$|^\d{4}-\d{2}-\d{2}[ T]\d{2}|^\d{2}[-.]\d{2}[-.]\d{4}$/;
// Query string or hash inside a URL that appears in free text.
const URL_QUERY_IN_TEXT_RE = /(https?:\/\/[^\s?#'"<>]+)[?#][^\s'"<>]*/g;
// Query string or hash on a path-like URL in free text (starts with / and has a path character).
// "what?", "issue #12" and "a ? b" have no leading-slash path, so they are left alone.
const PATH_QUERY_IN_TEXT_RE = /(?<![^\s'"(<[])(\/(?=\/*[\p{L}\p{N}._~%!$&*+,;=:@-])[\p{L}\p{N}._~%!$&*+,;=:@/-]+)[?#][^\s'"<>)]*/gu;
// Characters that make up one "token run" (a word, email, id, number, URL path).
const RUN_CHAR_RE = /[\p{L}\p{M}\p{N}@._%+\-:/]/u;
// Digits (any script) and the separators a phone number or digit table can contain.
const DIGIT_SEP_CHAR_RE = /[\p{N}\s().+-]/u;
const DIGIT_CHAR_RE = /\p{N}/u;
// Everything after /admin up to the end of the path (admin routes carry student database ids).
const ADMIN_PATH_RE = /\/admin(\/[^\s?#'"<>]*)/g;

/** Removes the query string and hash from a URL (absolute or relative). */
export function stripUrl(url) {
    if (typeof url !== 'string') return url;
    const cut = url.search(/[?#]/);
    return cut === -1 ? url : url.slice(0, cut);
}

/** Replaces all-digit path segments in /admin/... routes with :id. Student content ids elsewhere stay. */
export function scrubAdminPath(text) {
    if (typeof text !== 'string' || !text.includes('/admin/')) return text;
    return text.replace(ADMIN_PATH_RE, (_, rest) => '/admin' + rest.replace(/\/\d+(?=\/|$)/g, '/:id'));
}

/** Removes query and hash, then scrubs the rest of the URL like any other text. */
export function scrubUrl(url) {
    return scrubText(stripUrl(url));
}

/**
 * Cuts text to at most MAX_TEXT_LENGTH characters without splitting a secret.
 * - If the cut falls inside a token run (word, email, id, token, URL path), the partial run is dropped.
 * - Then the whole trailing run of digits and separators (spaces, brackets, dots, plus, dashes) is
 *   dropped if it holds any digit, however long it is, so a spaced or dashed phone number or a
 *   digit table cannot keep its first digits.
 * - If dropping that run leaves the end inside a token (a token that ended in digits or dashes),
 *   the token is dropped too. Repeats until the end is clean.
 * Linear: the cut only ever moves left, so every character is visited a bounded number of times.
 */
export function cutAtSafeBoundary(text) {
    let cut = MAX_TEXT_LENGTH;
    const code = text.charCodeAt(cut - 1);
    if (code >= 0xd800 && code <= 0xdbff) cut -= 1; // never split a surrogate pair
    const inRun = (ch) => ch !== undefined && (RUN_CHAR_RE.test(ch) || /[\ud800-\udfff]/.test(ch));
    const backOverRun = (at) => {
        while (at > 0 && inRun(text[at - 1])) at -= 1;
        return at;
    };

    if (inRun(text[cut])) cut = backOverRun(cut);
    for (;;) {
        let at = cut;
        let hasDigit = false;
        while (at > 0 && DIGIT_SEP_CHAR_RE.test(text[at - 1])) {
            if (DIGIT_CHAR_RE.test(text[at - 1])) hasDigit = true;
            at -= 1;
        }
        if (!hasDigit) break;
        cut = at;
        // The digit run may have been the end of a longer token (for example "abc-123 4"): drop it too.
        if (cut > 0 && inRun(text[cut - 1]) && inRun(text[cut])) {
            cut = backOverRun(cut);
            continue;
        }
        break;
    }
    return text.slice(0, cut);
}

/** Replaces personal values inside a string with [redacted]. */
export function scrubText(text) {
    if (typeof text !== 'string' || text === '') return text;
    if (text.length > MAX_TEXT_LENGTH) return scrubText(cutAtSafeBoundary(text)) + TRUNCATED;
    let out = text;
    if (out.includes('://')) out = out.replace(URL_QUERY_IN_TEXT_RE, '$1');
    if (out.includes('/') && (out.includes('?') || out.includes('#'))) out = out.replace(PATH_QUERY_IN_TEXT_RE, '$1');
    out = scrubAdminPath(out);
    if (out.includes('.')) out = out.replace(JWT_RE, REDACTED);
    if (out.includes('@') || out.includes('%40')) out = out.replace(EMAIL_RE, REDACTED);
    if (/ls-/i.test(out)) out = out.replace(STUDENT_ID_RE, REDACTED);
    if (/\d/.test(out)) {
        out = out
            .replace(TOKEN_RE, REDACTED)
            .replace(NIC_RE, REDACTED)
            .replace(PHONE_RE, (match) => (DATE_RE.test(match) ? match : REDACTED));
    }
    return out;
}

/** Scrubs every string inside a value (objects and arrays included), up to a fixed depth. */
export function scrubValue(value, depth = 0) {
    if (typeof value === 'string') return scrubText(value);
    if (value === null || typeof value !== 'object') return value;
    if (depth >= MAX_DEPTH) return REDACTED;
    if (Array.isArray(value)) return value.map((v) => scrubValue(v, depth + 1));
    const out = {};
    for (const [key, v] of Object.entries(value)) {
        out[key] = scrubValue(v, depth + 1);
    }
    return out;
}

function scrubFrames(stacktrace) {
    if (!stacktrace || !Array.isArray(stacktrace.frames)) return;
    for (const frame of stacktrace.frames) {
        if (typeof frame.filename === 'string') frame.filename = scrubUrl(frame.filename);
        if (typeof frame.abs_path === 'string') frame.abs_path = scrubUrl(frame.abs_path);
        if (frame.vars) delete frame.vars;
    }
}

/** Scrubs a breadcrumb. Returns null for categories that are never sent. */
export function scrubBreadcrumb(breadcrumb) {
    if (!breadcrumb) return breadcrumb;
    const category = breadcrumb.category || '';
    // Console output and DOM interaction (clicks, typed text) are never sent.
    if (category === 'console' || category.startsWith('ui.')) return null;

    if (typeof breadcrumb.message === 'string') breadcrumb.message = scrubText(breadcrumb.message);
    if (breadcrumb.data && typeof breadcrumb.data === 'object') {
        const data = { ...breadcrumb.data };
        for (const key of ['url', 'from', 'to']) {
            if (typeof data[key] === 'string') data[key] = scrubUrl(data[key]);
        }
        // Request and response bodies are never sent.
        delete data.body;
        delete data.request_body;
        delete data.response_body;
        breadcrumb.data = scrubValue(data);
    }
    return breadcrumb;
}

/** Scrubs a whole event. Throws only on truly broken input; callers drop the event then. */
export function scrubEvent(event) {
    if (!event || typeof event !== 'object') return event;

    delete event.user;

    if (event.request) {
        const url = scrubUrl(event.request.url);
        event.request = url ? { url } : {};
    }

    if (typeof event.message === 'string') {
        event.message = scrubText(event.message);
    } else if (event.message && typeof event.message === 'object') {
        event.message = scrubValue(event.message);
    }
    if (event.logentry) event.logentry = scrubValue(event.logentry);

    if (event.exception && Array.isArray(event.exception.values)) {
        for (const ex of event.exception.values) {
            if (typeof ex.value === 'string') ex.value = scrubText(ex.value);
            else if (ex.value !== undefined) ex.value = scrubValue(ex.value);
            if (typeof ex.type === 'string') ex.type = scrubText(ex.type);
            if (ex.mechanism && ex.mechanism.data) ex.mechanism.data = scrubValue(ex.mechanism.data);
            scrubFrames(ex.stacktrace);
        }
    }
    if (event.threads && Array.isArray(event.threads.values)) {
        for (const th of event.threads.values) scrubFrames(th.stacktrace);
    }

    if (Array.isArray(event.breadcrumbs)) {
        event.breadcrumbs = event.breadcrumbs.map(scrubBreadcrumb).filter(Boolean);
    }

    if (typeof event.transaction === 'string') event.transaction = scrubText(event.transaction);
    if (event.tags && typeof event.tags === 'object') event.tags = scrubValue(event.tags);
    if (Array.isArray(event.fingerprint)) event.fingerprint = event.fingerprint.map((f) => scrubValue(f));
    if (event.extra) event.extra = scrubValue(event.extra);
    if (event.contexts) event.contexts = scrubValue(event.contexts);

    return event;
}

/** beforeSend hook: a scrubber failure drops the event instead of breaking the app. */
export function beforeSend(event) {
    try {
        return scrubEvent(event);
    } catch {
        return null;
    }
}

/** beforeBreadcrumb hook: a scrubber failure drops the breadcrumb. */
export function beforeBreadcrumb(breadcrumb) {
    try {
        return scrubBreadcrumb(breadcrumb);
    } catch {
        return null;
    }
}
