"use client";

import React from "react";
import {
  LayoutDashboard,
  Building2,
  Briefcase,
  Users,
  Sparkles,
} from "lucide-react";
import { PortalShell, PortalNavItem } from "@/components/layout/portal-shell";

const RECRUITER_NAV: PortalNavItem[] = [
  { label: "Overview", href: "/recruiter", icon: LayoutDashboard },
  { label: "Company Profile", href: "/recruiter/company", icon: Building2 },
  { label: "Job Postings", href: "/recruiter/jobs", icon: Briefcase },
  { label: "Applicants", href: "/recruiter/applicants", icon: Users },
  { label: "AI Matching", href: "/recruiter/ai-matching", icon: Sparkles, badge: "Demo" },
];

export default function RecruiterLayout({ children }: { children: React.ReactNode }) {
  return (
    <PortalShell role="recruiter" navItems={RECRUITER_NAV}>
      {children}
    </PortalShell>
  );
}
