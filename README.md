# Brainwiz Psychological Counselling Center

A lightweight, bilingual psychological counselling website built with React and Vite, packaged as a secure ARM64 distroless Nginx container.

## Features

- English and Malayalam language support.
- Fourteen counselling services organized into five categories.
- Responsive website design.
- Service-based enquiry form.
- Locally hosted images, fonts, logos and social icons.
- Optimized static assets and HTTP compression.

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | React and Vite |
| Build environment | Node.js 24 Alpine |
| Production runtime | Chainguard distroless Nginx |
| Architecture | Linux ARM64 |
| Container engine | Docker |
| Container orchestration | Docker Compose |
| Source control | GitHub — planned |
| Container registry | GHCR — planned |
| Cloud infrastructure | AWS EC2 |
| DNS | Route 53 — planned |
| HTTPS | Nginx and Let's Encrypt — planned |
| Certificate management | Certbot — planned |
| Infrastructure provisioning | AWS Launch Template |

## Architecture Principles

- Minimum necessary infrastructure and dependencies.
- Node.js is used exclusively during application compilation.
- Both container base images are pinned by digest.
- Production servers pull prebuilt container images.
- No application compilation or manual source-code transfer on EC2.
- No CI/CD infrastructure until operationally necessary.
- Secure, reproducible and automated infrastructure provisioning.
- Cloud expenditure kept as low as reasonably possible.

## Repository Structure

```text
brainwiz/
├── backend/
│   └── handler.py
├── public/
│   └── assets/
├── src/
│   ├── content.js
│   ├── main.jsx
│   └── style.css
├── .dockerignore
├── .env.example
├── .gitignore
├── compose.yaml
├── Dockerfile
├── index.html
├── nginx.conf
├── package.json
├── package-lock.json
└── README.md
```

Generated build output, dependencies, credentials and temporary files are excluded from version control. The Docker build context uses a deny-by-default allowlist.

## Local Development

Requirements:

- ARM64-compatible Docker environment.
- Docker Compose.
- Internet access for initial dependency and base-image retrieval.

Build the application:

```bash
docker compose build
```

Start the local container:

```bash
docker compose up -d --no-build
```

Open:

```text
http://127.0.0.1:8082
```

Verify the application:

```bash
docker compose ps
curl -fsS http://127.0.0.1:8082/healthz
```

View logs:

```bash
docker compose logs --tail=100
```

Stop the local environment:

```bash
docker compose down
```

Alternatively, developers with a compatible Node.js installation can use `npm ci` and `npm run dev` for frontend development.

## Container Security

The production runtime is configured with:

- Non-root UID/GID 65532.
- Read-only root filesystem.
- All Linux capabilities dropped.
- No new privileges.
- No conventional shell or package-manager executable detected.
- Restricted temporary filesystems.
- Rotated container logs.
- One Nginx worker process.
- Hidden Nginx version information.
- Security response headers.
- Hidden-file access protection.

The application provides a `/healthz` endpoint for host-based HTTP verification. Docker-native HTTP health monitoring is not currently implemented.

## Docker Validation Baseline

Validated on 24 December 2026 using an ARM64 Docker environment.

| Metric | Result |
|---|---|
| Original image disk usage | 103 MB |
| Distroless image disk usage | 29.1 MB |
| Distroless image content size | 8.17 MB |
| Image disk usage reduction | 71.7% |
| Idle memory at final measurement | 3.062 MiB |
| Runtime processes | 2 |
| Docker Scout indexed packages | 49 |
| Detected vulnerabilities at scan time | 0 |

The vulnerability result is specific to the scanned image and scan date. Images must be reviewed again before production releases.

## Production Deployment

The target production environment is an existing ARM64 AWS EC2 instance in ap-south-1.

The intended deployment workflow is:

1. Build and validate the application locally.
2. Synchronize approved source files with GitHub.
3. Publish the versioned ARM64 image to GHCR.
4. Record the immutable registry digest.
5. Pull and start the approved image on EC2.
6. Verify HTTP availability and application functionality.

Production deployment must not require Node.js, npm, Git-based source retrieval or application builds on EC2.

Production Compose configuration and automated Launch Template provisioning will be introduced during their respective implementation phases.

## AWS Enquiry Integration — Deferred

The frontend supports an optional AWS API Gateway and Lambda integration.

The API endpoint is configured through `VITE_API_BASE_URL`. Vite environment variables are public build-time configuration and must never contain secrets.

The existing `backend/handler.py` is retained for future implementation.

Before enabling public enquiries:

- Configure HTTPS and strict CORS.
- Implement server-side abuse prevention.
- Apply least-privilege IAM permissions.
- Configure request throttling and bounded

## Automated Traffic Protection

Brainwiz uses native Nginx controls to restrict
identified AI crawlers and excessive automated traffic.

- Selective crawler restrictions through robots.txt.
- HTTP 403 for identified unwanted AI user agents.
- Per-IP request rate: 10 requests per second.
- Request burst allowance: 40.
- Concurrent request limit: 20 per IP.
- HTTP 429 for requests rejected by traffic limits.
- Lightweight scanner-detection endpoint.
- Health endpoint exempt from traffic limits.
- Conventional search crawler user agents permitted.

No additional runtime dependencies, containers,
proxies or AWS services are required.

These controls are packaged inside the immutable
container image.
