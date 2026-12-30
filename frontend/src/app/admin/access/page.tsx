"use client";

import React from "react";
import { ShieldCheck, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { PageHeader } from "@/components/shared/page-header";
import { MOCK_ROLES } from "@/mock-data/platform";

export default function AdminAccessPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Access Management & Roles"
        description="Proposed role-based access control (RBAC) definitions prepared for centralized Django permissions."
        breadcrumbs={[
          { label: "Super Admin", href: "/admin" },
          { label: "Access & Roles" },
        ]}
      />

      <div className="grid gap-5 md:grid-cols-2">
        {MOCK_ROLES.map((role) => (
          <Card key={role.id}>
            <CardHeader>
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <CardTitle>{role.name}</CardTitle>
                    <p className="flex items-center gap-1 text-xs text-slate-500">
                      <Users className="h-3.5 w-3.5" /> {role.usersCount.toLocaleString("en-IN")} accounts (sample)
                    </p>
                  </div>
                </div>
                <Badge variant="outline">RBAC</Badge>
              </div>
              <CardDescription className="pt-2">{role.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                Granted Modules
              </p>
              <div className="flex flex-wrap gap-1.5">
                {role.permissions.map((perm) => (
                  <Badge key={perm} variant="secondary">{perm}</Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
