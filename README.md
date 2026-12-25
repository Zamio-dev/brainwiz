# Brainwiz Psychological Counselling Center

A lightweight, bilingual psychological counselling website built with React and Vite, distributed as a website-only ARM64 OCI artifact and served by a separately obtained distroless Nginx runtime.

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
| Build architecture | Multi-stage Dockerfile |
| Application artifact | Scratch-based OCI image |
| Production runtime | Chainguard distroless Nginx |
| Architecture | Linux ARM64 |
| Container engine | Docker |
| Container image store | containerd |
| Container orchestration | Docker Compose |
| Source control | GitHub |
| Container registry | GHCR — publication pending |
| Cloud infrastructure | AWS EC2 |
| DNS | Route 53 — planned |
| HTTPS | Nginx and Let's Encrypt — planned |
| Certificate management | Certbot — planned |
| Infrastructure provisioning | AWS Launch Template |

## Architecture Principles

- Minimum necessary infrastructure and dependencies.
- Node.js and npm are used exclusively during compilation.
- Build and runtime base images are pinned by digest.
- Application and runtime images are distributed separately.
- Only one Nginx container runs per website deployment.
- The website artifact is mounted read-only.
- Production servers pull approved immutable images.
- No application compilation or manual source transfer on EC2.
- No CI/CD infrastructure until operationally necessary.
- Preserve rollback options for every production release.
- Keep cloud expenditure as low as reasonably possible.

### Container architecture

```text
Node.js 24 Alpine builder
          |
          | Compiled website and license notices
          v
Brainwiz scratch OCI application image
          |
          | Read-only image mount
          v
Original Chainguard distroless Nginx runtime
          |
          v
Website visitors
```

The Brainwiz application image contains website files,
Nginx configuration and licensing notices. It does not
contain Node.js, npm, Nginx binaries or an operating system.

The application artifact is not independently executable.
Docker Compose starts the original Chainguard runtime
and mounts the application artifact at
`/opt/brainwiz-release`.

This design avoids republishing the Chainguard runtime
as part of the Brainwiz application image.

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
├── vite.config.js
├── LICENSE
├── THIRD_PARTY_NOTICES.md
└── README.md
```

Generated build output, dependencies, credentials and temporary files are excluded from version control. The Docker build context uses a deny-by-default allowlist.

## Local Development

### Requirements

- ARM64-compatible Docker environment.
- Docker Engine with image-mount support.
- Compatible containerd image store.
- Docker Compose with image-mount support.
- Internet access for initial dependency and image retrieval.

Previously validated local tooling:

| Tool | Version |
|---|---|
| Docker Engine | 29.10.2 |
| Docker Compose | 5.8.1 |
| Docker Desktop | 4.103.0 |
| Buildx | 0.39.0 |

These are observed validation versions, not minimum
supported versions.

### Build the application artifact

Run only when a local build has been authorized.

```bash
docker build     --platform linux/arm64     --target site     --tag brainwiz-site:local     .
```

### Obtain the runtime

The original runtime image is pinned in `compose.yaml`.

Pull it separately if it is not already available locally:

```bash
docker pull --platform linux/arm64     cgr.dev/chainguard/nginx@sha256:fc653a040834a4ea92465d531ef1e1ca62b3333570186684cd456aa893c60e37
```

### Start an isolated development deployment

Use a separate Compose project and an unused local port.
The following example uses port 8088. Verify that this
port and project name are available before proceeding.

```bash
export BRAINWIZ_SITE_IMAGE=brainwiz-site:local
export BRAINWIZ_BIND_ADDRESS=127.0.0.1
export BRAINWIZ_HTTP_PORT=8088

docker compose -p brainwiz-dev     up -d --no-build --pull never
```

Do not reuse an existing production or validation
project name without explicit approval.

### Verify the deployment

```bash
docker compose -p brainwiz-dev ps

curl -fsS http://127.0.0.1:8088/healthz
```

### View logs

```bash
docker compose -p brainwiz-dev logs --tail=100
```

### Stop the isolated development deployment

```bash
docker compose -p brainwiz-dev down
```

These commands target only the `brainwiz-dev` project.

For frontend-only development, developers may alternatively
use a compatible local Node.js installation with
`npm ci --ignore-scripts` and `npm run dev`.

## Container Security

### Build-stage controls

The Dockerfile specifies:

- Digest-pinned Node.js Alpine base image.
- Explicit Alpine package security upgrades.
- Non-root Node.js build execution after package setup.
- Lockfile-based dependency installation using `npm ci`.
- Disabled dependency installation lifecycle scripts.
- Network-isolated frontend compilation.
- Deny-by-default Docker build context.
- Automatically generated frontend licensing report.
- Scratch-based final application artifact.

The hardened build requires successful build validation
and security rescanning before release acceptance.

### Runtime controls

The Compose configuration specifies:

- Original digest-pinned Chainguard distroless Nginx.
- Non-root UID/GID 65532.
- Read-only root filesystem.
- Read-only application image mount.
- All Linux capabilities dropped.
- No new privileges.
- Restricted temporary filesystems.
- Rotated container logs.
- CPU limit: 1 vCPU.
- Memory limit: 128 MiB.
- Combined memory and swap limit: 128 MiB.
- PID limit: 64.
- One Nginx worker process.
- Hidden Nginx version information.
- Hidden-file access protection.

### HTTP security

The Nginx configuration includes:

- X-Content-Type-Options.
- X-Frame-Options.
- Referrer-Policy.
- Content-Security-Policy-Report-Only.
- Permissions-Policy.

CSP enforcement requires browser compatibility validation.
HSTS must not be enabled before production HTTPS has
been successfully established and validated.

### Health monitoring

The application exposes `/healthz` for external HTTP
health verification.

Docker-native HTTP health monitoring is not implemented.
Do not add a shell or unnecessary HTTP client to the
distroless runtime solely for health checks.

## Docker Validation Baseline

The following measurements refer to previously validated
ARM64 images and deployments on 24 December 2026.

| Component | Observed local image size |
|---|---|
| Original application image | Approximately 103 MB |
| Combined distroless application | Approximately 29.1 MB |
| Separate Chainguard runtime | Approximately 26.5 MB |
| Website-only scratch candidate | Approximately 2.6 MB |

The previously validated separated deployment used
approximately 3.6 MiB of idle container memory and
two runtime processes.

These are historical measurements, not guarantees
for subsequent releases. Registry transfer sizes may
differ from local image sizes.

The current source remediation requires a new isolated
candidate build, vulnerability scanning, licensing
verification, browser testing and load testing.

No historical scan result constitutes security acceptance
for a newly built image.

## Production Deployment

The target production environment is an existing
ARM64 AWS EC2 instance in `ap-south-1`.

The intended release workflow is:

1. Build an isolated application candidate locally.
2. Complete security, licensing and regression validation.
3. Obtain explicit release approval.
4. Synchronize approved source files with GitHub.
5. Publish only the website application artifact to GHCR.
6. Record the immutable application image digest.
7. Pull the approved application image on EC2.
8. Pull the original pinned Chainguard runtime separately.
9. Start the approved Compose deployment.
10. Verify application health and production functionality.
11. Retain the previous release for rollback.

Production deployment must not require Node.js, npm,
Git-based source retrieval or application builds on EC2.

Production Compose configuration, HTTPS, DNS and
Launch Template automation require their respective
implementation approvals.

### Image-mount recovery

A local Docker Desktop host restart previously caused
an image-mount restoration failure. Fresh container
creation restored the test deployment.

Native Linux host-restart recovery remains unverified.

Production recovery procedures must be validated during
the approved EC2 migration. Do not remove an existing
working deployment merely to test this recovery path.

## AWS Enquiry Integration — Deferred

The frontend supports an optional AWS API Gateway
and Lambda integration.

The API endpoint is configured through
`VITE_API_BASE_URL`.

Vite environment variables are public build-time
configuration and must never contain secrets.

The existing `backend/handler.py` is retained for
future implementation.

Before enabling public enquiries:

- Configure HTTPS and strict CORS.
- Implement server-side input validation.
- Implement server-side abuse prevention.
- Apply least-privilege IAM permissions.
- Configure request throttling and bounded resource usage.
- Review personal data handling and retention.
- Restrict CSP connections to the approved API origin.
- Verify AWS service costs and notification limits.

AWS backend activation is outside the current
container remediation scope.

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

These controls are included in the immutable Brainwiz
application artifact as Nginx configuration and
website assets.

## Licensing and Release Governance

Vite generates the frontend dependency license report
during the application build.

The application artifact includes:

- `licenses/third-party-licenses.md`
- `licenses/LICENSE`
- `licenses/THIRD_PARTY_NOTICES.md`

Font and icon license files remain in their respective
asset directories.

See `THIRD_PARTY_NOTICES.md` for dependency attribution,
supplementary build-tool notices and asset provenance.

Release acceptance requires verification of applicable
third-party obligations and unresolved security findings.

No GHCR publication, CI/CD activation or AWS modification
is permitted without explicit approval.
