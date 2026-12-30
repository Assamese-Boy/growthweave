"use client";

import React, { useState } from "react";
import { Search, Eye } from "lucide-react";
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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { PageHeader } from "@/components/shared/page-header";
import { useDemoStore } from "@/services/demo-store";
import { Student } from "@/types";

export default function CollegeStudentsPage() {
  const { students } = useDemoStore();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selected, setSelected] = useState<Student | null>(null);

  const filtered = students.filter((s) => {
    if (statusFilter !== "all" && s.status !== statusFilter) return false;
    return `${s.name} ${s.rollNumber} ${s.department} ${s.course}`
      .toLowerCase()
      .includes(search.trim().toLowerCase());
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Student Directory"
        description="Search students, inspect academic metrics, assessment averages, and placement status."
        breadcrumbs={[
          { label: "College Portal", href: "/college" },
          { label: "Student Directory" },
        ]}
      />

      <Card className="p-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, roll no, or department..."
            className="pl-9"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-44"><SelectValue placeholder="Status" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="Active">Active</SelectItem>
            <SelectItem value="Placed">Placed</SelectItem>
            <SelectItem value="Inactive">Inactive</SelectItem>
          </SelectContent>
        </Select>
      </Card>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3">Student</th>
                <th className="px-4 py-3">Roll No.</th>
                <th className="px-4 py-3">Course / Dept</th>
                <th className="px-4 py-3">CGPA</th>
                <th className="px-4 py-3">Avg Assessment</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((s) => (
                <tr key={s.id} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3">
                    <p className="font-semibold text-slate-900">{s.name}</p>
                    <p className="text-xs text-slate-500">{s.email}</p>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-slate-600">{s.rollNumber}</td>
                  <td className="px-4 py-3 text-xs text-slate-700">
                    <p className="font-medium">{s.course}</p>
                    <p className="text-slate-500">{s.semester}</p>
                  </td>
                  <td className="px-4 py-3 font-semibold text-slate-900">{s.cgpa}</td>
                  <td className="px-4 py-3 text-slate-700">{s.averageScore}% ({s.assessmentsTaken} tests)</td>
                  <td className="px-4 py-3">
                    <Badge variant={s.status === "Placed" ? "success" : "info"}>{s.status}</Badge>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Button variant="ghost" size="sm" onClick={() => setSelected(s)}>
                      <Eye className="h-4 w-4" /> Profile
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Dialog open={Boolean(selected)} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent>
          {selected && (
            <>
              <DialogHeader>
                <DialogTitle>{selected.name}</DialogTitle>
                <DialogDescription>
                  {selected.course} · {selected.collegeName} ({selected.rollNumber})
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 text-sm">
                <p className="text-slate-600">{selected.bio}</p>
                <div className="grid grid-cols-2 gap-3 rounded-lg bg-slate-50 p-3 text-xs">
                  <div>
                    <span className="text-slate-500">CGPA</span>
                    <p className="font-bold text-slate-900">{selected.cgpa}</p>
                  </div>
                  <div>
                    <span className="text-slate-500">Assessment Avg</span>
                    <p className="font-bold text-slate-900">{selected.averageScore}%</p>
                  </div>
                  <div>
                    <span className="text-slate-500">Phone</span>
                    <p className="font-medium text-slate-900">{selected.phone}</p>
                  </div>
                  <div>
                    <span className="text-slate-500">Status</span>
                    <p className="font-medium text-slate-900">{selected.status}</p>
                  </div>
                </div>
                <div>
                  <p className="mb-1.5 text-xs font-semibold text-slate-500 uppercase">Skills</p>
                  <div className="flex flex-wrap gap-1.5">
                    {selected.skills.map((sk) => (
                      <Badge key={sk} variant="secondary">{sk}</Badge>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
