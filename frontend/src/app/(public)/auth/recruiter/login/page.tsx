import { PortalLoginForm } from "@/components/auth/portal-login-form";

export default function RecruiterLoginPage() {
  return (
    <PortalLoginForm
      config={{
        role: "recruiter",
        badge: "Employer & Recruiter Workspace",
        title: "Recruiter Portal Sign In",
        subtitle:
          "Publish job openings, screen verified campus applicants, and manage hiring pipelines efficiently.",
        defaultEmail: "hr@brahmaputradigital.in",
        redirectTo: "/recruiter",
        ctaLabel: "Sign in to Recruiter Portal",
        accentClass: "border-sky-200 bg-sky-50 text-sky-700",
        features: [
          "Post roles with eligibility criteria, skills, and compensation",
          "Shortlist candidates and track interview stages",
          "Review skill-match insights while keeping full hiring control",
        ],
        registerHref: "/auth/register?role=recruiter",
        registerLabel: "Create a recruiter account",
      }}
    />
  );
}
