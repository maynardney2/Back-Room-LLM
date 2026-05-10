# Security & Compliance

Lumen LMS is designed to align with **ISO/IEC 27001**, **SOC 2 Type II**,
**GDPR / CCPA**, and the typical CISO checklist for an enterprise LMS that
holds employee training records.

---

## Identity & access

- **SSO with Microsoft Entra ID** (Azure AD) is the primary authentication
  path. SAML 2.0 and Google Workspace OAuth supported as alternates.
- **MFA** is enforced for all administrative roles (`SUPER_ADMIN`,
  `HR_ADMIN`, `LD_ADMIN`, `IT_ADMIN`, `MANAGER` optional). MFA is delegated
  to the upstream IdP.
- **Password policy** (for non-SSO accounts only): 14+ characters,
  upper/lower/digit/symbol, bcrypt cost ≥ 10, password history of 12.
- **Session management**: JWT-based sessions, 30-minute idle timeout, signed
  with rotated `NEXTAUTH_SECRET`. Sessions can be remotely revoked via the
  `Session` table (`revokedAt`).
- **RBAC**: 7 roles with a permission matrix in `src/lib/auth.ts`. Server-side
  authorization runs on every privileged route via `requireSession()` +
  `can(role, permission)`.

## Application security

- Centralized input validation with **Zod** on every API route.
- **CSRF** protection via NextAuth's double-submit cookie + same-site lax.
- **Rate limiting** (suggested): edge layer (Vercel / Cloudflare / Front Door)
  for `/api/auth/*` and `/api/uploads/*`.
- Strict security headers (configured in `next.config.mjs`):
  - `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`
  - `X-Frame-Options: DENY`
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy` locking down camera / mic / geolocation
- **Content Security Policy** (deploy-time): allow-list for images, video CDN,
  fonts, embedded YouTube/Vimeo. Inline script SHAs only for the theme bootstrap.
- **OWASP Top 10**: SQL injection mitigated by Prisma's parameterized queries,
  XSS by React escaping + CSP, SSRF by validating user-provided URLs (embed
  lessons), authn by NextAuth, IDOR by always scoping queries by session user.

## Data protection

- **At rest**: managed Postgres with TDE / volume encryption; object storage
  with AES-256 server-side encryption.
- **In transit**: TLS 1.2+ everywhere, including DB connection
  (`DATABASE_URL?sslmode=require`).
- **Application-level encryption** for sensitive fields when needed (e.g. SSO
  refresh tokens) using `ENCRYPTION_KEY` (32-byte hex, AES-256-GCM).
- **Secrets** live only in the platform's secret manager (Azure Key Vault,
  AWS Secrets Manager, Vercel Secrets). Never in repo.
- **PII minimization**: only the fields needed for L&D are stored. Optional
  pseudonymization mode obscures employee names in analytics exports.

## Content protection

- All training content stored privately in object storage; access only via
  short-lived **presigned URLs** (`S3_SIGNED_URL_TTL` default 15 min).
- **Anti-skip** for required training: forward seeks are clamped client-side
  in `<VideoPlayer>` and watch events posted to `/api/progress` are
  re-validated server-side. Completion only counts when monotonic coverage
  ≥ 95%.
- **Watermarking** (optional, configurable in Settings): user email overlay
  burned into video stream by a transcoder pre-step or rendered at playback.
- **DRM**: Widevine / FairPlay / PlayReady supported via a packager such as
  Bitmovin or Mux. Configure `S3_ENDPOINT` to point at the packager's CDN.
- **Download restrictions**: configurable per course; blocks the `download`
  attribute and the Save-As HTTP `Content-Disposition`.

## Auditability

- Every privileged action (login, role change, course publish, certificate
  issuance, settings change) writes to `AuditLog` with actor, IP, user agent,
  entity, and metadata.
- Logs are append-only; rotation moves them to immutable cold storage
  (S3 Object Lock) after 90 days. Default retention: **7 years** for
  compliance training records.
- Human-readable audit view at `/admin/compliance`; CSV / JSON export at
  `/api/audit?from=&to=`.

## Backup & recovery

- DB: daily snapshots + 7-day PITR; quarterly restore drills.
- Object storage: versioning + 90-day soft-delete; cross-region replication
  for production.
- RPO 1h / RTO 4h targets.

## Vulnerability management

- Dependabot / Renovate weekly.
- `npm audit` and **Snyk** scans in CI.
- Container image scan (Trivy) pre-publish; reject on **HIGH** unless waived.
- Quarterly external pen-test for production.

## Privacy

- **Data Subject Requests**: export and delete endpoints for any employee
  record (driven by `email`); cascade deletes via Prisma `onDelete: Cascade`.
- **Lawful basis**: legitimate interest (employer/employee relationship) +
  consent for optional features (gamification leaderboards).
- **Data residency**: deploy in EU regions for GDPR-bound workloads.
  Configurable via cloud-provider region selection.

## Incident response

1. Detect — alerts on auth anomalies, mass role changes, certificate-issuance
   spikes, or 5xx surges.
2. Contain — admin can revoke all sessions for a user (or globally) via the
   `Session` table.
3. Eradicate — rotate `NEXTAUTH_SECRET` and `ENCRYPTION_KEY`; force re-auth.
4. Recover — restore from backup if needed.
5. Lessons — every incident closes with a post-mortem stored alongside the
   audit logs.

## Reporting

Disclose suspected vulnerabilities to **security@lumen.example**. We respond
within 2 business days and aim for a fix or mitigation within 30 days for
severity-high issues.
