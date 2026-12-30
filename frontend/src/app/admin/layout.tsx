"use client";

import React from "react";
import {
  LayoutDashboard,
  Users,
  ShieldCheck,
  FolderKanban,
  KeyRound,
  BarChart3,
  Settings,
} from "lucide-react";
import { PortalShell, PortalNavItem } from "@/components/layout/portal-shell";

const ADMIN_NAV: PortalNavItem[] = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "User Management", href: "/admin/users", icon: Users },
  { label: "Verification Queue", href: "/admin/verification", icon: ShieldCheck },
  { label: "Categories", href: "/admin/categories", icon: FolderKanban },
  { label: "Access & Roles", href: "/admin/access", icon: KeyRound },
  { label: "Analytics", href: "/admin/analytics", icon: BarChart3 },
  { label: "System Settings", href: "/admin/settings", icon: Settings },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <PortalShell role="admin" navItems={ADMIN_NAV}>
      {children}
    </PortalShell>
  );
}
