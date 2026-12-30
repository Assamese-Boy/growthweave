/**
 * GrowthWeave REST API Endpoint Definitions & Typed Service Contracts
 *
 * Prepared for future Django + Django REST Framework backend integration
 * mounted behind Nginx at `/api/v1/`.
 *
 * To switch a module from mock data to the live backend:
 * 1. Set NEXT_PUBLIC_USE_MOCK_DATA=false in `.env`
 * 2. Uncomment/point the corresponding service call in your hook or store.
 */

import { apiRequest } from "./api-client";
import type {
  Assessment,
  College,
  Company,
  Job,
  JobApplication,
  PlatformCategory,
  Question,
  Student,
  UserRole,
  VerificationStatus,
} from "@/types";

export const API_ENDPOINTS = {
  auth: {
    login: "/auth/token/",
    refresh: "/auth/token/refresh/",
    logout: "/auth/logout/",
    register: "/auth/register/",
    verifyEmail: "/auth/verify-email/",
    forgotPassword: "/auth/password-reset/",
    me: "/auth/me/",
  },
  colleges: {
    list: "/colleges/",
    detail: (id: string) => `/colleges/${id}/`,
    verify: (id: string) => `/colleges/${id}/verify/`,
    saved: "/students/me/saved-colleges/",
  },
  students: {
    list: "/students/",
    me: "/students/me/",
    detail: (id: string) => `/students/${id}/`,
  },
  assessments: {
    list: "/assessments/",
    detail: (id: string) => `/assessments/${id}/`,
    submit: (id: string) => `/assessments/${id}/submissions/`,
    questions: "/questions/",
    questionDetail: (id: string) => `/questions/${id}/`,
    aiDraft: "/ai/assessments/draft-questions/",
  },
  jobs: {
    list: "/jobs/",
    detail: (id: string) => `/jobs/${id}/`,
    applications: "/applications/",
    applicationDetail: (id: string) => `/applications/${id}/`,
    aiMatch: (jobId: string) => `/ai/jobs/${jobId}/match-candidates/`,
  },
  companies: {
    list: "/companies/",
    detail: (id: string) => `/companies/${id}/`,
    verify: (id: string) => `/companies/${id}/verify/`,
  },
  admin: {
    categories: "/admin/categories/",
    categoryDetail: (id: string) => `/admin/categories/${id}/`,
    analytics: "/admin/analytics/overview/",
    settings: "/admin/settings/",
  },
} as const;

export const authService = {
  login: (email: string, password: string, portal: UserRole) =>
    apiRequest<{ access: string; refresh: string; role: UserRole }>(API_ENDPOINTS.auth.login, {
      method: "POST",
      body: JSON.stringify({ email, password, portal }),
    }),
  me: () => apiRequest<{ id: string; email: string; role: UserRole }>(API_ENDPOINTS.auth.me),
};

export const collegeService = {
  list: () => apiRequest<College[]>(API_ENDPOINTS.colleges.list),
  get: (id: string) => apiRequest<College>(API_ENDPOINTS.colleges.detail(id)),
  setStatus: (id: string, status: VerificationStatus) =>
    apiRequest<College>(API_ENDPOINTS.colleges.verify(id), {
      method: "PATCH",
      body: JSON.stringify({ status }),
    }),
};

export const studentService = {
  list: () => apiRequest<Student[]>(API_ENDPOINTS.students.list),
  getMe: () => apiRequest<Student>(API_ENDPOINTS.students.me),
  updateMe: (payload: Partial<Student>) =>
    apiRequest<Student>(API_ENDPOINTS.students.me, {
      method: "PATCH",
      body: JSON.stringify(payload),
    }),
};

export const assessmentService = {
  list: () => apiRequest<Assessment[]>(API_ENDPOINTS.assessments.list),
  listQuestions: () => apiRequest<Question[]>(API_ENDPOINTS.assessments.questions),
  createQuestion: (payload: Omit<Question, "id" | "createdAt">) =>
    apiRequest<Question>(API_ENDPOINTS.assessments.questions, {
      method: "POST",
      body: JSON.stringify(payload),
    }),
};

export const jobService = {
  list: () => apiRequest<Job[]>(API_ENDPOINTS.jobs.list),
  create: (payload: Omit<Job, "id" | "postedAt" | "applicantsCount" | "shortlistedCount">) =>
    apiRequest<Job>(API_ENDPOINTS.jobs.list, {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  listApplications: () => apiRequest<JobApplication[]>(API_ENDPOINTS.jobs.applications),
  apply: (jobId: string) =>
    apiRequest<JobApplication>(API_ENDPOINTS.jobs.applications, {
      method: "POST",
      body: JSON.stringify({ job_id: jobId }),
    }),
};

export const companyService = {
  list: () => apiRequest<Company[]>(API_ENDPOINTS.companies.list),
  setStatus: (id: string, status: VerificationStatus) =>
    apiRequest<Company>(API_ENDPOINTS.companies.verify(id), {
      method: "PATCH",
      body: JSON.stringify({ status }),
    }),
};

export const categoryService = {
  list: () => apiRequest<PlatformCategory[]>(API_ENDPOINTS.admin.categories),
  create: (payload: Omit<PlatformCategory, "id">) =>
    apiRequest<PlatformCategory>(API_ENDPOINTS.admin.categories, {
      method: "POST",
      body: JSON.stringify(payload),
    }),
};
