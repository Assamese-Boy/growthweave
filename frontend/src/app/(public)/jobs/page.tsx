"use client";

import React, { useEffect, useMemo, useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, MapPin, TrendingUp, Calendar, Building2, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PageHeader } from "@/components/shared/page-header";
import { EmptyState } from "@/components/shared/empty-state";
import { useDemoStore } from "@/services/demo-store";
import { formatDate } from "@/lib/utils";

function JobsListContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlQuery = searchParams.get("q") ?? "";
  const { jobs } = useDemoStore();

  const [query, setQuery] = useState(urlQuery);
  const [jobType, setJobType] = useState("all");
  const [workMode, setWorkMode] = useState("all");
  const [industry, setIndustry] = useState("all");

  useEffect(() => {
    setQuery(urlQuery);
  }, [urlQuery]);

  const industries = useMemo(
    () => Array.from(new Set(jobs.map((j) => j.industry))).sort(),
    [jobs]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return jobs.filter((job) => {
      if (job.status !== "Active") return false;
      if (jobType !== "all" && job.type !== jobType) return false;
      if (workMode !== "all" && job.workMode !== workMode) return false;
      if (industry !== "all" && job.industry !== industry) return false;
      if (q) {
        const hay = `${job.title} ${job.companyName} ${job.location} ${job.skills.join(" ")}`.toLowerCase();
        return hay.includes(q);
      }
      return true;
    });
  }, [jobs, query, jobType, workMode, industry]);

  const reset = () => {
    setQuery("");
    setJobType("all");
    setWorkMode("all");
    setIndustry("all");
    router.replace("/jobs");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader
        title="Public Job & Career Discovery"
        description="Explore active campus opportunities, internships, and graduate trainee roles from verified employers."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Jobs & Careers" }]}
      />

      <Card className="mb-6 p-4">
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-5">
          <div className="relative lg:col-span-2">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search role, company, location, or skill..."
              className="pl-9"
            />
          </div>
          <Select value={jobType} onValueChange={setJobType}>
            <SelectTrigger><SelectValue placeholder="Role Type" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="Full-time">Full-time</SelectItem>
              <SelectItem value="Graduate Trainee">Graduate Trainee</SelectItem>
              <SelectItem value="Internship">Internship</SelectItem>
            </SelectContent>
          </Select>
          <Select value={workMode} onValueChange={setWorkMode}>
            <SelectTrigger><SelectValue placeholder="Work Mode" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Work Modes</SelectItem>
              <SelectItem value="On-site">On-site</SelectItem>
              <SelectItem value="Hybrid">Hybrid</SelectItem>
              <SelectItem value="Remote">Remote</SelectItem>
            </SelectContent>
          </Select>
          <Select value={industry} onValueChange={setIndustry}>
            <SelectTrigger><SelectValue placeholder="Industry" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Industries</SelectItem>
              {industries.map((ind) => (
                <SelectItem key={ind} value={ind}>{ind}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-600">
          <span>
            Showing <strong className="text-slate-900">{filtered.length}</strong> active openings
          </span>
          <Button variant="ghost" size="sm" onClick={reset} className="h-8 text-xs">
            <RotateCcw className="h-3.5 w-3.5" /> Reset Filters
          </Button>
        </div>
      </Card>

      {filtered.length === 0 ? (
        <EmptyState
          title="No jobs match your criteria"
          description="Adjust your search query or filter selections to discover more career opportunities."
          action={<Button onClick={reset}>Reset Filters</Button>}
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((job) => (
            <Card key={job.id} className="flex flex-col p-5 transition-shadow hover:shadow-md">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <Link
                    href={`/jobs/${job.id}`}
                    className="text-base font-semibold text-slate-900 hover:text-blue-700"
                  >
                    {job.title}
                  </Link>
                  <p className="mt-0.5 flex items-center gap-1.5 text-sm font-medium text-slate-600">
                    <Building2 className="h-3.5 w-3.5 text-slate-400" />
                    {job.companyName}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <Badge variant="teal">{job.type}</Badge>
                  <Badge variant="outline" className="text-[11px]">{job.workMode}</Badge>
                </div>
              </div>

              <p className="mt-3 line-clamp-2 text-sm text-slate-600">{job.description}</p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {job.skills.slice(0, 5).map((s) => (
                  <Badge key={s} variant="secondary" className="text-[11px]">{s}</Badge>
                ))}
              </div>

              <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 text-xs text-slate-500">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" /> {job.location}
                  </span>
                  <span className="inline-flex items-center gap-1 font-medium text-slate-700">
                    <TrendingUp className="h-3.5 w-3.5 text-emerald-600" /> ₹{job.salaryMinLPA}–{job.salaryMaxLPA} LPA
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" /> Apply by {formatDate(job.deadline)}
                  </span>
                </div>
                <Button size="sm" asChild>
                  <Link href={`/jobs/${job.id}`}>View Details</Link>
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

export default function JobsPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-12 text-sm text-slate-500">Loading jobs...</div>}>
      <JobsListContent />
    </Suspense>
  );
}
