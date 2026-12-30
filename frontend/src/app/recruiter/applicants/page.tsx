"use client";

import React, { useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PageHeader } from "@/components/shared/page-header";
import { useDemoStore } from "@/services/demo-store";
import { ApplicationStatus } from "@/types";

export default function RecruiterApplicantsPage() {
  const { applications, updateApplicationStatus } = useDemoStore();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filtered = applications.filter((a) => {
    if (statusFilter !== "all" && a.status !== statusFilter) return false;
    return `${a.studentName} ${a.collegeName} ${a.jobTitle}`
      .toLowerCase()
      .includes(search.toLowerCase());
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Applicant Management"
        description="Review candidates, update shortlisting stages, and manage interview statuses."
        breadcrumbs={[
          { label: "Recruiter Portal", href: "/recruiter" },
          { label: "Applicants" },
        ]}
      />

      <Card className="p-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search candidate, college, or role..."
            className="pl-9"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-52"><SelectValue placeholder="Filter status" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Stages</SelectItem>
            <SelectItem value="Applied">Applied</SelectItem>
            <SelectItem value="Under Review">Under Review</SelectItem>
            <SelectItem value="Shortlisted">Shortlisted</SelectItem>
            <SelectItem value="Interview Scheduled">Interview Scheduled</SelectItem>
            <SelectItem value="Offered">Offered</SelectItem>
            <SelectItem value="Rejected">Rejected</SelectItem>
          </SelectContent>
        </Select>
      </Card>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3">Candidate</th>
                <th className="px-4 py-3">Applied Role</th>
                <th className="px-4 py-3">CGPA</th>
                <th className="px-4 py-3">Demo Match</th>
                <th className="px-4 py-3">Current Stage</th>
                <th className="px-4 py-3 text-right">Update Decision</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((app) => (
                <tr key={app.id} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3">
                    <p className="font-semibold text-slate-900">{app.studentName}</p>
                    <p className="text-xs text-slate-500">{app.course} · {app.collegeName}</p>
                  </td>
                  <td className="px-4 py-3 text-xs font-medium text-slate-800">{app.jobTitle}</td>
                  <td className="px-4 py-3 font-semibold text-slate-900">{app.cgpa}</td>
                  <td className="px-4 py-3">
                    <Badge variant="demo">{app.matchScoreDemo}%</Badge>
                  </td>
                  <td className="px-4 py-3">
                    <Badge
                      variant={
                        app.status === "Shortlisted" || app.status === "Offered"
                          ? "success"
                          : app.status === "Interview Scheduled"
                            ? "teal"
                            : app.status === "Rejected"
                              ? "danger"
                              : "info"
                      }
                    >
                      {app.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Select
                      value={app.status}
                      onValueChange={(v) => updateApplicationStatus(app.id, v as ApplicationStatus)}
                    >
                      <SelectTrigger className="ml-auto h-8 w-44 text-xs">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Applied">Applied</SelectItem>
                        <SelectItem value="Under Review">Under Review</SelectItem>
                        <SelectItem value="Shortlisted">Shortlisted</SelectItem>
                        <SelectItem value="Interview Scheduled">Interview Scheduled</SelectItem>
                        <SelectItem value="Offered">Offered</SelectItem>
                        <SelectItem value="Rejected">Rejected</SelectItem>
                      </SelectContent>
                    </Select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
      <div className="flex justify-end">
        <Button variant="outline" size="sm" onClick={() => setStatusFilter("Shortlisted")}>
          Show Only Shortlisted Candidates
        </Button>
      </div>
    </div>
  );
}
