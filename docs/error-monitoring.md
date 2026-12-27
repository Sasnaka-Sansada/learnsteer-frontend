# Error monitoring (Sentry)

The web app can report JavaScript errors to Sentry, so we learn about crashes students hit. It is **off by default**: it only switches on in a production build that has `VITE_SENTRY_DSN` set.

## What is sent
- Errors only: the error type and message, the stack trace (file names and line numbers of our own code), the page URL without its query string or hash, the app release and environment.
- A short trail of what happened before the error: page navigations and API request URLs with their status codes. Query strings and hashes are removed from these too.
- Nothing else. There is no performance tracing, no session replay (screen recording), no console logs, no profiling, no feedback widget and no session tracking.

## What is removed before anything leaves the browser
The code is in `src/utils/sentryScrub.js` and is unit-tested.
- **Removed completely:**
  - the user block (no user id, email or IP address);
  - cookies, request headers and request and response bodies;
  - console messages and click or typing events.
- **Removed from every URL:** the query string and the hash. Numeric ids in `/admin/...` paths become `:id`.
- **Replaced with `[redacted]`** wherever they appear in error messages, URLs, the trail, tags and extra data:
  - email addresses, in any script and also URL-encoded (`%40`);
  - student ids (`LS-…`);
  - Sri Lankan national ID numbers (9 digits + V/X, or 12 digits);
  - phone-like numbers (7 or more digits);
  - login tokens (JWT-like strings);
  - long hex or base64 tokens.
- **Very long text** (over 20,000 characters in one value) is cut at a safe point, never in the middle of a word, email, id or number, and marked `[truncated]`.
- **Safe failure:** if scrubbing ever fails, the event is dropped, not sent.

## How to turn it on
Set these when the production image is **built**. They are Vite build-time variables, baked into the JavaScript bundle:

| Variable | Value |
|---|---|
| `VITE_SENTRY_DSN` | The project's DSN, from Sentry project settings, Client Keys. Required; without it nothing is sent. |
| `VITE_SENTRY_ENV` | Optional, default `production`. Use `staging` for a staging build. |
| `VITE_SENTRY_RELEASE` | Optional. The git commit SHA of the build. |

Local `npm run dev` never sends anything, even with the variables set.

## How to turn it off
Build without `VITE_SENTRY_DSN` (or with it empty) and deploy. The Sentry code stays in the bundle but never starts.
