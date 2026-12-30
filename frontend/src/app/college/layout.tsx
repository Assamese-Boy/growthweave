"use client";

import React from "react";
import {
  LayoutDashboard,
  Building2,
  Users,
  Database,
  ClipboardList,
  Sparkles,
  Award,
} from "lucide-react";
import { PortalShell, PortalNavItem } from "@/components/layout/portal-shell";

const COLLEGE_NAV: PortalNavItem[] = [
  { label: "Overview", href: "/college", icon: LayoutDashboard },
  { label: "Institution Profile", href: "/college/institution", icon: Building2 },
  { label: "Student Directory", href: "/college/students", icon: Users },
  { label: "Question Bank", href: "/college/question-bank", icon: Database },
  { label: "Assessments", href: "/college/assessments", icon: ClipboardList },
  { label: "AI Assessment Lab", href: "/college/ai-assessment", icon: Sparkles, badge: "Demo" },
  { label: "Placements", href: "/college/placements", icon: Award },
];

export default function CollegeLayout({ children }: { children: React.ReactNode }) {
  return (
    <PortalShell role="college" navItems={COLLEGE_NAV}>
      {children}
    </PortalShell>
  );
}
