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
  Award,
  Briefcase,
  Building2,
  ClipboardCheck,
  ArrowRight,
  MapPin,
  Sparkles,
  CheckCircle2,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { StatCard } from "@/components/shared/stat-card";
import { useDemoStore } from "@/services/demo-store";
import { ASSESSMENT_PERFORMANCE_DATA } from "@/mock-data/platform";

export default function StudentDashboardPage() {
  const { currentStudent, colleges, jobs, assessments, applications, savedCollegeIds } =
    useDemoStore();

  const myApps = applications.filter((a) => a.studentId === currentStudent.id);
  const upcomingAssessments = assessments.filter((a) => a.status !== "Completed");

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <Card className="border-blue-200 bg-white p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1">
            <Badge variant="info">Student Portal · {currentStudent.semester}</Badge>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Welcome back, {currentStudent.name.split(" ")[0]}
            </h1>
            <p className="text-sm text-slate-600">
              {currentStudent.course} · {currentStudent.collegeName} · Roll No.{" "}
              {currentStudent.rollNumber}
            </p>
          </div>
          <div className="w-full max-w-xs space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-slate-700">Profile Completion</span>
              <span className="text-blue-700">{currentStudent.profileCompletion}%</span>
            </div>
            <Progress value={currentStudent.profileCompletion} />
            <div className="flex items-center justify-between pt-1">
              <span className="text-[11px] text-slate-500">Add a certification to reach 100%</span>
              <Link href="/student/profile" className="text-[11px] font-semibold text-blue-700 hover:underline">
                Update
              </Link>
            </div>
          </div>
        </div>
      </Card>

      {/* KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Saved Colleges"
          value={savedCollegeIds.length}
          sublabel="Shortlisted institutions"
          icon={Building2}
          accent="blue"
        />
        <StatCard
          label="Assessments Taken"
          value={currentStudent.assessmentsTaken}
          trend="+2 this month"
          icon={ClipboardCheck}
          accent="teal"
        />
        <StatCard
          label="Average Score"
          value={`${currentStudent.averageScore}%`}
          trend="Top 15%"
          icon={Award}
          accent="indigo"
        />
        <StatCard
          label="Active Applications"
          value={myApps.length}
          sublabel={`${myApps.filter((a) => a.status === "Shortlisted").length} shortlisted`}
          icon={Briefcase}
          accent="amber"
        />
      </div>

      {/* Main Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Performance Summary Chart */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-start justify-between">
            <div>
              <CardTitle>Assessment Performance Summary</CardTitle>
              <CardDescription>Your score vs. campus average across core topics</CardDescription>
            </div>
            <Button variant="outline" size="sm" asChild>
              <Link href="/student/assessments">Take Demo Test</Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={ASSESSMENT_PERFORMANCE_DATA} barGap={6}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                  <XAxis dataKey="topic" tick={{ fontSize: 12, fill: "#64748b" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: "#64748b" }} axisLine={false} tickLine={false} domain={[0, 100]} />
                  <Tooltip
                    contentStyle={{
                      borderRadius: "8px",
                      border: "1px solid #e2e8f0",
                      fontSize: "12px",
                    }}
                  />
                  <Bar dataKey="score" name="Your Score %" fill="#1d4ed8" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="avg" name="Campus Avg %" fill="#94a3b8" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Assessments */}
        <Card>
          <CardHeader>
            <CardTitle>Upcoming Assessments</CardTitle>
            <CardDescription>Scheduled placement &amp; skill tests</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {upcomingAssessments.map((asm) => (
              <div key={asm.id} className="rounded-lg border border-slate-200 p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant={asm.status === "Live" ? "success" : "warning"}>{asm.status}</Badge>
                  <span className="text-[11px] text-slate-500">{asm.durationMinutes} min</span>
                </div>
                <p className="mt-2 text-sm font-semibold text-slate-900">{asm.title}</p>
                <p className="mt-0.5 text-xs text-slate-500">
                  {asm.questionCount} questions · {asm.totalMarks} marks
                </p>
                <Button size="sm" variant={asm.status === "Live" ? "default" : "outline"} className="mt-3 w-full" asChild>
                  <Link href={`/student/assessments/${asm.id}`}>
                    {asm.status === "Live" ? "Start Demo Exam" : "View Instructions"}
                  </Link>
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Bottom Row: Applications, Recommended Jobs & Colleges */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Applications</CardTitle>
              <CardDescription>Track your submitted job applications</CardDescription>
            </div>
            <Link href="/student/applications" className="text-xs font-semibold text-blue-700 hover:underline">
              View All
            </Link>
          </CardHeader>
          <CardContent className="space-y-3">
            {myApps.slice(0, 4).map((app) => (
              <div
                key={app.id}
                className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 p-3"
              >
                <div>
                  <p className="text-sm font-semibold text-slate-900">{app.jobTitle}</p>
                  <p className="text-xs text-slate-500">{app.companyName} · Applied {app.appliedDate}</p>
                </div>
                <Badge
                  variant={
                    app.status === "Shortlisted" || app.status === "Offered"
                      ? "success"
                      : app.status === "Interview Scheduled"
                        ? "teal"
                        : "info"
                  }
                >
                  {app.status}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recommended Jobs</CardTitle>
              <CardDescription>Matched to your B.Tech CSE &amp; React/Python skills</CardDescription>
            </div>
            <Link href="/student/ai-guidance" className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-700 hover:underline">
              <Sparkles className="h-3.5 w-3.5" /> AI Preview
            </Link>
          </CardHeader>
          <CardContent className="space-y-3">
            {jobs.slice(0, 3).map((job) => (
              <Link
                key={job.id}
                href={`/jobs/${job.id}`}
                className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 p-3 transition-colors hover:border-blue-300 hover:bg-blue-50/30"
              >
                <div>
                  <p className="text-sm font-semibold text-slate-900">{job.title}</p>
                  <p className="flex items-center gap-1.5 text-xs text-slate-500">
                    <span>{job.companyName}</span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-0.5"><MapPin className="h-3 w-3" /> {job.location}</span>
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-semibold text-slate-900">₹{job.salaryMinLPA}–{job.salaryMaxLPA}L</p>
                  <span className="text-[11px] font-medium text-blue-700">Apply →</span>
                </div>
              </Link>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Recommended Colleges & Recent Activity */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recommended Colleges</CardTitle>
              <CardDescription>Top institutions for higher studies &amp; specialization</CardDescription>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/student/colleges">Explore <ArrowRight className="h-3.5 w-3.5" /></Link>
            </Button>
          </CardHeader>
          <CardContent className="grid gap-3 sm:grid-cols-2">
            {colleges.slice(0, 4).map((col) => (
              <Link
                key={col.id}
                href={`/colleges/${col.id}`}
                className="flex items-center gap-3 rounded-lg border border-slate-200 p-3 transition-colors hover:border-blue-300"
              >
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-xs font-bold text-white"
                  style={{ backgroundColor: col.accentColor }}
                >
                  {col.shortName}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-slate-900">{col.name}</p>
                  <p className="text-xs text-slate-500">{col.city}, {col.state} · {col.placementRate}% placed</p>
                </div>
              </Link>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-xs">
            {[
              { icon: CheckCircle2, color: "text-emerald-600", text: "Shortlisted by Brahmaputra Digital Systems", time: "2h ago" },
              { icon: ClipboardCheck, color: "text-blue-600", text: "Scored 84% in Aptitude Diagnostic", time: "2d ago" },
              { icon: Clock, color: "text-amber-600", text: "Saved IIT Guwahati to college list", time: "4d ago" },
            ].map((act, i) => {
              const Icon = act.icon;
              return (
                <div key={i} className="flex items-start gap-2.5">
                  <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${act.color}`} />
                  <div>
                    <p className="font-medium text-slate-800">{act.text}</p>
                    <p className="text-slate-400">{act.time}</p>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
