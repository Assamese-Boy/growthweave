# GrowthWeave — Education, College Discovery & Career Management Platform

**Developed for:** Aajori Private Limited  
**Type:** High-fidelity interactive frontend prototype (client-facing demo)

> **Note:** This repository contains the frontend prototype only, using realistic mock datasets for Assam, Northeast India, and national institutions. No production backend, database, real authentication, or live AI models are included in this phase.

---

## Portals & Key Routes

### Public Website
- `/` — Homepage (hero, global search, featured institutions, popular courses, career opportunities, stats, how it works)
- `/colleges` — College discovery directory with search, state, district, institution type, and course filters
- `/colleges/[id]` — College details (overview, courses, admissions, facilities, contact)
- `/jobs` — Public job discovery with search and filters
- `/jobs/[id]` — Job details with company info and demo apply action
- `/auth/login`, `/auth/register`, `/auth/forgot-password`, `/auth/verify` — Authentication & onboarding UI flows

### Student Portal (`/student`)
- `/student` — Dashboard with KPIs, performance chart, upcoming assessments, applications, recommended jobs & colleges
- `/student/profile` — Profile editing, skills management, education history, certifications, resume preview
- `/student/colleges` — Saved & browsable colleges
- `/student/assessments` & `/student/assessments/[id]` — Interactive examination runner (instructions, timer demo, MCQ navigation, question palette, mark for review, instant scoring & answer review)
- `/student/jobs` — Browse and apply to jobs (persisted in local browser storage)
- `/student/applications` — Submitted applications, shortlist/interview tracking & placement history
- `/student/ai-guidance` — AI career guidance preview (clearly labeled as sample data)

### College Management Portal (`/college`)
- `/college` — Overview KPIs & department placement chart
- `/college/institution` — Institution profile, departments, courses, and facilities
- `/college/students` — Student directory with search, filter, and profile modal
- `/college/question-bank` — Question bank with create/approve/delete MCQ workflows
- `/college/assessments` — Assessment scheduling & preview
- `/college/ai-assessment` — AI-assisted question drafting UI with human review & approve-to-bank workflow
- `/college/placements` — Placement records & statistics

### Company / Recruiter Portal (`/recruiter`)
- `/recruiter` — Overview KPIs & application trend chart
- `/recruiter/company` — Company profile management
- `/recruiter/jobs` — Create, manage, and close/reopen job postings
- `/recruiter/applicants` — Applicant tracking with interactive stage/shortlist updates
- `/recruiter/ai-matching` — Simulated candidate-job matching preview (recruiters retain final decisions)

### Super Administrator Portal (`/admin`)
- `/admin` — Ecosystem KPIs, registration growth chart, verification queue summary
- `/admin/users` — Unified directory for students, colleges, companies & administrators
- `/admin/verification` — Approve/reject colleges & companies
- `/admin/categories` — Create/delete course, academic, job, and assessment categories
- `/admin/access` — Role & permission definitions (RBAC preview)
- `/admin/analytics` — Registration, jobs, and placement analytics charts
- `/admin/settings` — General, branding, and notification configuration

---

## Project Structure

```text
collegedunia/
├── frontend/                  # Next.js 15 (App Router), TypeScript, Tailwind CSS, shadcn/ui
│   ├── public/                # Brand assets
│   ├── src/
│   │   ├── app/               # (public), student, college, recruiter, admin, api/health
│   │   ├── components/        # ui/, layout/, shared/
│   │   ├── lib/               # utilities
│   │   ├── mock-data/         # Structured Indian / Northeast India datasets
│   │   ├── services/          # API client abstraction & local demo store
│   │   └── types/             # TypeScript domain models
│   ├── Dockerfile             # Multi-stage Dockerfile (development & production targets)
│   └── package.json
├── infrastructure/
│   └── nginx/
│       └── nginx.conf         # Reverse proxy config (ready for future Django /api/v1/ upstream)
├── docker-compose.yml         # Production-like prototype stack (frontend + nginx)
├── docker-compose.dev.yml     # Development hot-reload override
├── .env.example               # Environment variables template
├── .dockerignore
└── README.md
```

---

## Docker Setup & Commands

### Prerequisites
- Docker Desktop / Docker Engine 24+
- Docker Compose v2+

### 1. Configure Environment
```bash
cp .env.example .env
```

### 2. Build and Start (Production-like Stack via Nginx)
```bash
docker compose up --build -d
```
- Access the platform at: **http://localhost:8080**
- Health endpoints:
  - Nginx: `http://localhost:8080/health`
  - Next.js: `http://localhost:8080/api/health`

### 3. Start in Development Mode (Hot Reload)
```bash
docker compose -f docker-compose.yml -f docker-compose.dev.yml up --build
```
- Access directly at: **http://localhost:3000**

### 4. View Logs
```bash
docker compose logs -f frontend
docker compose logs -f nginx
```

### 5. Stop Containers
```bash
docker compose down
```

### 6. Rebuild Cleanly
```bash
docker compose build --no-cache
docker compose up -d
```

---

## Local Development (Without Docker)

```bash
cd frontend
npm install
npm run dev
```
Open **http://localhost:3000**.

---

## Future Production Architecture Readiness

`docker-compose.yml`, `infrastructure/nginx/nginx.conf`, and `frontend/src/services/api-client.ts` are prepared for adding:
- **Django + Django REST Framework** (`backend` service proxied at `/api/v1/`)
- **PostgreSQL 16** (`db` service with named volume `postgres-data`)
- **Redis 7** (`redis` service with named volume `redis-data`)
- **Celery** (`celery` async worker service)
