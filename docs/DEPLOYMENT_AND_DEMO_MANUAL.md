# GrowthWeave — Demo Server Deployment & Client Walkthrough Guideline

**Product:** GrowthWeave — Education, College Discovery & Career Management Platform  
**Developed by:** Aajori Private Limited  
**Version:** 1.0 (Prototype / Client Demo Release)  
**Date:** December 30, 2026

---

## 1. Prerequisites on Demo Server

- **OS:** Ubuntu 22.04 / 24.04 LTS (recommended) or any Linux server
- **Docker Engine:** v24+ with **Docker Compose v2+** (`docker compose version`)
- **Resources:** Minimum 2 vCPU, 2–4 GB RAM, 15 GB disk
- **Ports:** `80` (HTTP), `443` (HTTPS if using SSL), or `8080` (default Compose port)
- **Domain (optional):** DNS `A` record pointing to your demo server IP

---

## 2. Step-by-Step Deployment

### Step 1: Copy the Project to the Server
```bash
git clone <your-repo-url> growthweave
cd growthweave
```
*(Or upload the folder via `scp` / `rsync`, excluding `node_modules` and `frontend/.next`.)*

### Step 2: Configure Environment Variables
```bash
cp .env.example .env
nano .env
```
Recommended `.env` values for a live demo server:
```env
NEXT_PUBLIC_APP_NAME=GrowthWeave
NEXT_PUBLIC_APP_ENV=production
NEXT_PUBLIC_USE_MOCK_DATA=true
NEXT_PUBLIC_API_BASE_URL=https://your-demo-domain.com/api/v1

APP_PORT=8080
DEV_PORT=3000
NODE_ENV=production
BUILD_TARGET=production
```
> **Note:** Set `APP_PORT=80` if you are **not** placing another reverse proxy (like host Nginx / Caddy / Cloudflare Tunnel) in front of Docker.

### Step 3: Build and Start the Stack
```bash
docker compose up --build -d
```

### Step 4: Verify Containers & Health
```bash
docker compose ps
curl -I http://localhost:8080/health
curl http://localhost:8080/api/health
```
Expected `/api/health` response:
```json
{"status":"ok","service":"growthweave-frontend","mode":"prototype-mock","timestamp":"..."}
```

---

## 3. Optional: Domain & Free HTTPS (Host Nginx or Caddy)

If exposing publicly with SSL, keep `APP_PORT=8080` in `.env` and proxy your domain to `127.0.0.1:8080`.

**Example using Caddy (automatic HTTPS):**
```caddyfile
demo.growthweave.in {
    reverse_proxy 127.0.0.1:8080
}
```
*(Or use host Nginx + Certbot: `sudo certbot --nginx -d demo.growthweave.in`.)*

---

## 4. Maintenance & Operations Commands

| Action | Command |
| --- | --- |
| View live logs | `docker compose logs -f frontend nginx` |
| Restart stack | `docker compose restart` |
| Stop stack | `docker compose down` |
| Pull & rebuild after updates | `docker compose up --build -d` |
| Full clean rebuild (no cache) | `docker compose build --no-cache && docker compose up -d` |
| Check resource usage | `docker stats` |

---

## 5. Client Demo Walkthrough Order (All Portals)

Share these URLs (replace `https://demo.growthweave.in` with your server URL):

| Step | Area | URL | Highlights to Show |
| --- | --- | --- | --- |
| 1 | **Public Homepage** | `/` | Light CollegeDunia-style Campus Discovery hero, Study Goal carousel, 4-portal showcase, sticky AI Assistant |
| 2 | **College Discovery** | `/colleges` | 34-course dropdown, `+ More Courses` mega-menu, live filtering, bookmark colleges, detail pages |
| 3 | **Public Jobs** | `/jobs` | Search, filter by type/mode/industry, job detail pages |
| 4 | **Student Portal** | `/auth/login` → `/student` | Dedicated login, profile & skills, interactive MCQ exam runner (`/student/assessments/asm-1`), AI career guidance |
| 5 | **College Portal** | `/auth/college/login` → `/college` | Placement chart, student records, question bank CRUD, AI Question Lab |
| 6 | **Recruiter Portal** | `/auth/recruiter/login` → `/recruiter` | Hiring funnel, candidate pipeline, applicant shortlisting, AI matching preview |
| 7 | **Admin Console** | `/auth/admin/login` → `/admin` | Separated internal login, verification queue, audit events, categories, analytics, settings |

> **Tip:** To reset any demo changes made during a presentation, open any portal → click the **user avatar (top right)** → **Reset Demo Data**.

---

## 6. Related Documents & Pre-Production Notes

- **Client Overview Manual (Print to PDF):** `docs/GrowthWeave_Client_Manual.html`
- **QA Test Cases & Results:** `docs/TEST_CASES_AND_RESULTS.md` (46/46 live routes passed)
- **Future Backend Cutover:** API contracts are ready in `frontend/src/services/endpoints.ts`. When Django REST Framework + PostgreSQL + Redis + Celery are ready, uncomment the services in `docker-compose.yml`, enable `/api/v1/` in `infrastructure/nginx/nginx.conf`, and set `NEXT_PUBLIC_USE_MOCK_DATA=false`.
- **Security Note Before Production:** Upgrade `next` from `15.2.3` to a patched `15.x` release to resolve `CVE-2025-66478` flagged during `npm ci`.
