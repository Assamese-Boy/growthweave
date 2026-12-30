"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MapPin, TrendingUp, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { PageHeader } from "@/components/shared/page-header";
import { useDemoStore } from "@/services/demo-store";

export default function StudentJobsPage() {
  const { jobs, applications, currentStudent, applyToJob } = useDemoStore();
  const [search, setSearch] = useState("");
  const [notice, setNotice] = useState<string | null>(null);

  const filtered = jobs.filter(
    (j) =>
      j.status === "Active" &&
      `${j.title} ${j.companyName} ${j.location} ${j.skills.join(" ")}`
        .toLowerCase()
        .includes(search.trim().toLowerCase())
  );

  const handleApply = (jobId: string, title: string) => {
    const ok = applyToJob(jobId);
    if (ok) {
      setNotice(`Applied to "${title}" in demonstration mode.`);
      setTimeout(() => setNotice(null), 3500);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Job & Career Opportunities"
        description="Discover eligible openings and submit demonstration applications directly."
        breadcrumbs={[
          { label: "Student Portal", href: "/student" },
          { label: "Browse Jobs" },
        ]}
        actions={
          <Button variant="outline" asChild>
            <Link href="/student/applications">Track Applications</Link>
          </Button>
        }
      />

      {notice && (
        <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-medium text-emerald-800">
          <CheckCircle2 className="h-4 w-4" /> {notice}
        </div>
      )}

      <Input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Filter by role, company, location, or skill..."
        className="max-w-md bg-white"
      />

      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((job) => {
          const applied = applications.some(
            (a) => a.jobId === job.id && a.studentId === currentStudent.id
          );
          return (
            <Card key={job.id} className="flex flex-col p-5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <Link href={`/jobs/${job.id}`} className="text-base font-semibold text-slate-900 hover:text-blue-700">
                    {job.title}
                  </Link>
                  <p className="text-sm text-slate-600">{job.companyName}</p>
                </div>
                <Badge variant="teal">{job.type}</Badge>
              </div>
              <div className="mt-3 flex flex-wrap gap-3 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {job.location}</span>
                <span className="inline-flex items-center gap-1 font-medium text-slate-700"><TrendingUp className="h-3.5 w-3.5 text-emerald-600" /> ₹{job.salaryMinLPA}–{job.salaryMaxLPA} LPA</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {job.skills.slice(0, 4).map((s) => (
                  <Badge key={s} variant="secondary" className="text-[11px]">{s}</Badge>
                ))}
              </div>
              <div className="mt-auto flex gap-2 pt-4">
                <Button variant="outline" size="sm" className="flex-1" asChild>
                  <Link href={`/jobs/${job.id}`}>Details</Link>
                </Button>
                <Button
                  size="sm"
                  className="flex-1"
                  disabled={applied}
                  onClick={() => handleApply(job.id, job.title)}
                >
                  {applied ? "Applied" : "Apply Now"}
                </Button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
