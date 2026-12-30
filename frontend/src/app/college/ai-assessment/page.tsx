"use client";

import React, { useState } from "react";
import { UploadCloud, Sparkles, CheckCircle2, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { PageHeader } from "@/components/shared/page-header";
import { DemoAiBanner } from "@/components/shared/demo-ai-banner";
import { useDemoStore } from "@/services/demo-store";

const SAMPLE_GENERATED = [
  {
    id: "ai-q1",
    type: "MCQ",
    text: "Which indexing strategy accelerates equality lookups on a PostgreSQL primary key column?",
    options: [
      { id: "a", text: "B-Tree Index" },
      { id: "b", text: "Sequential Full Scan" },
      { id: "c", text: "Cartesian Join" },
      { id: "d", text: "Cursor Loop" },
    ],
    correctOptionId: "a",
    explanation: "PostgreSQL creates a B-Tree index automatically for primary key constraints.",
  },
  {
    id: "ai-q2",
    type: "MCQ",
    text: "What is the primary role of Redis in a Django + Celery web architecture?",
    options: [
      { id: "a", text: "Permanent relational table storage" },
      { id: "b", text: "In-memory cache and message broker" },
      { id: "c", text: "Static CSS bundling" },
      { id: "d", text: "SSL certificate issuance" },
    ],
    correctOptionId: "b",
    explanation: "Redis provides fast in-memory caching and brokers asynchronous task queues for Celery.",
  },
];

export default function CollegeAiAssessmentPage() {
  const { addQuestion } = useDemoStore();
  const [topic, setTopic] = useState("Backend Architecture & Databases");
  const [generated, setGenerated] = useState(false);
  const [approvedIds, setApprovedIds] = useState<string[]>([]);

  const approveToBank = (q: (typeof SAMPLE_GENERATED)[number]) => {
    if (approvedIds.includes(q.id)) return;
    addQuestion({
      category: "Computer Science",
      subject: topic,
      difficulty: "Medium",
      type: "MCQ",
      text: q.text,
      options: q.options,
      correctOptionId: q.correctOptionId,
      marks: 2,
      explanation: q.explanation,
      status: "Approved",
    });
    setApprovedIds((prev) => [...prev, q.id]);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="AI-Assisted Assessment Lab"
        description="Select topics, attach sample study material, and review AI-drafted questions before approving them into the bank."
        breadcrumbs={[
          { label: "College Portal", href: "/college" },
          { label: "AI Assessment Lab" },
        ]}
      />

      <DemoAiBanner
        title="AI Question Generation — Human-in-the-Loop Demonstration"
        description="Draft questions below are pre-authored sample outputs illustrating how faculty will review, edit, and approve AI suggestions before publishing."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-base">Draft Parameters</CardTitle>
            <CardDescription>Choose syllabus topic and upload source notes</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <Label>Topic / Unit</Label>
              <Input value={topic} onChange={(e) => setTopic(e.target.value)} />
            </div>
            <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center">
              <UploadCloud className="mx-auto h-8 w-8 text-slate-400" />
              <p className="mt-2 text-xs font-semibold text-slate-700">
                Drop PDF / DOCX lecture notes (UI Demo)
              </p>
              <p className="mt-1 text-[11px] text-slate-500">
                No file is uploaded or processed externally.
              </p>
            </div>
            <Button className="w-full" onClick={() => setGenerated(true)}>
              <Sparkles className="h-4 w-4" /> Preview Suggested Questions
            </Button>
          </CardContent>
        </Card>

        <div className="space-y-4 lg:col-span-2">
          {!generated ? (
            <Card className="p-10 text-center text-sm text-slate-500">
              Click <strong>Preview Suggested Questions</strong> to view sample MCQs and a
              descriptive prompt ready for faculty approval.
            </Card>
          ) : (
            <>
              {SAMPLE_GENERATED.map((q) => {
                const approved = approvedIds.includes(q.id);
                return (
                  <Card key={q.id} className="p-5 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant="demo">Suggested MCQ · Sample</Badge>
                      <Button
                        size="sm"
                        variant={approved ? "outline" : "default"}
                        disabled={approved}
                        onClick={() => approveToBank(q)}
                      >
                        {approved ? (
                          <>
                            <CheckCircle2 className="h-4 w-4 text-emerald-600" /> Added to Bank
                          </>
                        ) : (
                          <>
                            <Plus className="h-4 w-4" /> Approve &amp; Add to Bank
                          </>
                        )}
                      </Button>
                    </div>
                    <p className="text-sm font-semibold text-slate-900">{q.text}</p>
                    <div className="grid gap-2 sm:grid-cols-2 text-xs">
                      {q.options.map((o) => (
                        <div
                          key={o.id}
                          className={`rounded-md border px-3 py-1.5 ${
                            o.id === q.correctOptionId
                              ? "border-emerald-300 bg-emerald-50 font-medium text-emerald-900"
                              : "border-slate-200 text-slate-600"
                          }`}
                        >
                          <span className="uppercase font-semibold mr-1">{o.id}.</span> {o.text}
                        </div>
                      ))}
                    </div>
                  </Card>
                );
              })}

              <Card className="p-5 space-y-2 border-indigo-200 bg-indigo-50/40">
                <Badge variant="demo">Suggested Descriptive Question · Sample</Badge>
                <p className="text-sm font-semibold text-slate-900">
                  Explain how database indexing improves query latency for a multi-tenant student
                  placement portal, and describe two trade-offs on write-heavy tables. (10 Marks)
                </p>
                <p className="text-xs text-slate-600">
                  <strong>Sample Rubric:</strong> B-Tree/Hash explanation (4 marks), multi-tenant
                  composite index example (3 marks), write/storage overhead (3 marks).
                </p>
              </Card>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
