# Architecture

Lumen LMS is a **Next.js 14 monolith** (with an internal modular structure)
backed by **PostgreSQL** and **S3-compatible** object storage, deployable to
any container platform.

```
┌──────────────────────┐     ┌────────────────────────────────────────────┐
│   Browser / Mobile   │────▶│     Next.js (App Router) — Edge + Node     │
│  (employees, admins) │     │  RSC pages · /api Route Handlers · NextAuth │
└──────────────────────┘     └──┬───────────────┬─────────────────┬───────┘
                                │               │                 │
                  presigned     │ SQL (Prisma)  │ SMTP / Teams    │ HMAC verify
                  PUT / GET     ▼               ▼                 ▼
                ┌──────────┐ ┌────────────┐ ┌──────────┐  ┌───────────────┐
                │   S3 /   │ │ PostgreSQL │ │  Email / │  │ Cert. verify  │
                │  MinIO   │ │  (Prisma)  │ │  Teams   │  │  /verify/:id  │
                └──────────┘ └────────────┘ └──────────┘  └───────────────┘
```

## Domains

The app is organized around 6 product domains. Each maps to Prisma models,
API routes, and UI surfaces:

| Domain          | Prisma models                                    | UI                                  |
| --------------- | ------------------------------------------------ | ----------------------------------- |
| **Identity**    | `User`, `Department`, `Team`, `Session`          | `/login`, `/admin/users`            |
| **Catalog**     | `Course`, `Module`, `Lesson`, `Category`, `Tag`  | `/courses`, `/admin/courses`        |
| **Learning**    | `Enrollment`, `LessonProgress`, `LessonWatchEvent`, `LearningPath*` | `/dashboard`, `/learn/*`, `/learning-paths` |
| **Assessment**  | `Quiz`, `Question`, `QuestionOption`, `QuizAttempt` | `/quiz/[id]`                     |
| **Credential**  | `Certificate`, `Badge`, `UserBadge`              | `/certificates`                     |
| **Operations**  | `Notification`, `AuditLog`, `SystemSetting`      | `/notifications`, `/admin/compliance`, `/admin/settings` |

## Frontend

- **Next.js App Router** with React Server Components for data-heavy pages
  (dashboards, library) and client components for interactivity (video player,
  quiz runner, settings toggles).
- **Tailwind CSS** with a design system in `tailwind.config.ts`:
  - **Brand orange** scale (50 → 900), centered on `#F97316`.
  - **Ink** (cool slate) scale for text and surfaces.
  - Class-based dark mode toggled via `<html class="dark">`.
- **Recharts** for analytics. Charts are isolated in `components/charts/`
  to allow lazy loading.
- **Accessibility**: focus ring tokens in `globals.css`, semantic HTML,
  ARIA on Progress, Tabs, video controls.

## Backend (REST API)

All API routes live under `src/app/api/*` and follow consistent conventions:

- JSON request and response (`{ ok: true, data }` or `{ ok: false, error }`).
- Zod schemas validate every input — see `api/courses/route.ts` for the pattern.
- `requireSession()` + `can(role, perm)` guard every privileged endpoint.
- Pagination via `getPagination()` helper.

Implemented stubs (extend with Prisma calls):

| Endpoint                                | Verb            | Purpose                                  |
| --------------------------------------- | --------------- | ---------------------------------------- |
| `/api/health`                           | GET             | Health probe                             |
| `/api/courses`                          | GET, POST       | List / create course                     |
| `/api/courses/[id]`                     | GET, PATCH, DEL | Course detail / update / delete          |
| `/api/users`                            | GET, POST       | List / invite user                       |
| `/api/enrollments`                      | GET, POST       | Self-enrollments / assign to users       |
| `/api/progress`                         | POST            | Lesson position + watch events           |
| `/api/quiz/[id]/submit`                 | POST            | Server-side grading + attempt persist    |
| `/api/certificates`                     | GET, POST       | List / issue (HMAC-signed serial)        |
| `/api/uploads/sign`                     | POST            | Presigned PUT URL for S3 uploads         |
| `/api/notifications`                    | GET, POST       | Receive / fan-out (in-app/email/Teams)   |
| `/api/reports/completion`               | GET             | Completion analytics for dashboards      |

## Authentication & RBAC

- **NextAuth.js** with the **Microsoft Entra ID** provider for SSO.
  Email/password (bcrypt) is supported as a fallback for non-SSO users.
- Sessions are JWT-based with a 30-minute idle timeout (configurable via
  `SESSION_TIMEOUT_MINUTES`). Refresh tokens stored encrypted at rest.
- The **RBAC matrix** lives in `src/lib/auth.ts` (`PERMS`):
  - `SUPER_ADMIN` ⇒ `*`
  - `LD_ADMIN`    ⇒ `course.*`, `path.*`, `report.read`, `user.read`
  - `HR_ADMIN`    ⇒ `user.*`, `compliance.*`, `report.read`
  - `IT_ADMIN`    ⇒ `user.*`, `system.*`
  - `MANAGER`     ⇒ `team.read`, `report.read`, `user.read.team`
  - `TRAINER`     ⇒ `course.write.own`, `course.read`
  - `EMPLOYEE`    ⇒ `self.*`, `course.read`, `enrollment.self`

## Storage & video

- All large files (videos, PDFs, slides, captions, certificate PDFs) live in
  S3-compatible storage. Browser uploads go **directly** via presigned PUT
  URLs (`/api/uploads/sign`) — the Node server never proxies the bytes.
- Video playback uses **signed GET URLs** with short TTL (`S3_SIGNED_URL_TTL`).
  Optional CloudFront / Azure CDN sits in front of the bucket.
- The custom `<VideoPlayer>` (`components/course/VideoPlayer.tsx`) implements
  resume, captions, playback rate, and an **anti-skip** guard for required
  training (forward seeks beyond 2 seconds snap back to the last valid time).
- For SCORM content we recommend **Rustici Engine** as a sidecar service.

## Notifications

A single `Notification` table powers in-app + email + Teams delivery:

- **In-app**: rendered via `/notifications` page and bell icon dropdown.
- **Email**: SMTP with HTML templates per `NotificationKind`.
- **Teams**: outgoing webhook (`TEAMS_WEBHOOK_URL`) for org-wide announcements
  and per-user channel mentions for managers.

A nightly cron (any scheduler — Vercel Cron, Azure Functions, or
`docker compose` cron sidecar) emits:
- Deadline reminders (`14 / 7 / 1` days before)
- Certificate expiry reminders (60 / 30 / 7 days before)
- Manager weekly digest of overdue assignments

## AI features (optional)

Wired through `AI_PROVIDER`/`ANTHROPIC_API_KEY`. Suggested implementations:

| Feature                       | Approach                                              |
| ----------------------------- | ----------------------------------------------------- |
| Course recommendations        | Embedding + cosine similarity over completed courses  |
| AI chatbot assistant          | Tool-using agent over course catalog + policies       |
| Quiz generator                | Few-shot prompt over a lesson transcript              |
| Training summaries            | Streamed summary on lesson page                       |
| Policy explanation assistant  | RAG over `Document` lessons                           |
| Skills gap analysis           | Compare role profile vs. completed competencies       |

## Scaling

- **Stateless web tier** behind a load balancer (auto-scale horizontally).
- **Postgres**: read replica for analytics, primary for OLTP. Use `pgbouncer`
  in transaction pooling mode.
- **Object storage**: S3 / Azure Blob is already horizontally scalable.
- **Background jobs**: BullMQ on Redis or Azure Service Bus for emails,
  certificate PDF generation, video transcoding, audit log shipping.
- **Search**: Postgres trigram + GIN by default; OpenSearch for >100k courses.
- **Caching**: Redis for hot reads (catalog, dashboards). RSCs already
  benefit from Next.js segment caching.

## Observability

- Structured JSON logs with request IDs.
- OpenTelemetry traces for HTTP + Prisma queries.
- `/api/health` for readiness/liveness.
- Audit logs (`AuditLog` model) capture every privileged action for ISO 27001 /
  SOC 2 evidence collection.
