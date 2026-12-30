"use client";

import React from "react";
import Link from "next/link";
import { Sparkles, TrendingUp, BookOpen, Briefcase, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { PageHeader } from "@/components/shared/page-header";
import { DemoAiBanner } from "@/components/shared/demo-ai-banner";

const RECOMMENDED_PATHS = [
  {
    role: "Full-Stack Web Engineer",
    fitDemo: 92,
    reason: "Strong overlap with your React, TypeScript, Next.js, and SQL coursework.",
    skillsToBuild: ["REST API Security", "Docker Fundamentals", "Unit Testing"],
  },
  {
    role: "Data & Business Analyst",
    fitDemo: 84,
    reason: "Your Python and SQL assessment scores exceed the campus benchmark.",
    skillsToBuild: ["Power BI / Tableau", "Statistical Modeling", "Storytelling with Data"],
  },
  {
    role: "Cloud & DevOps Engineer",
    fitDemo: 76,
    reason: "Good Git and scripting fundamentals; cloud deployment exposure recommended.",
    skillsToBuild: ["Linux Administration", "Docker Compose", "CI/CD Pipelines"],
  },
];

export default function StudentAiGuidancePage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="AI Career Guidance"
        description="Illustrative career recommendations, performance insights, and learning roadmaps."
        breadcrumbs={[
          { label: "Student Portal", href: "/student" },
          { label: "AI Career Guidance" },
        ]}
      />

      <DemoAiBanner />

      <div className="grid gap-5 lg:grid-cols-3">
        {RECOMMENDED_PATHS.map((path) => (
          <Card key={path.role} className="flex flex-col">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <Badge variant="demo">Sample Output</Badge>
                <span className="text-sm font-bold text-indigo-700">{path.fitDemo}% Fit (Demo)</span>
              </div>
              <CardTitle className="pt-2">{path.role}</CardTitle>
              <CardDescription>{path.reason}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs text-slate-500">
                  <span>Simulated Readiness</span>
                  <span>{path.fitDemo}%</span>
                </div>
                <Progress value={path.fitDemo} indicatorClassName="bg-indigo-600" />
              </div>

              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Suggested Learning Areas
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {path.skillsToBuild.map((sk) => (
                    <Badge key={sk} variant="secondary">{sk}</Badge>
                  ))}
                </div>
              </div>

              <Button variant="outline" size="sm" asChild>
                <Link href="/student/jobs">
                  View Related Jobs <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <TrendingUp className="h-4 w-4 text-teal-600" /> Student Performance Insights (Sample)
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-slate-600">
            <p className="rounded-lg bg-slate-50 p-3">
              Your <strong>SQL &amp; Web Engineering</strong> scores average <strong>90%</strong>,
              placing you in the top cohort of B.Tech CSE candidates.
            </p>
            <p className="rounded-lg bg-slate-50 p-3">
              Focusing 3–4 hours on <strong>Cloud &amp; Linux fundamentals</strong> could boost
              readiness for upcoming DevOps internship screenings.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <BookOpen className="h-4 w-4 text-blue-600" /> Recommended Next Steps (Sample)
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2.5 text-sm">
            {[
              { icon: Sparkles, label: "Complete Campus Placement Readiness Test (PRT-2026-CS01)", href: "/student/assessments/asm-1" },
              { icon: Briefcase, label: "Review Junior Full-Stack Engineer match details", href: "/jobs/job-swe-1" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className="flex items-center justify-between rounded-lg border border-slate-200 p-3 transition-colors hover:border-blue-300 hover:bg-blue-50/40"
                >
                  <span className="flex items-center gap-2 text-xs font-medium text-slate-800">
                    <Icon className="h-4 w-4 text-blue-600" />
                    {item.label}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
                </Link>
              );
            })}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
