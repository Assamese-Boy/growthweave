"use client";

import React, { useState } from "react";
import { CheckCircle2, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/shared/page-header";
import { useDemoStore } from "@/services/demo-store";
import { formatCurrencyINR } from "@/lib/utils";

export default function CollegeInstitutionPage() {
  const { colleges } = useDemoStore();
  const college = colleges[0];
  const [name, setName] = useState(college.name);
  const [email, setEmail] = useState(college.email);
  const [phone, setPhone] = useState(college.phone);
  const [overview, setOverview] = useState(college.overview);
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Institution Management"
        description="Edit official college profile, courses & departments, facilities, and contact details."
        breadcrumbs={[
          { label: "College Portal", href: "/college" },
          { label: "Institution Profile" },
        ]}
      />

      {saved && (
        <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-medium text-emerald-800">
          <CheckCircle2 className="h-4 w-4" /> Institution profile updated (prototype demo).
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="h-5 w-5 text-teal-600" /> College Profile Details
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label>Institution Name</Label>
                  <Input value={name} onChange={(e) => setName(e.target.value)} />
                </div>
                <div className="space-y-1.5">
                  <Label>Accreditation &amp; Affiliation</Label>
                  <Input value={`${college.accreditation} · ${college.affiliation}`} disabled className="bg-slate-50" />
                </div>
                <div className="space-y-1.5">
                  <Label>Admissions Email</Label>
                  <Input value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div className="space-y-1.5">
                  <Label>Contact Number</Label>
                  <Input value={phone} onChange={(e) => setPhone(e.target.value)} />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label>Institution Overview</Label>
                <Textarea rows={4} value={overview} onChange={(e) => setOverview(e.target.value)} />
              </div>
              <div className="flex justify-end">
                <Button type="submit">Save Institution Profile</Button>
              </div>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Campus Facilities</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {college.facilities.map((f) => (
              <div key={f} className="flex items-center gap-2 rounded-md border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700">
                <CheckCircle2 className="h-3.5 w-3.5 text-teal-600" /> {f}
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Courses &amp; Departments</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            {college.courses.map((c) => (
              <div key={c.id} className="rounded-lg border border-slate-200 p-4 space-y-1.5">
                <Badge variant="info">{c.degree}</Badge>
                <p className="text-sm font-semibold text-slate-900">{c.name}</p>
                <p className="text-xs text-slate-500">{c.department} · {c.duration}</p>
                <p className="text-xs font-medium text-slate-800">
                  Intake: {c.intake} · {formatCurrencyINR(c.annualFee)}/yr
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
