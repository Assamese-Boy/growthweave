import { PortalLoginForm } from "@/components/auth/portal-login-form";

export default function StudentLoginPage() {
  return (
    <PortalLoginForm
      config={{
        role: "student",
        badge: "Student Portal",
        title: "Welcome back, Learner",
        subtitle:
          "Discover verified colleges, attempt skill assessments, and track your career applications in one place.",
        defaultEmail: "ananya.borah@student.growthweave.in",
        redirectTo: "/student",
        ctaLabel: "Sign in to Student Portal",
        accentClass: "border-blue-200 bg-blue-50 text-blue-700",
        features: [
          "Save and compare shortlisted colleges across India",
          "Take timed MCQ assessments with instant answer review",
          "Apply to verified jobs and track interview status",
        ],
        registerHref: "/auth/register?role=student",
        registerLabel: "Create a student account",
      }}
    />
  );
}
