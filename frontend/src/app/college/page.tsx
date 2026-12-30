"use client";

import React from "react";
import Link from "next/link";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import {
  Users,
  UserCheck,
  ClipboardList,
  Award,
  CheckCircle2,
  Sparkles,
  Building2,
  Calendar,
  BookOpen,
  TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { useDemoStore } from "@/services/demo-store";
import { PLACEMENT_BY_DEPT_DATA } from "@/mock-data/platform";
import { MOCK_PLACEMENTS } from "@/mock-data/students";

export default function CollegeDashboardPage() {
  const { students, assessments, questions, companies } = useDemoStore();
  const activeStudents = students.filter((s) => s.status !== "Inactive").length;
  const approvedQuestions = questions.filter((q) => q.status === "Approved").length;
  const pendingQuestions = questions.length - approvedQuestions;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Gauhati University — College Overview"
        description="Central workspace for student records, question bank governance, assessments, and placement outcomes."
        breadcrumbs={[{ label: "College Portal", href: "/college" }, { label: "Overview" }]}
        actions={
          <>
            <Button variant="outline" asChild>
              <Link href="/college/ai-assessment">
                <Sparkles className="h-4 w-4 text-teal-600" /> AI Question Lab
              </Link>
            </Button>
            <Button asChild>
              <Link href="/college/assessments">Schedule Assessment</Link>
            </Button>
          </>
        }
      />

      {/* Quick Actions Strip */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: "Institution Profile", sub: "Departments & facilities", href: "/college/institution", icon: Building2 },
          { label: "Student Directory", sub: `${students.length} verified records`, href: "/college/students", icon: Users },
          { label: "Question Bank", sub: `${approvedQuestions} approved · ${pendingQuestions} draft`, href: "/college/question-bank", icon: BookOpen },
          { label: "Placement Cell", sub: `${MOCK_PLACEMENTS.length} active offers`, href: "/college/placements", icon: TrendingUp },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3.5 transition hover:border-teal-300 hover:bg-teal-50/40 hover:shadow-sm"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-700 transition group-hover:bg-teal-600 group-hover:text-white">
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

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Registered Students" value="6,850" trend="+12%" sublabel="academic year" icon={Users} accent="blue" />
        <StatCard label="Active Portal Users" value={`${activeStudents}`} sublabel="verified sample records" icon={UserCheck} accent="teal" />
        <StatCard label="Assessments Conducted" value={assessments.length} sublabel={`${questions.length} questions in bank`} icon={ClipboardList} accent="indigo" />
        <StatCard label="Placement Rate" value="78%" trend="+4.2%" sublabel="vs last season" icon={Award} accent="amber" />
      </div>

      {/* Main Chart + Activity */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-start justify-between gap-2">
            <div>
              <CardTitle>Department-Wise Placement Statistics</CardTitle>
              <CardDescription>Placed students compared to eligible graduating cohort (sample data)</CardDescription>
            </div>
            <Button variant="outline" size="sm" asChild>
              <Link href="/college/placements">Full Report</Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={PLACEMENT_BY_DEPT_DATA} barGap={6}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                  <XAxis dataKey="dept" tick={{ fontSize: 12, fill: "#64748b" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: "#64748b" }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid #e2e8f0", fontSize: "12px" }} />
                  <Bar dataKey="total" name="Total Cohort" fill="#cbd5e1" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="placed" name="Placed" fill="#0f766e" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest campus updates</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-xs">
            {[
              { text: "112 students attempted PRT-2026-CS01", time: "2 hours ago" },
              { text: "Kamarupa FinServe requested Jan 2027 drive slot", time: "1 day ago" },
              { text: `${pendingQuestions} AI-drafted questions awaiting review`, time: "2 days ago" },
              { text: "NAAC A+ accreditation profile verified", time: "5 days ago" },
              { text: "5 new student resumes uploaded for placement", time: "6 days ago" },
            ].map((a, idx) => (
              <div key={idx} className="flex items-start gap-2.5 rounded-lg border border-slate-100 bg-slate-50/70 p-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                <div>
                  <p className="font-medium text-slate-800">{a.text}</p>
                  <p className="text-slate-400">{a.time}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Bottom Row: Scheduled Assessments & Recruiting Partners */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Scheduled Assessments</CardTitle>
              <CardDescription>Participation snapshot across active exams</CardDescription>
            </div>
            <Link href="/college/assessments" className="text-xs font-semibold text-teal-700 hover:underline">
              Manage →
            </Link>
          </CardHeader>
          <CardContent className="space-y-3">
            {assessments.map((asm) => {
              const pct = asm.enrolledCount > 0 ? Math.round((asm.attemptedCount / asm.enrolledCount) * 100) : 0;
              return (
                <div key={asm.id} className="rounded-lg border border-slate-200 p-3.5 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-900">{asm.title}</p>
                      <p className="flex items-center gap-1 text-xs text-slate-500">
                        <Calendar className="h-3 w-3" /> {asm.scheduledDate} · {asm.durationMinutes} min
                      </p>
                    </div>
                    <Badge variant={asm.status === "Live" ? "success" : asm.status === "Upcoming" ? "warning" : "secondary"}>
                      {asm.status}
                    </Badge>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] text-slate-600">
                      <span>Attempted: {asm.attemptedCount} / {asm.enrolledCount}</span>
                      <span className="font-semibold text-teal-700">{pct}%</span>
                    </div>
                    <Progress value={pct} indicatorClassName="bg-teal-600" />
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Offers &amp; Hiring Partners</CardTitle>
              <CardDescription>{companies.filter((c) => c.verified).length} verified employers connected</CardDescription>
            </div>
            <Link href="/college/placements" className="text-xs font-semibold text-teal-700 hover:underline">
              All Offers →
            </Link>
          </CardHeader>
          <CardContent className="space-y-3">
            {MOCK_PLACEMENTS.slice(0, 4).map((pl) => (
              <div key={pl.id} className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 p-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-slate-900">{pl.studentName}</p>
                  <p className="truncate text-xs text-slate-500">{pl.role} · {pl.companyName}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-xs font-bold text-teal-700">₹{pl.packageLPA} LPA</p>
                  <Badge variant={pl.status === "Accepted" ? "success" : "info"} className="mt-0.5 text-[10px]">
                    {pl.status}
                  </Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
