"use client";

import React, { useState } from "react";
import { Building2, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/shared/page-header";
import { useDemoStore } from "@/services/demo-store";

export default function RecruiterCompanyPage() {
  const { companies } = useDemoStore();
  const company = companies[0];
  const [name, setName] = useState(company.name);
  const [industry, setIndustry] = useState(company.industry);
  const [website, setWebsite] = useState(company.website);
  const [email, setEmail] = useState(company.email);
  const [description, setDescription] = useState(company.description);
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Company Profile"
        description="Manage employer branding, industry, locations, website, and contact details."
        breadcrumbs={[
          { label: "Recruiter Portal", href: "/recruiter" },
          { label: "Company Profile" },
        ]}
      />

      {saved && (
        <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-medium text-emerald-800">
          <CheckCircle2 className="h-4 w-4" /> Company profile saved in prototype state.
        </div>
      )}

      <Card className="max-w-3xl">
        <CardHeader className="flex flex-row items-center gap-4">
          <div
            className="flex h-14 w-14 items-center justify-center rounded-xl text-white"
            style={{ backgroundColor: company.accentColor }}
          >
            <Building2 className="h-7 w-7" />
          </div>
          <div>
            <CardTitle>{company.name}</CardTitle>
            <div className="mt-1 flex gap-2">
              <Badge variant="success">Verified Employer</Badge>
              <Badge variant="secondary">{company.size}</Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label>Company Name</Label>
                <Input value={name} onChange={(e) => setName(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label>Industry</Label>
                <Input value={industry} onChange={(e) => setIndustry(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label>Official Website</Label>
                <Input value={website} onChange={(e) => setWebsite(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label>Recruitment Email</Label>
                <Input value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>Headquarters &amp; Hiring Locations</Label>
              <Input value={company.locations.join(", ")} disabled className="bg-slate-50" />
            </div>
            <div className="space-y-1.5">
              <Label>Company Description</Label>
              <Textarea rows={4} value={description} onChange={(e) => setDescription(e.target.value)} />
            </div>
            <div className="flex justify-end">
              <Button type="submit">Save Company Profile</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
