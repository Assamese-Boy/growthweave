"use client";

import React from "react";
import Link from "next/link";
import { Calendar, Building2, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageHeader } from "@/components/shared/page-header";
import { EmptyState } from "@/components/shared/empty-state";
import { useDemoStore } from "@/services/demo-store";
import { MOCK_PLACEMENTS } from "@/mock-data/students";
import { formatDate } from "@/lib/utils";

export default function StudentApplicationsPage() {
  const { applications, currentStudent } = useDemoStore();
  const myApps = applications.filter((a) => a.studentId === currentStudent.id);
  const shortlisted = myApps.filter((a) =>
    ["Shortlisted", "Interview Scheduled", "Offered"].includes(a.status)
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Applications & Placement Tracking"
        description="Track submitted applications, shortlist statuses, interview dates, and sample placement history."
        breadcrumbs={[
          { label: "Student Portal", href: "/student" },
          { label: "Applications" },
        ]}
        actions={
          <Button asChild>
            <Link href="/student/jobs">Browse More Jobs</Link>
          </Button>
        }
      />

      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">Submitted ({myApps.length})</TabsTrigger>
          <TabsTrigger value="shortlisted">Shortlisted &amp; Interviews ({shortlisted.length})</TabsTrigger>
          <TabsTrigger value="history">Placement History</TabsTrigger>
        </TabsList>

        <TabsContent value="all">
          {myApps.length === 0 ? (
            <EmptyState
              title="No applications submitted yet"
              description="Apply to an active opening from the jobs directory to track it here."
            />
          ) : (
            <Card className="overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    <tr>
                      <th className="px-4 py-3">Role</th>
                      <th className="px-4 py-3">Company</th>
                      <th className="px-4 py-3">Applied</th>
                      <th className="px-4 py-3">Interview</th>
                      <th className="px-4 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {myApps.map((app) => (
                      <tr key={app.id} className="hover:bg-slate-50/70">
                        <td className="px-4 py-3 font-medium text-slate-900">{app.jobTitle}</td>
                        <td className="px-4 py-3 text-slate-600">{app.companyName}</td>
                        <td className="px-4 py-3 text-xs text-slate-500">{formatDate(app.appliedDate)}</td>
                        <td className="px-4 py-3 text-xs text-slate-600">
                          {app.interviewDate ? formatDate(app.interviewDate) : "—"}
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
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="shortlisted">
          <div className="grid gap-4 md:grid-cols-2">
            {shortlisted.map((app) => (
              <Card key={app.id} className="p-5 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-base font-semibold text-slate-900">{app.jobTitle}</h3>
                    <p className="flex items-center gap-1 text-xs text-slate-600">
                      <Building2 className="h-3.5 w-3.5" /> {app.companyName}
                    </p>
                  </div>
                  <Badge variant="success">{app.status}</Badge>
                </div>
                {app.interviewDate && (
                  <p className="inline-flex items-center gap-1.5 rounded-md bg-teal-50 px-2.5 py-1 text-xs font-medium text-teal-800">
                    <Calendar className="h-3.5 w-3.5" />
                    Interview scheduled for {formatDate(app.interviewDate)}
                  </p>
                )}
                {app.notes && <p className="text-xs text-slate-600">{app.notes}</p>}
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="history">
          <div className="space-y-3">
            {MOCK_PLACEMENTS.slice(0, 3).map((pl) => (
              <Card key={pl.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-600" />
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{pl.role} · {pl.companyName}</p>
                    <p className="text-xs text-slate-500">
                      Sample Record: {pl.studentName} ({pl.department}) · {pl.location}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-slate-900">₹{pl.packageLPA} LPA</p>
                  <Badge variant="success">{pl.status}</Badge>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
