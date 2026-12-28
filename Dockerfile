# ─── Stage 1: Build Vite React SPA ───────────────────────────────────────────
FROM node:22-alpine AS builder
WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm ci --no-audit --no-fund

COPY . .

ARG VITE_API_BASE_URL=https://lsapi-1ba493.sasnaka.org/api/v1
ARG VITE_GOOGLE_CLIENT_ID=1024151991715-88jsidl68p1u2qbam53m0df5nhpul6k9.apps.googleusercontent.com
ARG VITE_WAITLIST_WEBHOOK_URL=
# Sentry (build-time only). An empty DSN keeps Sentry off; see docs/error-monitoring.md.
ARG VITE_SENTRY_DSN=
ARG VITE_SENTRY_ENV=production
ARG VITE_SENTRY_RELEASE=

ENV VITE_API_BASE_URL=$VITE_API_BASE_URL \
    VITE_GOOGLE_CLIENT_ID=$VITE_GOOGLE_CLIENT_ID \
    VITE_WAITLIST_WEBHOOK_URL=$VITE_WAITLIST_WEBHOOK_URL \
    VITE_SENTRY_DSN=$VITE_SENTRY_DSN \
    VITE_SENTRY_ENV=$VITE_SENTRY_ENV \
    VITE_SENTRY_RELEASE=$VITE_SENTRY_RELEASE

RUN npm run build

# ─── Stage 2: Production Nginx Runtime with Runtime Env Injection ────────────
FROM nginx:1.27-alpine AS runtime

ARG VITE_API_BASE_URL=https://lsapi-1ba493.sasnaka.org/api/v1
ARG VITE_GOOGLE_CLIENT_ID=1024151991715-88jsidl68p1u2qbam53m0df5nhpul6k9.apps.googleusercontent.com
ARG VITE_WAITLIST_WEBHOOK_URL=

ENV VITE_API_BASE_URL=$VITE_API_BASE_URL \
    VITE_GOOGLE_CLIENT_ID=$VITE_GOOGLE_CLIENT_ID \
    VITE_WAITLIST_WEBHOOK_URL=$VITE_WAITLIST_WEBHOOK_URL

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html
COPY docker/40-env-config.sh /docker-entrypoint.d/40-env-config.sh
COPY docker/50-public-metrics-cache.sh /docker-entrypoint.d/50-public-metrics-cache.sh

RUN sed -i 's/\r$//' /docker-entrypoint.d/40-env-config.sh /docker-entrypoint.d/50-public-metrics-cache.sh && \
    chmod +x /docker-entrypoint.d/40-env-config.sh /docker-entrypoint.d/50-public-metrics-cache.sh

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -qO- http://127.0.0.1/healthz >/dev/null || exit 1

CMD ["nginx", "-g", "daemon off;"]
