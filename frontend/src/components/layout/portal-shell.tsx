"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Bell,
  ChevronDown,
  Globe,
  LogOut,
  Menu,
  X,
  RotateCcw,
  GraduationCap,
  Building2,
  Briefcase,
  ShieldCheck,
  Search,
} from "lucide-react";
import { cn, getInitials } from "@/lib/utils";
import { UserRole } from "@/types";
import { useDemoStore } from "@/services/demo-store";
import { AiAssistantWidget } from "@/components/shared/ai-assistant-widget";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export interface PortalNavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
}

const PORTAL_META: Record<
  UserRole,
  { title: string; subtitle: string; userName: string; userRoleLabel: string; accent: string; homeHref: string; loginHref: string }
> = {
  student: {
    title: "Student Portal",
    subtitle: "Learning, Discovery & Careers",
    userName: "Ananya Borah",
    userRoleLabel: "B.Tech CSE · GU",
    accent: "bg-blue-50 text-blue-700 border-blue-200",
    homeHref: "/student",
    loginHref: "/auth/login",
  },
  college: {
    title: "College Portal",
    subtitle: "Institution & Placement Suite",
    userName: "Dr. Pranjal Bezbaruah",
    userRoleLabel: "Placement Officer · GU",
    accent: "bg-teal-50 text-teal-700 border-teal-200",
    homeHref: "/college",
    loginHref: "/auth/college/login",
  },
  recruiter: {
    title: "Recruiter Portal",
    subtitle: "Talent & Hiring Workspace",
    userName: "Rituparna Goswami",
    userRoleLabel: "HR Lead · Brahmaputra Digital",
    accent: "bg-sky-50 text-sky-700 border-sky-200",
    homeHref: "/recruiter",
    loginHref: "/auth/recruiter/login",
  },
  admin: {
    title: "Super Admin",
    subtitle: "Platform Governance Console",
    userName: "Siddharth Deka",
    userRoleLabel: "GrowthWeave Platform Admin",
    accent: "bg-slate-100 text-slate-800 border-slate-300",
    homeHref: "/admin",
    loginHref: "/auth/admin/login",
  },
};

export function PortalShell({
  role,
  navItems,
  children,
}: {
  role: UserRole;
  navItems: PortalNavItem[];
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [quickQuery, setQuickQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const { notifications, markNotificationRead, resetDemoData, colleges, jobs, assessments } = useDemoStore();
  const meta = PORTAL_META[role];

  const portalNotifications = notifications.filter((n) => n.portal === role);
  const unreadCount = portalNotifications.filter((n) => !n.read).length;

  const markAllRead = () => {
    portalNotifications.filter((n) => !n.read).forEach((n) => markNotificationRead(n.id));
  };

  const quickResults = useMemo(() => {
    const q = quickQuery.trim().toLowerCase();
    if (!q) return [];
    const items: { label: string; sub: string; href: string; tag: string }[] = [];
    navItems.forEach((n) => {
      if (n.label.toLowerCase().includes(q)) {
        items.push({ label: n.label, sub: meta.title, href: n.href, tag: "Page" });
      }
    });
    colleges.forEach((c) => {
      if (c.name.toLowerCase().includes(q) || c.city.toLowerCase().includes(q)) {
        items.push({ label: c.name, sub: `${c.city}, ${c.state}`, href: `/colleges/${c.id}`, tag: "College" });
      }
    });
    jobs.forEach((j) => {
      if (j.title.toLowerCase().includes(q) || j.companyName.toLowerCase().includes(q)) {
        items.push({ label: j.title, sub: j.companyName, href: `/jobs/${j.id}`, tag: "Job" });
      }
    });
    assessments.forEach((a) => {
      if (a.title.toLowerCase().includes(q)) {
        items.push({ label: a.title, sub: `${a.durationMinutes} min · ${a.status}`, href: `/student/assessments/${a.id}`, tag: "Exam" });
      }
    });
    return items.slice(0, 6);
  }, [quickQuery, navItems, meta.title, colleges, jobs, assessments]);

  const isActive = (href: string) => {
    if (href === meta.homeHref) return pathname === href;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const SidebarContent = (
    <div className="flex h-full flex-col bg-white">
      <div className="flex h-16 shrink-0 items-center justify-between border-b border-slate-200 px-4">
        <Link href="/" className="flex items-center gap-2.5">
          <img src="/growthweave-logo.svg" alt="GrowthWeave" className="h-8 w-8 rounded-lg" />
          <div className="leading-tight">
            <p className="text-sm font-bold tracking-tight text-slate-900">GrowthWeave</p>
            <p className="text-[11px] font-medium text-slate-500">{meta.title}</p>
          </div>
        </Link>
        <button
          onClick={() => setMobileOpen(false)}
          className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 lg:hidden"
          aria-label="Close sidebar"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="px-3 pt-4 pb-2">
        <div className={cn("rounded-lg border px-3 py-2", meta.accent)}>
          <p className="text-[11px] font-semibold uppercase tracking-wider">{meta.title}</p>
          <p className="text-xs opacity-85">{meta.subtitle}</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-3 scrollbar-thin">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={cn(
                "flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-blue-50 text-blue-700"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              )}
            >
              <span className="flex items-center gap-2.5">
                <Icon className={cn("h-4 w-4", active ? "text-blue-700" : "text-slate-400")} />
                {item.label}
              </span>
              {item.badge && (
                <span className="rounded-full bg-indigo-100 px-2 py-0.5 text-[10px] font-semibold text-indigo-700">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-slate-200 p-3 space-y-2">
        <Link
          href="/"
          className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
        >
          <Globe className="h-4 w-4 text-slate-400" />
          Back to Public Website
        </Link>
        <div className="rounded-lg bg-slate-50 p-2.5 text-[11px] text-slate-500">
          <p className="font-semibold text-slate-700">Interactive Prototype</p>
          <p className="mt-0.5">Mock data active · Ready for Django REST API integration.</p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-slate-200 bg-white lg:fixed lg:inset-y-0 lg:flex lg:flex-col">
        {SidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-[1px]"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 w-64 max-w-[85vw] border-r border-slate-200 bg-white shadow-xl">
            {SidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col lg:pl-64">
        {/* Topbar */}
        <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-slate-200 bg-white/95 px-4 backdrop-blur sm:px-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileOpen(true)}
              className="rounded-md p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="relative hidden sm:block sm:w-64 md:w-80">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={quickQuery}
                onChange={(e) => setQuickQuery(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setTimeout(() => setSearchFocused(false), 160)}
                placeholder="Search pages, colleges, jobs, exams..."
                aria-label="Quick search"
                className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-3 text-xs text-slate-900 placeholder:text-slate-400 transition focus:border-blue-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100"
              />
              {searchFocused && quickQuery.trim().length > 0 && (
                <div className="absolute left-0 right-0 top-11 z-50 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg">
                  {quickResults.length === 0 ? (
                    <p className="px-3 py-3 text-xs text-slate-500">No matches for &ldquo;{quickQuery}&rdquo;</p>
                  ) : (
                    <ul className="divide-y divide-slate-100">
                      {quickResults.map((r) => (
                        <li key={`${r.tag}-${r.href}-${r.label}`}>
                          <button
                            type="button"
                            onMouseDown={(e) => {
                              e.preventDefault();
                              setQuickQuery("");
                              setSearchFocused(false);
                              router.push(r.href);
                            }}
                            className="flex w-full items-center justify-between gap-2 px-3 py-2.5 text-left transition hover:bg-blue-50/70"
                          >
                            <div className="min-w-0">
                              <p className="truncate text-xs font-semibold text-slate-900">{r.label}</p>
                              <p className="truncate text-[11px] text-slate-500">{r.sub}</p>
                            </div>
                            <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600">
                              {r.tag}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>
            <Badge variant="demo" className="hidden md:inline-flex">
              Prototype Mode
            </Badge>
          </div>

          <div className="flex items-center gap-2">
            {/* Switch Portal */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="gap-1.5">
                  Switch Portal
                  <ChevronDown className="h-3.5 w-3.5 opacity-60" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>Explore Ecosystem Portals</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/student" className="flex items-center gap-2">
                    <GraduationCap className="h-4 w-4 text-blue-600" />
                    Student Portal
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/college" className="flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-teal-600" />
                    College Management
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/recruiter" className="flex items-center gap-2">
                    <Briefcase className="h-4 w-4 text-sky-600" />
                    Company / Recruiter
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/admin" className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-slate-700" />
                    Super Administrator
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/" className="flex items-center gap-2">
                    <Globe className="h-4 w-4 text-slate-500" />
                    Public Discovery Site
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Notifications */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="relative" aria-label="Notifications">
                  <Bell className="h-4 w-4 text-slate-600" />
                  {unreadCount > 0 && (
                    <span className="absolute right-1.5 top-1.5 flex h-2 w-2 rounded-full bg-red-500" />
                  )}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-80">
                <DropdownMenuLabel className="flex items-center justify-between gap-2">
                  <span>Notifications</span>
                  <div className="flex items-center gap-2">
                    {unreadCount > 0 && (
                      <button
                        type="button"
                        onClick={markAllRead}
                        className="text-[10px] font-semibold text-blue-700 hover:underline"
                      >
                        Mark all read
                      </button>
                    )}
                    <Badge variant="info">{unreadCount} unread</Badge>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                {portalNotifications.length === 0 ? (
                  <p className="px-3 py-4 text-center text-xs text-slate-500">All caught up!</p>
                ) : (
                  portalNotifications.map((n) => (
                    <DropdownMenuItem
                      key={n.id}
                      onClick={() => markNotificationRead(n.id)}
                      className="flex flex-col items-start gap-0.5 py-2.5"
                    >
                      <div className="flex w-full items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-slate-900">{n.title}</span>
                        {!n.read && <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />}
                      </div>
                      <span className="text-xs text-slate-600">{n.message}</span>
                      <span className="text-[11px] text-slate-400">{n.time}</span>
                    </DropdownMenuItem>
                  ))
                )}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* User Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-2 rounded-full border border-slate-200 bg-white py-1 pl-1 pr-2.5 text-left transition-colors hover:bg-slate-50">
                  <Avatar className="h-7 w-7">
                    <AvatarFallback>{getInitials(meta.userName)}</AvatarFallback>
                  </Avatar>
                  <div className="hidden leading-tight sm:block">
                    <p className="text-xs font-semibold text-slate-900">{meta.userName}</p>
                    <p className="text-[10px] text-slate-500">{meta.userRoleLabel}</p>
                  </div>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>
                  <p className="text-xs font-semibold text-slate-900">{meta.userName}</p>
                  <p className="text-[11px] font-normal text-slate-500">{meta.userRoleLabel}</p>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={resetDemoData}>
                  <RotateCcw className="h-4 w-4 text-slate-500" />
                  Reset Demo Data
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href={meta.loginHref}>
                    <LogOut className="h-4 w-4 text-slate-500" />
                    Sign Out
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Page Body */}
        <main className="mx-auto w-full max-w-[1400px] flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {children}
        </main>

        <footer className="border-t border-slate-200 bg-white px-6 py-3 text-center text-xs text-slate-500 sm:flex sm:items-center sm:justify-between sm:text-left">
          <span>© 2026 Aajori Private Limited · Interactive Client Prototype</span>
          <span>Sample data only · Designed for future Django REST + PostgreSQL backend</span>
        </footer>
      </div>
      <AiAssistantWidget role={role} />
    </div>
  );
}
