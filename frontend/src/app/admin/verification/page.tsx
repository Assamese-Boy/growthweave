"use client";

import React from "react";
import { CheckCircle2, XCircle, Building2, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { PageHeader } from "@/components/shared/page-header";
import { useDemoStore } from "@/services/demo-store";

export default function AdminVerificationPage() {
  const { colleges, companies, setCollegeStatus, setCompanyStatus } = useDemoStore();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Platform Verification Queue"
        description="Approve or reject institution and company onboarding requests."
        breadcrumbs={[
          { label: "Super Admin", href: "/admin" },
          { label: "Verification Queue" },
        ]}
      />

      <div className="space-y-4">
        <h2 className="flex items-center gap-2 text-base font-semibold text-slate-900">
          <Building2 className="h-4 w-4 text-teal-600" /> College Verification
        </h2>
        <div className="grid gap-3">
          {colleges.map((c) => (
            <Card key={c.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <p className="font-semibold text-slate-900">{c.name}</p>
                  <Badge variant={c.status === "verified" ? "success" : c.status === "pending" ? "warning" : "danger"}>
                    {c.status}
                  </Badge>
                </div>
                <p className="text-xs text-slate-500">{c.city}, {c.state} · {c.type} · {c.accreditation}</p>
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" onClick={() => setCollegeStatus(c.id, "verified")}>
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" /> Verify
                </Button>
                <Button size="sm" variant="outline" onClick={() => setCollegeStatus(c.id, "rejected")}>
                  <XCircle className="h-4 w-4 text-red-600" /> Reject
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <div className="space-y-4 pt-2">
        <h2 className="flex items-center gap-2 text-base font-semibold text-slate-900">
          <Briefcase className="h-4 w-4 text-blue-600" /> Company Verification
        </h2>
        <div className="grid gap-3">
          {companies.map((c) => (
            <Card key={c.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <p className="font-semibold text-slate-900">{c.name}</p>
                  <Badge variant={c.status === "verified" ? "success" : c.status === "pending" ? "warning" : "danger"}>
                    {c.status}
                  </Badge>
                </div>
                <p className="text-xs text-slate-500">{c.industry} · {c.headquarters} · {c.size}</p>
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" onClick={() => setCompanyStatus(c.id, "verified")}>
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" /> Verify
                </Button>
                <Button size="sm" variant="outline" onClick={() => setCompanyStatus(c.id, "rejected")}>
                  <XCircle className="h-4 w-4 text-red-600" /> Reject
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
