const NEEDS_STREAM_KEY = 'sasnaka_needs_stream';
const STREAM_CONFIRMED_PREFIX = 'sasnaka_stream_confirmed_';
export const STREAM_STATUS_EVENT = 'sasnaka_stream_status';

export const STREAM_OPTIONS = [
  {
    value: 'Physical Science',
    label: 'Physical Science (Maths)',
    subjects: 'Combined Maths · Physics · Chemistry',
  },
  {
    value: 'Bio Science',
    label: 'Bio Science',
    subjects: 'Biology · Chemistry · Physics',
  },
  {
    value: 'Commerce',
    label: 'Commerce',
    subjects: 'Accounting · Business Studies · Economics',
  },
  {
    value: 'Technology',
    label: 'Technology',
    subjects: 'Engineering / Bio-Systems Tech · SFT · ICT',
  },
  {
    value: 'Arts',
    label: 'Arts',
    subjects: 'Humanities · Languages · Social Sciences',
  },
];

export const MEDIUM_OPTIONS = [
  { value: 'Sinhala', label: 'Sinhala Medium' },
  { value: 'English', label: 'English Medium' },
  { value: 'Tamil', label: 'Tamil Medium' },
];

const PLACEHOLDER_STREAM_RE = /^(?:n\/a|na|none|null|undefined|unset|not\s*set|pending|-)$/i;

function decodeJwtPayload(token) {
  if (!token || typeof token !== 'string') return null;
  try {
    const part = token.split('.')[1];
    if (!part) return null;
    const base64 = part.replace(/-/g, '+').replace(/_/g, '/');
    const padded = base64 + '='.repeat((4 - (base64.length % 4)) % 4);
    return JSON.parse(atob(padded));
  } catch {
    return null;
  }
}

export function getUserIdentityKey(user, token) {
  const jwt = decodeJwtPayload(token);
  return String(
    user?.student_id ||
      user?.id ||
      user?.sub ||
      jwt?.student_id ||
      jwt?.sub ||
      user?.email ||
      'default'
  );
}

export function isStreamConfirmedForUser(user, token) {
  try {
    const key = `${STREAM_CONFIRMED_PREFIX}${getUserIdentityKey(user, token)}`;
    return localStorage.getItem(key) === '1';
  } catch {
    return false;
  }
}

export function markStreamConfirmed(user, token) {
  try {
    const key = `${STREAM_CONFIRMED_PREFIX}${getUserIdentityKey(user, token)}`;
    localStorage.setItem(key, '1');
    localStorage.removeItem(NEEDS_STREAM_KEY);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new Event(STREAM_STATUS_EVENT));
    }
  } catch {
    // ignore storage errors
  }
}

export function setPendingStreamSelection(pending) {
  try {
    if (pending) {
      localStorage.setItem(NEEDS_STREAM_KEY, 'true');
    } else {
      localStorage.removeItem(NEEDS_STREAM_KEY);
    }
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new Event(STREAM_STATUS_EVENT));
    }
  } catch {
    // ignore storage errors
  }
}

export function hasPendingStreamSelection() {
  try {
    return Boolean(localStorage.getItem('sasnaka_token')) && localStorage.getItem(NEEDS_STREAM_KEY) === 'true';
  } catch {
    return false;
  }
}

export function isStreamMissing(streamValue) {
  if (!streamValue || typeof streamValue !== 'string') return true;
  const trimmed = streamValue.trim();
  return !trimmed || PLACEHOLDER_STREAM_RE.test(trimmed);
}

/**
 * Determines whether a Google login response belongs to a student who still
 * needs to select their A/L Subject Stream. The backend creates new Google
 * students with stream "N/A" (user.stream in the login response, and the
 * stream claim in the token); it sends no "new user" flag.
 */
export function shouldPromptStreamSelection(authResponse, user, token) {
  if (isStreamConfirmedForUser(user, token)) {
    return false;
  }

  const jwt = decodeJwtPayload(token);
  const resolvedStream = user?.stream ?? jwt?.stream;
  return isStreamMissing(resolvedStream);
}
