"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Plus, Calendar, Clock, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { PageHeader } from "@/components/shared/page-header";
import { useDemoStore } from "@/services/demo-store";
import { formatDate } from "@/lib/utils";

export default function CollegeAssessmentsPage() {
  const { assessments, addAssessment, questions } = useDemoStore();
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [code, setCode] = useState("CS-2027-04");
  const [date, setDate] = useState("2027-01-18");
  const [duration, setDuration] = useState("30");

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addAssessment({
      title,
      code,
      category: "Internal Assessment",
      collegeName: "Gauhati University",
      scheduledDate: date,
      durationMinutes: Number(duration) || 30,
      totalMarks: 10,
      passingMarks: 6,
      questionCount: Math.min(5, questions.length),
      status: "Upcoming",
      instructions: ["Follow department examination guidelines.", "Sample scheduled assessment."],
      questionIds: questions.slice(0, 5).map((q) => q.id),
    });
    setTitle("");
    setOpen(false);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Assessment Scheduling & Results"
        description="Create examinations, configure schedules, and track attempt completion across cohorts."
        breadcrumbs={[
          { label: "College Portal", href: "/college" },
          { label: "Assessments" },
        ]}
        actions={
          <Button onClick={() => setOpen(true)}>
            <Plus className="h-4 w-4" /> Schedule Assessment
          </Button>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {assessments.map((asm) => (
          <Card key={asm.id} className="flex flex-col p-5">
            <div className="flex items-center justify-between">
              <Badge
                variant={
                  asm.status === "Live"
                    ? "success"
                    : asm.status === "Upcoming"
                      ? "warning"
                      : "secondary"
                }
              >
                {asm.status}
              </Badge>
              <span className="font-mono text-xs text-slate-500">{asm.code}</span>
            </div>
            <h3 className="mt-3 text-base font-semibold text-slate-900">{asm.title}</h3>
            <p className="mt-1 text-xs text-slate-500">{asm.category}</p>
            <div className="mt-4 space-y-1.5 text-xs text-slate-600">
              <p className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5 text-slate-400" /> {formatDate(asm.scheduledDate)}</p>
              <p className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5 text-slate-400" /> {asm.durationMinutes} min · {asm.totalMarks} marks</p>
              <p className="flex items-center gap-1.5"><Users className="h-3.5 w-3.5 text-slate-400" /> {asm.attemptedCount}/{asm.enrolledCount} attempted</p>
            </div>
            <Button variant="outline" size="sm" className="mt-4 w-full" asChild>
              <Link href={`/student/assessments/${asm.id}`}>Preview Exam Interface</Link>
            </Button>
          </Card>
        ))}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Schedule New Assessment</DialogTitle>
            <DialogDescription>Configure a sample examination entry for demonstration.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCreate} className="space-y-4">
            <div className="space-y-1.5">
              <Label>Assessment Title</Label>
              <Input required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Data Structures Mid-Term Screening" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Exam Code</Label>
                <Input value={code} onChange={(e) => setCode(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label>Duration (minutes)</Label>
                <Input type="number" value={duration} onChange={(e) => setDuration(e.target.value)} />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>Scheduled Date</Label>
              <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
              <Button type="submit">Create Schedule</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
