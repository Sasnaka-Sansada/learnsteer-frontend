#!/bin/sh
set -eu

ENV_FILE="/usr/share/nginx/html/env-config.js"

escape_js() {
  printf '%s' "$1" | sed 's/\\/\\\\/g; s/"/\\"/g'
}

{
  printf 'window.__ENV__ = window.__ENV__ || {};\n'
  if [ -n "${VITE_API_BASE_URL:-}" ]; then
    printf 'window.__ENV__.VITE_API_BASE_URL = "%s";\n' "$(escape_js "$VITE_API_BASE_URL")"
  fi
  if [ -n "${VITE_GOOGLE_CLIENT_ID:-}" ]; then
    printf 'window.__ENV__.VITE_GOOGLE_CLIENT_ID = "%s";\n' "$(escape_js "$VITE_GOOGLE_CLIENT_ID")"
  fi
  if [ -n "${VITE_WAITLIST_WEBHOOK_URL:-}" ]; then
    printf 'window.__ENV__.VITE_WAITLIST_WEBHOOK_URL = "%s";\n' "$(escape_js "$VITE_WAITLIST_WEBHOOK_URL")"
  fi
  if [ -n "${VITE_ACHIEVEMENTS_CSV_URL:-}" ]; then
    printf 'window.__ENV__.VITE_ACHIEVEMENTS_CSV_URL = "%s";\n' "$(escape_js "$VITE_ACHIEVEMENTS_CSV_URL")"
  fi
} > "$ENV_FILE"

