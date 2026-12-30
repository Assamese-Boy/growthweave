"use client";

import React, { useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageHeader } from "@/components/shared/page-header";
import { useDemoStore } from "@/services/demo-store";

export default function AdminUsersPage() {
  const { students, colleges, companies } = useDemoStore();
  const [search, setSearch] = useState("");
  const q = search.toLowerCase();

  return (
    <div className="space-y-6">
      <PageHeader
        title="User Management"
        description="Search and oversee students, colleges, companies, and administrative accounts."
        breadcrumbs={[
          { label: "Super Admin", href: "/admin" },
          { label: "User Management" },
        ]}
      />

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search users across portals..."
          className="bg-white pl-9"
        />
      </div>

      <Tabs defaultValue="students">
        <TabsList>
          <TabsTrigger value="students">Students ({students.length})</TabsTrigger>
          <TabsTrigger value="colleges">Colleges ({colleges.length})</TabsTrigger>
          <TabsTrigger value="companies">Companies ({companies.length})</TabsTrigger>
          <TabsTrigger value="admins">Administrators (3)</TabsTrigger>
        </TabsList>

        <TabsContent value="students">
          <Card className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Name</th>
                    <th className="px-4 py-3">College</th>
                    <th className="px-4 py-3">Course</th>
                    <th className="px-4 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {students
                    .filter((s) => `${s.name} ${s.email} ${s.collegeName}`.toLowerCase().includes(q))
                    .map((s) => (
                      <tr key={s.id} className="hover:bg-slate-50/70">
                        <td className="px-4 py-3">
                          <p className="font-semibold text-slate-900">{s.name}</p>
                          <p className="text-xs text-slate-500">{s.email}</p>
                        </td>
                        <td className="px-4 py-3 text-slate-700">{s.collegeName}</td>
                        <td className="px-4 py-3 text-slate-600">{s.course}</td>
                        <td className="px-4 py-3">
                          <Badge variant={s.status === "Placed" ? "success" : "info"}>{s.status}</Badge>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="colleges">
          <Card className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Institution</th>
                    <th className="px-4 py-3">Location</th>
                    <th className="px-4 py-3">Type</th>
                    <th className="px-4 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {colleges
                    .filter((c) => `${c.name} ${c.city} ${c.state}`.toLowerCase().includes(q))
                    .map((c) => (
                      <tr key={c.id} className="hover:bg-slate-50/70">
                        <td className="px-4 py-3 font-semibold text-slate-900">{c.name}</td>
                        <td className="px-4 py-3 text-slate-600">{c.city}, {c.state}</td>
                        <td className="px-4 py-3 text-slate-600">{c.type}</td>
                        <td className="px-4 py-3">
                          <Badge variant={c.status === "verified" ? "success" : c.status === "pending" ? "warning" : "danger"}>
                            {c.status}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="companies">
          <Card className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Company</th>
                    <th className="px-4 py-3">Industry</th>
                    <th className="px-4 py-3">HQ</th>
                    <th className="px-4 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {companies
                    .filter((c) => `${c.name} ${c.industry}`.toLowerCase().includes(q))
                    .map((c) => (
                      <tr key={c.id} className="hover:bg-slate-50/70">
                        <td className="px-4 py-3 font-semibold text-slate-900">{c.name}</td>
                        <td className="px-4 py-3 text-slate-600">{c.industry}</td>
                        <td className="px-4 py-3 text-slate-600">{c.headquarters}</td>
                        <td className="px-4 py-3">
                          <Badge variant={c.status === "verified" ? "success" : c.status === "pending" ? "warning" : "danger"}>
                            {c.status}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="admins">
          <Card className="p-5 space-y-3 text-sm">
            {[
              { name: "Siddharth Deka", email: "siddharth.admin@growthweave.in", role: "Super Administrator" },
              { name: "Meghna Baruah", email: "meghna.ops@growthweave.in", role: "Verification Reviewer" },
              { name: "Raktim Phukan", email: "raktim.tech@growthweave.in", role: "System Operator" },
            ].map((adm) => (
              <div key={adm.email} className="flex items-center justify-between rounded-lg border border-slate-200 p-3.5">
                <div>
                  <p className="font-semibold text-slate-900">{adm.name}</p>
                  <p className="text-xs text-slate-500">{adm.email}</p>
                </div>
                <Badge variant="info">{adm.role}</Badge>
              </div>
            ))}
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
