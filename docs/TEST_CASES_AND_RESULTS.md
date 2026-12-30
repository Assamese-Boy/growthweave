# GrowthWeave — Test Cases & QA Execution Report

**Environment:** Docker Compose (`aajori-frontend` + `aajori-nginx`) on `http://localhost:8080`  
**Date:** December 30, 2026  
**Overall Automated Result:** **PASS** (46/46 live HTTP routes & assets, 0 TypeScript errors, 0 ESLint errors, clean production build)

---

## 1. Automated Test Results Summary

| ID | Test Case | Expected Result | Actual Result | Status |
| --- | --- | --- | --- | --- |
| TC-01 | TypeScript static typecheck (`npx tsc --noEmit`) | 0 errors | 0 errors | PASS |
| TC-02 | ESLint code quality check (`npm run lint`) | 0 errors | 0 errors (11 `<img>` advisory warnings) | PASS |
| TC-03 | Next.js production build (`npm run build` in Docker) | Exit 0, all routes generated | Exit 0 (40 static + 4 dynamic routes) | PASS |
| TC-04 | All 46 live routes, dynamic pages & static assets on `:8080` | HTTP 200 on all | 46 PASSED / 0 FAILED | PASS |
| TC-05 | Unknown route handling (`/non-existent-route-check`) | HTTP 404 | HTTP 404 | PASS |
| TC-06 | Nginx health endpoint (`/health`) | HTTP 200 | HTTP 200 | PASS |
| TC-07 | Next.js API health endpoint (`/api/health`) | JSON `status: ok`, `service: growthweave-frontend` | Verified | PASS |
| TC-08 | GrowthWeave rebrand & old name check on `/` | `GrowthWeave` present, `Aajori EduConnect` absent | `GrowthWeave=True`, `OldAajoriEduConnect=False` | PASS |
| TC-09 | Smooth page-entry transition class (`animate-page-enter`) | Present in rendered HTML | `SmoothPageEnter=True` | PASS |
| TC-10 | Security headers from Nginx | `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy` | `SAMEORIGIN`, `nosniff`, `strict-origin-when-cross-origin` | PASS |

---

## 2. Functional Test Cases Matrix (Manual / UAT Checklist)

Use this checklist during client walkthrough or before production sign-off:

### A. Public Website & Discovery
| ID | Scenario | Steps | Expected Behavior | Status |
| --- | --- | --- | --- | --- |
| PUB-01 | Default light discovery theme | Open `http://localhost:8080` | Renders light **Campus Discovery** hero, Study Goal carousel, light 4-portal showcase, and blue/teal CTA card | Ready to verify |
| PUB-02 | Global search bar (header & hero) | Enter `Guwahati` → click Search | Navigates to `/colleges?q=Guwahati` with filtered results | Ready to verify |
| PUB-03 | Save/bookmark college | Click bookmark icon on a featured college | Icon toggles & persists in `localStorage` (`growthweave_demo_v1`) after reload | Ready to verify |
| PUB-04 | College & Job detail pages | Click any college or job card | Loads `/colleges/[id]` or `/jobs/[id]` with full details | HTTP 200 PASS |
| PUB-05 | Mobile navigation drawer | Resize to mobile width → open menu | Drawer opens smoothly; Sample A/B switcher navigates to `/?design=...` | Ready to verify |

### B. Dedicated Authentication Flows
| ID | Scenario | Route | Expected Behavior | Status |
| --- | --- | --- | --- | --- |
| AUTH-01 | Student login & validation | `/auth/login` | Empty/invalid email shows Zod error; valid submit navigates to `/student` | HTTP 200 PASS |
| AUTH-02 | College partner login | `/auth/college/login` | Shows teal College branding; navigates to `/college` | HTTP 200 PASS |
| AUTH-03 | Recruiter login | `/auth/recruiter/login` | Shows sky/blue Recruiter branding; navigates to `/recruiter` | HTTP 200 PASS |
| AUTH-04 | Admin console login | `/auth/admin/login` | Dark internal console banner; not linked from public student login; navigates to `/admin` | HTTP 200 PASS |
| AUTH-05 | Password visibility toggle | Any login page | Eye icon toggles password masking cleanly | Ready to verify |
| AUTH-06 | Registration / Forgot / Verify | `/auth/register`, `/auth/forgot-password`, `/auth/verify` | All render with responsive forms | HTTP 200 PASS |

### C. Student Portal (`/student`)
| ID | Scenario | Route | Expected Behavior | Status |
| --- | --- | --- | --- | --- |
| STU-01 | Dashboard KPIs & chart | `/student` | Shows welcome banner, completion bar, Recharts bar chart, upcoming tests | HTTP 200 PASS |
| STU-02 | Profile edit & skills add/remove | `/student/profile` | Updates name/phone/bio/skills; persists across reload | Ready to verify |
| STU-03 | Interactive MCQ exam runner | `/student/assessments/asm-1` | Instructions → live timer → select options → flag review → submit → score & review | HTTP 200 PASS |
| STU-04 | Apply to job & track status | `/student/jobs` → `/student/applications` | Application appears in tracker & persists in `localStorage` | Ready to verify |
| STU-05 | AI Career Guidance preview | `/student/ai-guidance` | Displays clearly labeled sample AI recommendations | HTTP 200 PASS |

### D. College Management Portal (`/college`)
| ID | Scenario | Route | Expected Behavior | Status |
| --- | --- | --- | --- | --- |
| COL-01 | Overview with quick-actions & bars | `/college` | Shows 4 quick-action cards, dept placement chart, assessment progress bars, offers | HTTP 200 PASS |
| COL-02 | Student directory & profile modal | `/college/students` | All 7 sample students show populated education & certifications | Ready to verify |
| COL-03 | Question bank CRUD | `/college/question-bank` | Create, approve, and delete MCQs; persists in `localStorage` | Ready to verify |
| COL-04 | AI Question Lab | `/college/ai-assessment` | Preview suggested MCQs → click **Approve & Add to Bank** → appears in bank | HTTP 200 PASS |

### E. Recruiter Portal (`/recruiter`)
| ID | Scenario | Route | Expected Behavior | Status |
| --- | --- | --- | --- | --- |
| REC-01 | Overview funnel & pipeline | `/recruiter` | Shows quick actions, funnel chart, candidate pipeline bars, upcoming interviews | HTTP 200 PASS |
| REC-02 | Post / close / reopen job | `/recruiter/jobs` | Status updates persist across reload | Ready to verify |
| REC-03 | Applicant shortlist update | `/recruiter/applicants` | Changing candidate stage updates pipeline counts | Ready to verify |
| REC-04 | AI candidate matching preview | `/recruiter/ai-matching` | Clearly labeled as simulated demo data | HTTP 200 PASS |

### F. Super Admin Portal (`/admin`)
| ID | Scenario | Route | Expected Behavior | Status |
| --- | --- | --- | --- | --- |
| ADM-01 | Admin overview & audit log | `/admin` | Shows quick governance strip, health badge, verification queue, top colleges, audit log | HTTP 200 PASS |
| ADM-02 | Verification approve/reject | `/admin/verification` | Status updates reflect across portals & persist | Ready to verify |
| ADM-03 | Category create/delete | `/admin/categories` | Persists across reload | Ready to verify |
| ADM-04 | Quick Search & Mark All Read | Any portal topbar | Live dropdown filters pages/colleges/jobs/exams; notifications clear unread count | Ready to verify |

---

## 3. Known Advisories Before Production
1. **Upgrade `next` (`15.2.3`)** to a patched 15.x release to resolve `CVE-2025-66478` flagged during `npm ci`.
2. **Replace prototype auth & `localStorage`** with Django REST Framework JWT endpoints (`src/services/endpoints.ts`).
3. **Optional cleanup:** Migrate `<img>` tags to `next/image` to eliminate the 11 ESLint advisory warnings.
