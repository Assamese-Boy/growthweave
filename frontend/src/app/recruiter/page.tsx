"use client";

import React from "react";
import Link from "next/link";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import {
  Briefcase,
  Users,
  UserCheck,
  Calendar,
  Sparkles,
  Building2,
  Clock,
  CheckCircle2,
  FileCheck2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { useDemoStore } from "@/services/demo-store";
import { MONTHLY_JOBS_DATA } from "@/mock-data/platform";

export default function RecruiterDashboardPage() {
  const { jobs, applications } = useDemoStore();
  const activeJobs = jobs.filter((j) => j.status === "Active");
  const shortlisted = applications.filter((a) => a.status === "Shortlisted").length;
  const interviews = applications.filter((a) => a.status === "Interview Scheduled");
  const offered = applications.filter((a) => a.status === "Offered").length;
  const underReview = applications.filter((a) => a.status === "Under Review").length;
  const applied = applications.filter((a) => a.status === "Applied").length;

  const pipeline = [
    { label: "New Applications", count: applied, color: "bg-slate-400" },
    { label: "Under Review", count: underReview, color: "bg-blue-500" },
    { label: "Shortlisted", count: shortlisted, color: "bg-teal-500" },
    { label: "Interview Scheduled", count: interviews.length, color: "bg-amber-500" },
    { label: "Offers Extended", count: offered, color: "bg-emerald-600" },
  ];

  const maxCount = Math.max(...pipeline.map((p) => p.count), 1);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Brahmaputra Digital Systems — Recruiter Overview"
        description="Manage job postings, review applicants, shortlist talent, and explore simulated candidate matching."
        breadcrumbs={[{ label: "Recruiter Portal", href: "/recruiter" }, { label: "Overview" }]}
        actions={
          <>
            <Button variant="outline" asChild>
              <Link href="/recruiter/ai-matching">
                <Sparkles className="h-4 w-4 text-blue-600" /> AI Match Preview
              </Link>
            </Button>
            <Button asChild>
              <Link href="/recruiter/jobs">Post New Job</Link>
            </Button>
          </>
        }
      />

      {/* Quick Actions Strip */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: "Company Profile", sub: "Brand, logo & contacts", href: "/recruiter/company", icon: Building2 },
          { label: "Job Postings", sub: `${activeJobs.length} active roles`, href: "/recruiter/jobs", icon: Briefcase },
          { label: "Applicant Queue", sub: `${applications.length} total candidates`, href: "/recruiter/applicants", icon: Users },
          { label: "AI Match Preview", sub: "Simulated fit scoring", href: "/recruiter/ai-matching", icon: Sparkles },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3.5 transition hover:border-blue-300 hover:bg-blue-50/40 hover:shadow-sm"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-sky-700 transition group-hover:bg-blue-700 group-hover:text-white">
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
        <StatCard label="Active Job Postings" value={activeJobs.length} sublabel="across campuses" icon={Briefcase} accent="blue" />
        <StatCard label="Total Applicants" value={applications.length} trend="+18%" sublabel="this month" icon={Users} accent="teal" />
        <StatCard label="Shortlisted" value={shortlisted} sublabel={`${offered} offered`} icon={UserCheck} accent="indigo" />
        <StatCard label="Interviews Scheduled" value={interviews.length} sublabel="upcoming week" icon={Calendar} accent="amber" />
      </div>

      {/* Chart + Pipeline */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-start justify-between gap-2">
            <div>
              <CardTitle>Application Funnel Trend</CardTitle>
              <CardDescription>Monthly applications received across active campus drives (sample data)</CardDescription>
            </div>
            <Button variant="outline" size="sm" asChild>
              <Link href="/recruiter/applicants">Open Tracker</Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={MONTHLY_JOBS_DATA}>
                  <defs>
                    <linearGradient id="appsGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#1d4ed8" stopOpacity={0.22} />
                      <stop offset="95%" stopColor="#1d4ed8" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#64748b" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: "#64748b" }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid #e2e8f0", fontSize: "12px" }} />
                  <Area type="monotone" dataKey="applications" name="Applications" stroke="#1d4ed8" strokeWidth={2} fill="url(#appsGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Candidate Pipeline</CardTitle>
            <CardDescription>Current stage distribution</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {pipeline.map((p) => (
              <div key={p.label} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-700">{p.label}</span>
                  <span className="font-bold text-slate-900">{p.count}</span>
                </div>
                <Progress
                  value={Math.round((p.count / maxCount) * 100)}
                  indicatorClassName={p.color}
                />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Bottom Row: Top Openings & Upcoming Interviews */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Top Active Openings</CardTitle>
              <CardDescription>Roles receiving the most student interest</CardDescription>
            </div>
            <Link href="/recruiter/jobs" className="text-xs font-semibold text-blue-700 hover:underline">
              Manage Jobs →
            </Link>
          </CardHeader>
          <CardContent className="space-y-3">
            {activeJobs.slice(0, 4).map((job) => (
              <div key={job.id} className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 p-3.5">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-slate-900">{job.title}</p>
                  <p className="text-xs text-slate-500">{job.location} · {job.openings} openings · ₹{job.salaryMinLPA}–{job.salaryMaxLPA} LPA</p>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-1">
                  <Badge variant="info">{job.applicantsCount} applicants</Badge>
                  <Link href="/recruiter/applicants" className="text-[11px] font-medium text-blue-700 hover:underline">
                    Review →
                  </Link>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Upcoming Interviews &amp; Actions</CardTitle>
              <CardDescription>Candidates scheduled for screening</CardDescription>
            </div>
            <Link href="/recruiter/applicants" className="text-xs font-semibold text-blue-700 hover:underline">
              View All →
            </Link>
          </CardHeader>
          <CardContent className="space-y-3">
            {applications
              .filter((a) => a.interviewDate || a.status === "Shortlisted")
              .slice(0, 4)
              .map((a) => (
                <div key={a.id} className="flex items-start justify-between gap-3 rounded-lg border border-slate-200 p-3.5">
                  <div className="flex items-start gap-2.5 min-w-0">
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-700">
                      {a.status === "Interview Scheduled" ? <Clock className="h-4 w-4" /> : <FileCheck2 className="h-4 w-4" />}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-900">{a.studentName}</p>
                      <p className="truncate text-xs text-slate-500">{a.jobTitle} · {a.collegeName}</p>
                      {a.interviewDate && (
                        <p className="mt-0.5 flex items-center gap-1 text-[11px] font-medium text-teal-700">
                          <CheckCircle2 className="h-3 w-3" /> Interview: {a.interviewDate}
                        </p>
                      )}
                    </div>
                  </div>
                  <Badge variant={a.status === "Interview Scheduled" ? "warning" : "teal"} className="shrink-0">
                    {a.status === "Interview Scheduled" ? "Scheduled" : "Shortlisted"}
                  </Badge>
                </div>
              ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
