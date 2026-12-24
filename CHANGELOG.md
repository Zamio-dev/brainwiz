# Changelog

All notable changes to Brainwiz will be documented here.

The project follows Semantic Versioning.

## [Unreleased]

### Added

- Bilingual React and Vite website.
- ARM64 multi-stage Docker build.
- Non-root distroless Nginx runtime.
- HTTP health verification endpoint.
- Hardened Docker Compose configuration.
- Repository security and licensing documentation.
- Centralized secret-management policy.
- Immutable digest deployment standard.

### Changed

- Replaced Alpine Nginx runtime with distroless Nginx.
- Pinned build and runtime base images.
- Reduced image disk usage from 103 MB to 29.1 MB.
- Consolidated repository documentation.
- Improved Git and Docker exclusion rules.
- Corrected font MIME types.
- Synchronized proprietary package metadata.

### Deferred

- GHCR production image publication.
- EC2 pull-only deployment.
- Domain and HTTPS configuration.
- AWS enquiry integration.
- Automated Launch Template provisioning.
- CI/CD implementation.
