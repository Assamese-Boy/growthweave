"use client";

import React from "react";
import Link from "next/link";
import { Clock, ClipboardCheck, Calendar, CheckCircle2, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageHeader } from "@/components/shared/page-header";
import { useDemoStore } from "@/services/demo-store";
import { formatDate } from "@/lib/utils";

export default function StudentAssessmentsPage() {
  const { assessments } = useDemoStore();
  const live = assessments.filter((a) => a.status === "Live");
  const upcoming = assessments.filter((a) => a.status === "Upcoming");
  const completed = assessments.filter((a) => a.status === "Completed");

  return (
    <div className="space-y-6">
      <PageHeader
        title="Assessment Centre"
        description="Attempt sample examinations, review upcoming test schedules, and inspect your assessment history."
        breadcrumbs={[
          { label: "Student Portal", href: "/student" },
          { label: "Assessment Centre" },
        ]}
      />

      <Tabs defaultValue="available">
        <TabsList>
          <TabsTrigger value="available">Available Now ({live.length})</TabsTrigger>
          <TabsTrigger value="upcoming">Upcoming ({upcoming.length})</TabsTrigger>
          <TabsTrigger value="history">Assessment History ({completed.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="available">
          <div className="grid gap-4 md:grid-cols-2">
            {live.map((asm) => (
              <Card key={asm.id} className="p-5 border-emerald-200">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <Badge variant="success">Live · Demo Ready</Badge>
                    <h3 className="mt-2 text-base font-semibold text-slate-900">{asm.title}</h3>
                    <p className="text-xs text-slate-500">{asm.code} · {asm.collegeName}</p>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {asm.durationMinutes} min</span>
                  <span className="inline-flex items-center gap-1"><ClipboardCheck className="h-3.5 w-3.5" /> {asm.questionCount} MCQs</span>
                  <span>Total: {asm.totalMarks} marks</span>
                </div>
                <Button className="mt-4 w-full" asChild>
                  <Link href={`/student/assessments/${asm.id}`}>
                    <Play className="h-4 w-4" /> Start Demonstration Exam
                  </Link>
                </Button>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="upcoming">
          <div className="grid gap-4 md:grid-cols-2">
            {upcoming.map((asm) => (
              <Card key={asm.id} className="p-5">
                <Badge variant="warning">Upcoming</Badge>
                <h3 className="mt-2 text-base font-semibold text-slate-900">{asm.title}</h3>
                <p className="text-xs text-slate-500">{asm.code} · {asm.collegeName}</p>
                <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {formatDate(asm.scheduledDate)}</span>
                  <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {asm.durationMinutes} min</span>
                  <span>{asm.totalMarks} marks</span>
                </div>
                <Button variant="outline" className="mt-4 w-full" asChild>
                  <Link href={`/student/assessments/${asm.id}`}>View Instructions</Link>
                </Button>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="history">
          <div className="grid gap-4 md:grid-cols-2">
            {completed.map((asm) => (
              <Card key={asm.id} className="p-5">
                <div className="flex items-center justify-between">
                  <Badge variant="secondary">Completed</Badge>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Sample Score: 84%
                  </span>
                </div>
                <h3 className="mt-2 text-base font-semibold text-slate-900">{asm.title}</h3>
                <p className="text-xs text-slate-500">Conducted {formatDate(asm.scheduledDate)} · Campus Avg: {asm.averageScore}%</p>
                <Button variant="outline" size="sm" className="mt-4" asChild>
                  <Link href={`/student/assessments/${asm.id}`}>Preview Questions</Link>
                </Button>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
