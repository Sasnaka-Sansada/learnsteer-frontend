#!/bin/sh
set -eu

API_BASE="${VITE_API_BASE_URL:-https://lsapi-1ba493.sasnaka.org/api/v1}"
CACHE_FILE="/usr/share/nginx/html/public-metrics.json"
TMP_FILE="/tmp/public-metrics.json.tmp"
METRICS_URL="${API_BASE%/}/metrics/public"

fetch_metrics() {
  if wget -qO "$TMP_FILE" --timeout=10 "$METRICS_URL" 2>/dev/null; then
    if grep -q '"count"' "$TMP_FILE"; then
      mv "$TMP_FILE" "$CACHE_FILE"
      echo "[metrics-cache] Updated $CACHE_FILE from $METRICS_URL"
      return 0
    fi
  fi
  rm -f "$TMP_FILE"
  echo "[metrics-cache] Failed to refresh from $METRICS_URL; keeping existing cache"
  return 1
}

seconds_until_next_midnight() {
  # Calculate seconds until next 00:00:00 in Asia/Colombo (UTC+05:30)
  now_utc=$(date -u +%s)
  offset=19800 # 5h 30m in seconds
  now_local=$((now_utc + offset))
  seconds_today=$((now_local % 86400))
  remaining=$((86400 - seconds_today))
  if [ "$remaining" -le 0 ]; then
    remaining=86400
  fi
  echo "$remaining"
}

# Seed cache file with fallback if missing so Nginx always serves valid JSON
if [ ! -f "$CACHE_FILE" ]; then
  printf '{"success":true,"data":{"step":"signed_up","label":"Account Created","count":1000}}\n' > "$CACHE_FILE"
fi

# Initial fetch on container start (best-effort; never blocks Nginx startup)
fetch_metrics || true

# Background loop: refresh daily at midnight (Asia/Colombo)
(
  while true; do
    sleep_secs=$(seconds_until_next_midnight)
    echo "[metrics-cache] Sleeping ${sleep_secs}s until next midnight refresh (Asia/Colombo)"
    sleep "$sleep_secs"
    fetch_metrics || true
    # Wait 60s past midnight to avoid double-firing in the same second
    sleep 60
  done
) &
