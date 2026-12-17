# syntax=docker/dockerfile:1

FROM node:26.13.1-alpine AS deps
WORKDIR /app
# Node 26 does not ship Corepack. Install it to get the pnpm version in package.json.
RUN npm install --global corepack@0.34.5 && corepack enable

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN --mount=type=cache,id=pnpm,target=/pnpm/store,sharing=locked \
  pnpm config set store-dir /pnpm/store && \
  pnpm install --frozen-lockfile

FROM deps AS build
COPY . .
RUN pnpm build

FROM nginxinc/nginx-unprivileged:1.31-alpine AS runner
COPY --chown=nginx:nginx nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build --chown=nginx:nginx /app/dist /usr/share/nginx/html

USER nginx
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget --quiet --spider http://127.0.0.1:8080/ || exit 1
