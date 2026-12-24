# syntax=docker/dockerfile:1

# Stage 1: Compile the frontend
FROM node:24-alpine@sha256:d113b57989a96e3d0815c7ac54fd3f86d3e65abfb60bba336fd39f9a7db1a31c AS build

WORKDIR /app

COPY package.json package-lock.json ./

RUN npm ci --no-audit --no-fund

COPY index.html ./
COPY src/ ./src/
COPY public/ ./public/

RUN npm run build \
    && test -s dist/index.html

# Stage 2: Minimal production runtime
FROM cgr.dev/chainguard/nginx@sha256:fc653a040834a4ea92465d531ef1e1ca62b3333570186684cd456aa893c60e37 AS runtime

COPY --chown=0:0 nginx.conf /etc/nginx/nginx.conf

COPY --from=build --chown=0:0 \
    /app/dist/ /usr/share/nginx/html/

USER 65532:65532

EXPOSE 8080

STOPSIGNAL SIGQUIT

ENTRYPOINT ["/usr/sbin/nginx"]

CMD ["-c", "/etc/nginx/nginx.conf", "-e", "/dev/stderr", "-g", "daemon off;"]
