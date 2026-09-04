# Lumen LMS

> Enterprise Learning & Development platform — onboarding, compliance,
> cybersecurity awareness, video learning, quizzes, certifications and analytics
> for mid-sized companies (300–2,000 employees).

Built to feel like the best parts of **Netflix** (video), **Microsoft Teams**
(corporate UX), **Udemy** (course structure) and **LinkedIn Learning**
(professional development) — packaged as a secure, self-hostable platform.

---

## Highlights

- **Role-based access** — Super Admin, HR Admin, L&D Admin, IT Admin, Manager,
  Trainer, Employee.
- **SSO** — Microsoft Entra ID (Azure AD), SAML 2.0, OAuth.
- **Course builder** — modules + lessons (Video / PDF / PPTX / DOCX / Embed /
  SCORM / Quiz), drag-and-drop upload, scheduling, mandatory flag.
- **Netflix-style player** — resume playback, captions, playback speed,
  fullscreen, watch tracking, **anti-skip** for required training.
- **Quiz engine** — Multiple choice, Identification, True/False, Scenario,
  randomized order, time limits, retakes, server-side grading.
- **Auto-issued certificates** — branded PDF, HMAC-signed serial, public
  verification URL, expiry reminders.
- **Compliance** — ISO 27001 / GDPR / SOC 2 alignment, audit log, mandatory
  course tracking, audit-ready exports.
- **Analytics** — completion rates, department metrics, quiz performance,
  learning hours, top learners, downloadable PDF / Excel / CSV reports.
- **Learning paths** — IT onboarding, manager development, compliance tracks,
  prerequisites and progress.
- **Notifications** — email, in-app and Microsoft Teams webhooks; deadline /
  expiry reminders.
- **Gamification** — badges, streaks, leaderboards, points.
- **Mobile-first** — responsive, works on iOS / Android, downloadable lessons.
- **Modern stack** — Next.js 14 App Router, TypeScript, Tailwind CSS, Prisma,
  PostgreSQL, S3-compatible storage, Docker.

See **[ARCHITECTURE.md](./ARCHITECTURE.md)**, **[DEPLOYMENT.md](./DEPLOYMENT.md)**
and **[SECURITY.md](./SECURITY.md)**.

---

## Stack

| Layer       | Choice                                                       |
| ----------- | ------------------------------------------------------------ |
| Frontend    | Next.js 14 (App Router) · React 18 · TypeScript · Tailwind 3 |
| Charts      | Recharts                                                     |
| Backend API | Next.js Route Handlers (REST), Node 20                       |
| Database    | PostgreSQL 16 + Prisma ORM                                   |
| Auth        | NextAuth.js + Microsoft Entra ID provider, JWT sessions      |
| Storage     | S3-compatible (AWS S3 / MinIO) · presigned uploads           |
| Email       | SMTP (any provider)                                          |
| Teams       | Microsoft Teams Incoming Webhooks                            |
| Container   | Docker (multi-stage) + docker-compose                        |
| Deploy      | Vercel · Azure Container Apps · AWS ECS · self-hosted        |

---

## Getting started

```bash
# 1. Install
npm install

# 2. Configure env
cp .env.example .env
# fill DATABASE_URL, NEXTAUTH_SECRET, AZURE_AD_*, S3_*

# 3. Start dependencies (Postgres + MinIO)
docker compose up -d db minio

# 4. Apply schema & seed
npx prisma migrate dev --name init
npm run prisma:seed

# 5. Run the app
npm run dev          # http://localhost:3000
```

Default seeded credentials (dev only):

| Email                  | Password    | Role      |
| ---------------------- | ----------- | --------- |
| admin@acme.com         | Welcome1!   | LD\_ADMIN |
| alex.reyes@acme.com    | Welcome1!   | EMPLOYEE  |

Set `DEMO_MODE=true` in `.env` to browse the seeded UI without signing in
(middleware skips the auth check). Turn it off in every non-dev environment.

---

## Key URLs

| Page                   | Path                            |
| ---------------------- | ------------------------------- |
| Landing                | `/`                             |
| Login (SSO + email)    | `/login`                        |
| Employee dashboard     | `/dashboard`                    |
| Course library         | `/courses`                      |
| Course detail          | `/courses/[slug]`               |
| Lesson player          | `/learn/[slug]/[lessonId]`      |
| Quiz                   | `/quiz/[id]`                    |
| Certificates           | `/certificates`                 |
| Learning paths         | `/learning-paths`               |
| AI assistant           | `/assistant`                    |
| Notifications          | `/notifications`                |
| Public cert. verify    | `/verify/[serial]`              |
| Admin overview         | `/admin`                        |
| Users                  | `/admin/users`                  |
| Courses                | `/admin/courses`                |
| New course             | `/admin/courses/new`            |
| Compliance             | `/admin/compliance`             |
| Reports                | `/admin/reports`                |
| Settings               | `/admin/settings`               |
| Health                 | `/api/health`                   |

---

## Project layout

```
prisma/
  schema.prisma         # Full data model (users, courses, lessons, quizzes,
                        # enrollments, certificates, paths, audit logs, …)
  seed.ts               # Dev seed
src/
  app/                  # Next.js App Router pages + REST API
    api/                # /api/courses, /api/users, /api/uploads/sign,
                        # /api/auth/[...nextauth], /api/assistant, …
    admin/              # Admin console (RBAC-guarded via middleware)
    courses/, learn/, quiz/, certificates/, learning-paths/,
    notifications/, assistant/, verify/[serial]/
  components/
    ui/                 # Button, Card, Badge, Avatar, Input, Logo, …
    layout/             # Sidebar, Topbar, AppShell, ThemeToggle
    course/             # CourseCard, VideoPlayer (anti-skip)
    quiz/               # QuizRunner (MC / TF / Identification / Scenario)
    charts/             # Recharts wrappers in brand colors
    dashboard/          # StatCard
  lib/
    auth.ts             # Session + permission helpers (RBAC matrix)
    db.ts               # Prisma singleton
    api.ts              # JSON helpers, pagination
    types.ts            # Shared TS types
    mockData.ts         # Demo data so the UI runs without a DB
    utils.ts            # cn(), formatDate(), formatDuration(), initials, pct
Dockerfile              # Multi-stage build for the Next.js server
docker-compose.yml      # App + Postgres + MinIO
```

---

## Roadmap

- AI features (`AI_*` env vars wired): course recommendations, quiz generator,
  policy explanation chatbot, skills-gap analysis (see ARCHITECTURE.md).
- SCORM 1.2 / 2004 runtime player.
- Native mobile companion (React Native).
- Offline downloads for required-training videos.
