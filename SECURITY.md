# Security Policy

## Reporting a vulnerability

Do not disclose security vulnerabilities publicly or in an issue before they
have been investigated. Report the issue privately to the repository maintainers
through GitHub's **Private vulnerability reporting** feature.

Include, when available:

- Affected component and version or commit
- Reproduction steps
- Impact and security boundary
- Proof of concept, without destructive or data-exposing actions
- Suggested remediation

If private vulnerability reporting is unavailable, contact the maintainers
through the repository's organization channels and mark the communication as
security-sensitive. Do not send secrets or personal data.

## Security expectations

All contributions must avoid:

- Committing credentials or private configuration
- Unsafe deserialization or command execution
- Server-side authorization bypass
- Cross-site scripting or unsafe HTML injection
- SQL injection or unauthenticated privileged operations
- Sensitive-data logging
- Unnecessary collection or retention of personal data

Production deployments must use secret management, least-privilege access,
encrypted transport, dependency monitoring, and environment-specific
configuration.
