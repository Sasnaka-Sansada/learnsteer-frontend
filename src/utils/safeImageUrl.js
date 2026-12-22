// Returns a picture URL that is safe to put in <img src>, or null.
// Allowed: http(s) addresses (Google profile pictures, hosted images) and
// base64 PNG/JPEG/GIF/WebP data URLs (avatars uploaded on the Profile page).
// Anything else (javascript:, other schemes, SVG data, empty) gives null so
// the caller shows its initials fallback.
const DATA_IMAGE_RE = /^data:image\/(?:png|jpeg|gif|webp);base64,[A-Za-z0-9+/=]+$/i;

export function safeImageUrl(value) {
  if (typeof value !== 'string') return null;
  const url = value.trim();
  if (!url) return null;
  if (url.toLowerCase().startsWith('data:')) {
    return DATA_IMAGE_RE.test(url) ? url : null;
  }
  try {
    const parsed = new URL(url);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') return parsed.href;
  } catch {
    // Not an absolute URL.
  }
  return null;
}

export default safeImageUrl;
