"use client";

import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { PageHeader } from "@/components/shared/page-header";

export default function AdminSettingsPage() {
  const [platformName, setPlatformName] = useState("GrowthWeave");
  const [supportEmail, setSupportEmail] = useState("support@growthweave.in");
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [autoVerifyNotice, setAutoVerifyNotice] = useState(true);
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <PageHeader
        title="System Settings"
        description="General configuration, branding, and notification preferences (demonstration controls)."
        breadcrumbs={[
          { label: "Super Admin", href: "/admin" },
          { label: "System Settings" },
        ]}
      />

      {saved && (
        <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-medium text-emerald-800">
          <CheckCircle2 className="h-4 w-4" /> Settings saved in demonstration UI.
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Branding &amp; General Configuration</CardTitle>
            <CardDescription>Displayed across public and portal headers</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label>Platform Name</Label>
                <Input value={platformName} onChange={(e) => setPlatformName(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label>Support Email</Label>
                <Input value={supportEmail} onChange={(e) => setSupportEmail(e.target.value)} />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>Future API Base URL (Environment Configured)</Label>
              <Input value="NEXT_PUBLIC_API_BASE_URL (default: http://localhost:8000/api/v1)" disabled className="bg-slate-50 font-mono text-xs" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Notifications &amp; Operations</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-slate-900">Email Notification Dispatch</p>
                <p className="text-xs text-slate-500">Queue onboarding and interview alerts via Celery in production.</p>
              </div>
              <Switch checked={emailAlerts} onCheckedChange={setEmailAlerts} />
            </div>
            <div className="flex items-center justify-between gap-4 border-t border-slate-100 pt-4">
              <div>
                <p className="text-sm font-medium text-slate-900">Verification Reminders</p>
                <p className="text-xs text-slate-500">Notify admins when institutions stay pending for over 48 hours.</p>
              </div>
              <Switch checked={autoVerifyNotice} onCheckedChange={setAutoVerifyNotice} />
            </div>
            <div className="flex items-center justify-between gap-4 border-t border-slate-100 pt-4">
              <div>
                <p className="text-sm font-medium text-slate-900">Maintenance Mode Preview</p>
                <p className="text-xs text-slate-500">Toggle UI-only demonstration banner flag.</p>
              </div>
              <Switch checked={maintenanceMode} onCheckedChange={setMaintenanceMode} />
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button type="submit">Save Configuration</Button>
        </div>
      </form>
    </div>
  );
}
