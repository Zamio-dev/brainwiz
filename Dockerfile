# syntax=docker/dockerfile:1

# Stage 1: Compile the frontend
FROM node:24-alpine@sha256:d113b57989a96e3d0815c7ac54fd3f86d3e65abfb60bba336fd39f9a7db1a31c AS build

RUN apk add --no-cache --upgrade \
    busybox=1.38.0-r13 \
    busybox-binsh=1.38.0-r13 \
    ssl_client=1.38.0-r13

WORKDIR /app

RUN chown node:node /app

USER node

COPY --chown=node:node package.json package-lock.json ./

RUN npm ci --ignore-scripts --no-audit --no-fund

COPY --chown=node:node vite.config.js index.html ./
COPY --chown=node:node LICENSE THIRD_PARTY_NOTICES.md ./
COPY --chown=node:node src/ ./src/
COPY --chown=node:node public/ ./public/

RUN --network=none npm run build \
    && test -s dist/index.html \
    && test -s dist/licenses/third-party-licenses.md \
    && cp LICENSE dist/licenses/LICENSE \
    && cp THIRD_PARTY_NOTICES.md dist/licenses/THIRD_PARTY_NOTICES.md \
    && find dist -type d -exec chmod 0755 {} + \
    && find dist -type f -exec chmod 0644 {} +

# Stage 2: Website-only OCI application artifact
# This image is mounted as data, not executed.
FROM scratch AS site

COPY --from=build --chown=0:0 /app/dist/ /html/
COPY --chown=0:0 --chmod=0644 nginx.conf /nginx.conf
