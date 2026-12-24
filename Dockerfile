# syntax=docker/dockerfile:1
# Build once on the runner's own CPU; the output is static files, so every platform shares it.
FROM --platform=$BUILDPLATFORM node:22.24.0-alpine AS build
WORKDIR /app
ENV ASTRO_TELEMETRY_DISABLED=1
COPY package.json pnpm-lock.yaml ./
RUN corepack enable && pnpm install --frozen-lockfile
COPY astro.config.mjs ./
COPY src ./src
RUN pnpm run build

# No RUN here, so the arm64 image needs no emulation.
FROM nginxinc/nginx-unprivileged:stable-alpine
COPY <<'CONF' /etc/nginx/conf.d/default.conf
server {
  listen 8080;
  root /usr/share/nginx/html;
  error_page 404 /404.html;
  # /strains -> /strains/ must not point at http://<host>:8080 behind the tunnel.
  absolute_redirect off;
}
CONF
COPY --from=build /app/dist /usr/share/nginx/html
