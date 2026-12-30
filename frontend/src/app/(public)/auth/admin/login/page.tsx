import { PortalLoginForm } from "@/components/auth/portal-login-form";

export default function AdminLoginPage() {
  return (
    <PortalLoginForm
      config={{
        role: "admin",
        badge: "Internal Platform Console",
        title: "Administrator Sign In",
        subtitle:
          "Authorized platform governance for verification queues, role-based access, analytics, and configuration.",
        defaultEmail: "admin@growthweave.in",
        redirectTo: "/admin",
        ctaLabel: "Sign in to Admin Console",
        accentClass: "border-slate-700 bg-slate-800 text-teal-300",
        features: [
          "Approve or reject pending college & employer verifications",
          "Manage users, roles, permissions, and taxonomy categories",
          "Monitor ecosystem-wide registration and placement analytics",
        ],
        isInternalAdmin: true,
      }}
    />
  );
}
