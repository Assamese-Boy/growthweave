"use client";

import React from "react";
import Link from "next/link";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import {
  Users,
  Building2,
  Briefcase,
  ClipboardCheck,
  ShieldAlert,
  ShieldCheck,
  Layers,
  Settings,
  BarChart3,
  CheckCircle2,
  Activity,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { useDemoStore } from "@/services/demo-store";
import { REGISTRATION_TREND_DATA } from "@/mock-data/platform";

export default function AdminDashboardPage() {
  const { colleges, companies, jobs, assessments, categories, students } = useDemoStore();
  const pendingColleges = colleges.filter((c) => c.status === "pending").length;
  const pendingCompanies = companies.filter((c) => c.status === "pending").length;
  const verifiedColleges = colleges.filter((c) => c.verified).length;
  const verifiedCompanies = companies.filter((c) => c.verified).length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="GrowthWeave Administrator Console"
        description="Ecosystem-wide governance, verification queues, user access, analytics, and platform configuration."
        breadcrumbs={[{ label: "Super Admin", href: "/admin" }, { label: "Dashboard" }]}
        actions={
          <Button asChild>
            <Link href="/admin/verification">
              Review Queue ({pendingColleges + pendingCompanies})
            </Link>
          </Button>
        }
      />

      {/* Quick Governance Actions */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: "User Directory", sub: `${students.length} sample students`, href: "/admin/users", icon: Users },
          { label: "Verification Queue", sub: `${pendingColleges + pendingCompanies} pending review`, href: "/admin/verification", icon: ShieldCheck },
          { label: "Categories", sub: `${categories.length} taxonomy entries`, href: "/admin/categories", icon: Layers },
          { label: "Platform Settings", sub: "Branding & config", href: "/admin/settings", icon: Settings },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3.5 transition hover:border-blue-300 hover:bg-blue-50/40 hover:shadow-sm"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-700 transition group-hover:bg-slate-900 group-hover:text-white">
                <Icon className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-slate-900">{item.label}</p>
                <p className="truncate text-[11px] text-slate-500">{item.sub}</p>
              </div>
            </Link>
          );
        })}
      </div>

      {/* KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total Students" value="12,840" trend="+24%" sublabel="last 6 months" icon={Users} accent="blue" />
        <StatCard label="Registered Colleges" value={colleges.length} sublabel={`${verifiedColleges} verified · ${pendingColleges} pending`} icon={Building2} accent="teal" />
        <StatCard label="Registered Companies" value={companies.length} sublabel={`${verifiedCompanies} verified · ${pendingCompanies} pending`} icon={Briefcase} accent="indigo" />
        <StatCard label="Jobs & Assessments" value={`${jobs.length} / ${assessments.length}`} sublabel="active catalog" icon={ClipboardCheck} accent="amber" />
      </div>

      {/* Growth Chart + Verification Queue */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-start justify-between gap-2">
            <div>
              <CardTitle>Student Registration Growth</CardTitle>
              <CardDescription>Cumulative onboarding trajectory (sample platform metrics)</CardDescription>
            </div>
            <Button variant="outline" size="sm" asChild>
              <Link href="/admin/analytics">
                <BarChart3 className="h-3.5 w-3.5" /> Analytics
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={REGISTRATION_TREND_DATA}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#64748b" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: "#64748b" }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid #e2e8f0", fontSize: "12px" }} />
                  <Line type="monotone" dataKey="students" name="Students" stroke="#1d4ed8" strokeWidth={2.5} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShieldAlert className="h-5 w-5 text-amber-600" /> Verification Queue
            </CardTitle>
            <CardDescription>Pending partner approvals</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm">
              <span className="font-medium text-amber-950">Pending Colleges</span>
              <Badge variant="warning">{pendingColleges}</Badge>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm">
              <span className="font-medium text-amber-950">Pending Companies</span>
              <Badge variant="warning">{pendingCompanies}</Badge>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm">
              <span className="font-medium text-emerald-950">System Health</span>
              <Badge variant="success">Prototype OK</Badge>
            </div>
            <Button variant="outline" className="w-full" asChild>
              <Link href="/admin/verification">Open Verification Workspace</Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Row: Top Institutions & Governance Audit Log */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Top Partner Institutions</CardTitle>
              <CardDescription>Highest placement performance (sample metrics)</CardDescription>
            </div>
            <Link href="/admin/users" className="text-xs font-semibold text-blue-700 hover:underline">
              All Users →
            </Link>
          </CardHeader>
          <CardContent className="space-y-3">
            {colleges.slice(0, 4).map((col) => (
              <div key={col.id} className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 p-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[11px] font-bold text-white"
                    style={{ backgroundColor: col.accentColor }}
                  >
                    {col.shortName}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-900">{col.name}</p>
                    <p className="truncate text-xs text-slate-500">{col.city}, {col.state}</p>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-xs font-bold text-teal-700">{col.placementRate}% placed</p>
                  <Badge variant={col.verified ? "success" : "warning"} className="mt-0.5 text-[10px]">
                    {col.verified ? "Verified" : "Pending"}
                  </Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-4 w-4 text-blue-700" /> Recent Audit Events
              </CardTitle>
              <CardDescription>Governance activity log (sample)</CardDescription>
            </div>
            <Link href="/admin/access" className="text-xs font-semibold text-blue-700 hover:underline">
              RBAC →
            </Link>
          </CardHeader>
          <CardContent className="space-y-2.5 text-xs">
            {[
              { event: "Approved institutional verification for IIT Guwahati", actor: "Siddharth Deka", time: "1h ago" },
              { event: "Updated placement category taxonomy", actor: "Meghna Baruah", time: "4h ago" },
              { event: "Reviewed recruiter onboarding documents", actor: "Meghna Baruah", time: "1d ago" },
              { event: "Platform branding updated to GrowthWeave", actor: "Raktim Phukan", time: "Today" },
            ].map((log, i) => (
              <div key={i} className="flex items-start gap-2.5 rounded-lg border border-slate-100 bg-slate-50/70 p-3">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                <div className="min-w-0">
                  <p className="font-medium text-slate-800">{log.event}</p>
                  <p className="text-slate-500">{log.actor} · {log.time}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
