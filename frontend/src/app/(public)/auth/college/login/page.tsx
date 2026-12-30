import { PortalLoginForm } from "@/components/auth/portal-login-form";

export default function CollegeLoginPage() {
  return (
    <PortalLoginForm
      config={{
        role: "college",
        badge: "Institution & Placement Suite",
        title: "College Partner Sign In",
        subtitle:
          "Manage institutional profiles, students, question banks, online assessments, and placement records.",
        defaultEmail: "placement@gauhati.edu.in",
        redirectTo: "/college",
        ctaLabel: "Sign in to College Portal",
        accentClass: "border-teal-200 bg-teal-50 text-teal-700",
        features: [
          "Manage verified institution profiles and departments",
          "Schedule assessments and curate faculty-approved question banks",
          "Track student placements and coordinate recruiter drives",
        ],
        registerHref: "/auth/register?role=college",
        registerLabel: "Register your institution",
      }}
    />
  );
}
