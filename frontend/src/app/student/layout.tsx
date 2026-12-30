"use client";

import React from "react";
import {
  LayoutDashboard,
  UserCircle,
  Building2,
  ClipboardCheck,
  Briefcase,
  FileText,
  Sparkles,
} from "lucide-react";
import { PortalShell, PortalNavItem } from "@/components/layout/portal-shell";

const STUDENT_NAV: PortalNavItem[] = [
  { label: "Dashboard", href: "/student", icon: LayoutDashboard },
  { label: "My Profile", href: "/student/profile", icon: UserCircle },
  { label: "College Discovery", href: "/student/colleges", icon: Building2 },
  { label: "Assessment Centre", href: "/student/assessments", icon: ClipboardCheck },
  { label: "Browse Jobs", href: "/student/jobs", icon: Briefcase },
  { label: "Applications", href: "/student/applications", icon: FileText },
  { label: "AI Career Guidance", href: "/student/ai-guidance", icon: Sparkles, badge: "Demo" },
];

export default function StudentLayout({ children }: { children: React.ReactNode }) {
  return (
    <PortalShell role="student" navItems={STUDENT_NAV}>
      {children}
    </PortalShell>
  );
}
