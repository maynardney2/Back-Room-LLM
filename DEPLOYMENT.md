# Deployment Guide

Lumen LMS ships as a single container image. Three reference deployment
targets are documented below; any container platform works.

## Prerequisites

- Node 20 LTS (build only — runtime is in the container)
- PostgreSQL 14+
- S3-compatible object storage (AWS S3, Azure Blob with S3 gateway, GCP, MinIO)
- SMTP relay (SES, SendGrid, Office 365 SMTP, etc.)
- Microsoft Entra ID app registration (for SSO)

## 1. Local / on-prem (Docker Compose)

```bash
cp .env.example .env
docker compose up -d --build
docker compose exec app npx prisma migrate deploy
docker compose exec app npm run prisma:seed   # optional
```

Browse: `http://localhost:3000`. The compose file also starts MinIO at
`http://localhost:9001` (console) for local object storage.

## 2. Vercel + managed Postgres + S3

```bash
vercel --prod
# Set env vars: DATABASE_URL, NEXTAUTH_SECRET, AZURE_AD_*, S3_*, SMTP_*
# Add a Vercel Cron for nightly notifications:
#   /api/cron/deadlines  — daily 06:00 UTC
```

Use **Neon**, **Supabase**, or **Vercel Postgres** for the database.
Object storage on **AWS S3** (Vercel deploys to AWS regions) keeps egress
cheap. Add **Vercel Edge Config** for system settings if hot-reload needed.

## 3. Azure Container Apps (recommended for Microsoft shops)

1. **App registration** in Entra ID
   - Single tenant, redirect URI: `https://<host>/api/auth/callback/azure-ad`
   - API permissions: `openid`, `profile`, `email`, `User.Read`
   - Note `Tenant ID`, `Client ID`, generate a `Client Secret`.
2. **Database** — Azure Database for PostgreSQL Flexible Server.
3. **Storage** — Azure Storage Account with Blob container `lumen-lms-content`
   (use the S3-compatible static website endpoint or a small reverse proxy
   for presigned URLs).
4. **Container** — push the image to ACR:
   ```bash
   az acr build --registry <acr> --image lumen-lms:latest .
   ```
5. **Container App** — deploy with the env vars from `.env.example`.
   Configure scale rules: 1 replica min, scale on HTTP concurrency 80.
6. **Front Door / Application Gateway** — TLS termination, WAF rules,
   rate-limit auth endpoints.

## 4. AWS ECS Fargate

- ECR for image, ECS Fargate task with 1 vCPU / 2 GB.
- ALB in front, ACM certificate, WAF web ACL.
- RDS Postgres (Multi-AZ) and S3 with bucket policy locked down to the
  task IAM role.
- Secrets Manager for `NEXTAUTH_SECRET`, `ENCRYPTION_KEY`, SMTP creds.

## Database migrations

```bash
# In the container at boot, before starting the server:
npx prisma migrate deploy
```

The image's `CMD` runs `next start`. Add a migration step in your platform's
deploy hook (Vercel pre-deploy, Container App revision init container, ECS
task definition `dependsOn`).

## Environment variables

See `.env.example`. Required in production:

- `DATABASE_URL`
- `NEXTAUTH_URL`, `NEXTAUTH_SECRET` (32-byte random)
- `AZURE_AD_CLIENT_ID`, `AZURE_AD_CLIENT_SECRET`, `AZURE_AD_TENANT_ID`
- `S3_*` storage credentials and bucket
- `SMTP_*` for transactional email
- `ENCRYPTION_KEY` (32-byte hex; signs certificate serials and at-rest fields)

## Backups

- **Postgres**: managed daily backups + 7-day PITR. For self-hosted, run
  `pg_dump` nightly into a backup bucket with object lock.
- **Object storage**: enable versioning + lifecycle policies. Minimum 90-day
  retention for compliance training videos.
- **Disaster recovery**: target **RPO = 1h**, **RTO = 4h** for the production
  workload. Test quarterly.

## Health & monitoring

- Liveness: `GET /api/health`
- Add an uptime monitor on the public URL.
- Ship structured JSON logs to your SIEM.
- Watch query latency (Prisma metrics endpoint), 5xx rate, queue depth.

## Hardening checklist

See [SECURITY.md](./SECURITY.md). Before go-live, verify:

- [ ] Forced HTTPS with HSTS preload
- [ ] CSP, X-Frame-Options DENY, Referrer-Policy strict
- [ ] MFA enforced for all admins
- [ ] DB encryption at rest + TLS in transit
- [ ] Object storage private; access via signed URLs only
- [ ] Audit log retention configured (≥ 1 year)
- [ ] Backup restore drill completed
- [ ] Dependency scan + container scan passing
