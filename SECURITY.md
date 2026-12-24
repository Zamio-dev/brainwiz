# Brainwiz Security Policy

## Security Principles

- Minimum necessary infrastructure and dependencies.
- Least-privilege access.
- Non-root distroless containers.
- Read-only container filesystems.
- Immutable production image digests.
- Pinned container base images.
- Vulnerability scanning before release.
- Controlled deployment and rollback.

## Secret Management

- AWS Secrets Manager for application secrets when required.
- GitHub native secret management for GitHub-specific secrets.
- IAM roles and temporary credentials for AWS workloads.
- OIDC for future GitHub Actions authentication to AWS.
- macOS Keychain for local credential storage.
- SSM Parameter Store for non-sensitive configuration.

Never commit credentials, tokens, private keys or secret values.

Secrets must not appear in Docker image layers, build arguments,
frontend environment variables, logs or Launch Template user data.

## Vulnerability Reporting

Do not disclose exploitable vulnerabilities or sensitive
information through public GitHub issues.

Use a private communication channel with the repository owner.

## Release Security

Every production release must undergo:

1. Source and secret review.
2. Dependency and container vulnerability assessment.
3. License compliance review.
4. SBOM and provenance generation.
5. Application acceptance testing.
6. Immutable image digest verification.
7. Rollback readiness verification.

## Data Protection

Do not collect personal information through unsecured HTTP.

The enquiry integration must remain disabled until HTTPS,
privacy controls and abuse prevention have been validated.

## Automated Access and Crawler Protection

Brainwiz implements selective AI crawler restrictions
while preserving conventional search visibility.

### Controls

- Advisory robots.txt crawler policy.
- Nginx user-agent filtering.
- Per-IP request rate and concurrency limits.
- Harmless scanner-detection endpoint.
- Structured scanner-event logging.
- Existing bounded Docker log rotation.

### Limitations

- Robots.txt is advisory, not authentication.
- User-agent identifiers can be spoofed.
- Distributed clients can evade per-IP limits.
- Shared networks may experience false positives.
- Early Nginx rejection responses may bypass
  request and connection limiting phases.
- Connection-limit configuration does not establish
  independently verified runtime enforcement.
- Public repositories and container registries remain
  independently accessible.

Scanner events are detection signals, not proof
of malicious activity. No automatic banning,
resource-exhaustion traps or malicious files are used.

Operational logs may contain client IP addresses
and user-agent strings. Access must be restricted
to authorized operators.
