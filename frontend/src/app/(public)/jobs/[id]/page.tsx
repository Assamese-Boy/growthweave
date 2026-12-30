"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  MapPin,
  Building2,
  Calendar,
  TrendingUp,
  Users,
  CheckCircle2,
  ArrowLeft,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/shared/page-header";
import { useDemoStore } from "@/services/demo-store";
import { formatDate } from "@/lib/utils";

export default function JobDetailPage() {
  const params = useParams<{ id: string }>();
  const { jobs, companies, applications, currentStudent, applyToJob } = useDemoStore();
  const [message, setMessage] = useState<string | null>(null);

  const job = jobs.find((j) => j.id === params.id);
  const company = job ? companies.find((c) => c.id === job.companyId) : undefined;
  const alreadyApplied = job
    ? applications.some((a) => a.jobId === job.id && a.studentId === currentStudent.id)
    : false;

  if (!job) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Job not found</h1>
        <Button className="mt-6" asChild>
          <Link href="/jobs"><ArrowLeft className="h-4 w-4" /> Back to Jobs</Link>
        </Button>
      </div>
    );
  }

  const handleApply = () => {
    const ok = applyToJob(job.id);
    if (ok) {
      setMessage("Application submitted in prototype mode! Track it inside the Student Portal.");
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader
        title={job.title}
        description={`${job.companyName} · ${job.location} (${job.workMode})`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Jobs", href: "/jobs" },
          { label: job.title },
        ]}
        actions={
          alreadyApplied ? (
            <Button variant="outline" disabled className="gap-1.5 text-emerald-700">
              <CheckCircle2 className="h-4 w-4" /> Applied (Demo)
            </Button>
          ) : (
            <Button onClick={handleApply}>Apply Now (Demo)</Button>
          )
        }
      />

      {message && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
          <span className="flex items-center gap-2 font-medium">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            {message}
          </span>
          <Button size="sm" variant="outline" asChild>
            <Link href="/student/applications">View Applications</Link>
          </Button>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex flex-wrap gap-2">
                <Badge variant="teal">{job.type}</Badge>
                <Badge variant="info">{job.workMode}</Badge>
                <Badge variant="secondary">{job.industry}</Badge>
                <Badge variant="outline">{job.experience}</Badge>
              </div>
              <CardTitle className="pt-2">Role Overview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5 text-sm text-slate-600">
              <p className="leading-relaxed">{job.description}</p>

              <div>
                <h4 className="mb-2 text-sm font-semibold text-slate-900">Key Responsibilities</h4>
                <ul className="list-disc space-y-1.5 pl-5">
                  {job.responsibilities.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="mb-2 text-sm font-semibold text-slate-900">Eligibility &amp; Application Requirements</h4>
                <ul className="list-disc space-y-1.5 pl-5">
                  {job.eligibility.map((e) => (
                    <li key={e}>{e}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="mb-2 text-sm font-semibold text-slate-900">Required Skills</h4>
                <div className="flex flex-wrap gap-2">
                  {job.skills.map((s) => (
                    <Badge key={s} variant="info">{s}</Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-5">
          <Card>
            <CardHeader>
              <CardTitle>Compensation &amp; Timeline</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <span className="flex items-center gap-2 text-slate-500">
                  <TrendingUp className="h-4 w-4 text-emerald-600" /> Salary Range
                </span>
                <span className="font-semibold text-slate-900">
                  ₹{job.salaryMinLPA}–{job.salaryMaxLPA} LPA
                </span>
              </div>
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <span className="flex items-center gap-2 text-slate-500">
                  <MapPin className="h-4 w-4" /> Location
                </span>
                <span className="font-medium text-slate-900">{job.location}</span>
              </div>
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <span className="flex items-center gap-2 text-slate-500">
                  <Users className="h-4 w-4" /> Openings
                </span>
                <span className="font-medium text-slate-900">{job.openings} positions</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-slate-500">
                  <Calendar className="h-4 w-4" /> Deadline
                </span>
                <span className="font-medium text-slate-900">{formatDate(job.deadline)}</span>
              </div>
            </CardContent>
          </Card>

          {company && (
            <Card>
              <CardHeader>
                <CardTitle>About the Employer</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-slate-600">
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-lg text-white"
                    style={{ backgroundColor: company.accentColor }}
                  >
                    <Building2 className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">{company.name}</p>
                    <p className="text-xs text-slate-500">{company.industry}</p>
                  </div>
                </div>
                <p className="text-xs leading-relaxed">{company.description}</p>
                <div className="grid grid-cols-2 gap-2 border-t border-slate-100 pt-3 text-xs">
                  <div>
                    <p className="text-slate-500">HQ</p>
                    <p className="font-medium text-slate-900">{company.headquarters}</p>
                  </div>
                  <div>
                    <p className="text-slate-500">Size</p>
                    <p className="font-medium text-slate-900">{company.size}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
