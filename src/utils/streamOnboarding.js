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
const PLACEHOLDER_GOOGLE_NIC_RE = /^G-[0-9a-f]{18}$/i;
const SRI_LANKAN_NIC_RE = /^(?:\d{9}[VX]|\d{12})$/;
const NEW_ACCOUNT_WINDOW_MS = 2 * 60 * 1000;

export function normalizeNic(value) {
  if (!value || typeof value !== 'string') return '';
  return value.replace(/\s+/g, '').toUpperCase();
}

export function isValidSriLankanNic(value) {
  return SRI_LANKAN_NIC_RE.test(normalizeNic(value));
}

export function isNicMissing(nicValue) {
  if (!nicValue || typeof nicValue !== 'string') return true;
  const trimmed = nicValue.trim();
  if (!trimmed || PLACEHOLDER_STREAM_RE.test(trimmed)) return true;
  return PLACEHOLDER_GOOGLE_NIC_RE.test(trimmed);
}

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
 * needs to complete onboarding (A/L Subject Stream and/or real NIC number).
 */
export function shouldPromptStreamSelection(authResponse, user, token) {
  const dataNode = authResponse?.data || {};
  const resolvedNic = user?.nic ?? dataNode?.nic;

  // Existing Google users with a G-<hash> placeholder NIC must still add a real NIC
  if (resolvedNic !== undefined && isNicMissing(resolvedNic)) {
    return true;
  }

  if (isStreamConfirmedForUser(user, token)) {
    return false;
  }
  const explicitNew = Boolean(
    authResponse?.is_new_user ??
      authResponse?.isNewUser ??
      authResponse?.new_user ??
      authResponse?.is_new ??
      authResponse?.created ??
      authResponse?.requires_stream ??
      authResponse?.needs_stream ??
      authResponse?.needs_onboarding ??
      dataNode?.is_new_user ??
      dataNode?.isNewUser ??
      dataNode?.new_user ??
      dataNode?.is_new ??
      dataNode?.created ??
      dataNode?.requires_stream ??
      user?.is_new_user ??
      user?.isNewUser ??
      user?.new_user ??
      user?.is_new
  );

  if (explicitNew) return true;

  const jwt = decodeJwtPayload(token);
  const resolvedStream = user?.stream ?? dataNode?.stream ?? jwt?.stream;
  if (isStreamMissing(resolvedStream)) {
    return true;
  }

  // Fallback for backends that assign a default stream on first Google sign-up
  // without sending an explicit is_new_user flag: check recent created_at timestamp.
  const createdAt = user?.created_at || dataNode?.created_at;
  if (createdAt) {
    const createdMs = Date.parse(createdAt);
    if (Number.isFinite(createdMs) && Date.now() - createdMs <= NEW_ACCOUNT_WINDOW_MS) {
      return true;
    }
  }

  return false;
}
