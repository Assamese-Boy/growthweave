"use client";

import React from "react";
import { Award, TrendingUp, Building2, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { MOCK_PLACEMENTS } from "@/mock-data/students";
import { formatDate } from "@/lib/utils";

export default function CollegePlacementsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Placement Management"
        description="Track student offers, recruiter participation, salary packages, and placement status reports."
        breadcrumbs={[
          { label: "College Portal", href: "/college" },
          { label: "Placements" },
        ]}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total Offers (Sample)" value="248" trend="+14%" icon={Award} accent="teal" />
        <StatCard label="Average Package" value="₹5.4 LPA" icon={TrendingUp} accent="blue" />
        <StatCard label="Highest Package" value="₹16.5 LPA" icon={CheckCircle2} accent="indigo" />
        <StatCard label="Recruiting Partners" value="38" sublabel="active this season" icon={Building2} accent="amber" />
      </div>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3">Student</th>
                <th className="px-4 py-3">Department</th>
                <th className="px-4 py-3">Company</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Package</th>
                <th className="px-4 py-3">Offer Date</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MOCK_PLACEMENTS.map((pl) => (
                <tr key={pl.id} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3">
                    <p className="font-semibold text-slate-900">{pl.studentName}</p>
                    <p className="font-mono text-xs text-slate-500">{pl.rollNumber}</p>
                  </td>
                  <td className="px-4 py-3 text-slate-600">{pl.department}</td>
                  <td className="px-4 py-3 font-medium text-slate-900">{pl.companyName}</td>
                  <td className="px-4 py-3 text-slate-700">{pl.role}</td>
                  <td className="px-4 py-3 font-semibold text-emerald-700">₹{pl.packageLPA} LPA</td>
                  <td className="px-4 py-3 text-xs text-slate-500">{formatDate(pl.offerDate)}</td>
                  <td className="px-4 py-3">
                    <Badge variant={pl.status === "Accepted" ? "success" : pl.status === "Offered" ? "info" : "warning"}>
                      {pl.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
