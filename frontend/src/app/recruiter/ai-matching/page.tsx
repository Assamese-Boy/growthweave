"use client";

import React, { useState } from "react";
import { CheckCircle2, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { PageHeader } from "@/components/shared/page-header";
import { DemoAiBanner } from "@/components/shared/demo-ai-banner";
import { useDemoStore } from "@/services/demo-store";

export default function RecruiterAiMatchingPage() {
  const { students } = useDemoStore();
  const [shortlistedIds, setShortlistedIds] = useState<string[]>(["stu-1"]);

  const toggleShortlist = (id: string) => {
    setShortlistedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const ranked = [...students].sort(
    (a, b) => (b.matchScoreDemo ?? 0) - (a.matchScoreDemo ?? 0)
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="AI Candidate-Job Matching"
        description="Skills comparison, qualification alignment, and suggested candidates for Junior Full-Stack Software Engineer."
        breadcrumbs={[
          { label: "Recruiter Portal", href: "/recruiter" },
          { label: "AI Matching" },
        ]}
      />

      <DemoAiBanner
        title="Simulated Matching Scores — Human Recruiters Decide"
        description="All match percentages and rankings are illustrative demonstration data only. Recruiters retain sole responsibility for reviewing profiles and making hiring decisions."
      />

      <div className="grid gap-4 md:grid-cols-2">
        {ranked.map((stu) => {
          const score = stu.matchScoreDemo ?? 75;
          const isShortlisted = shortlistedIds.includes(stu.id);
          return (
            <Card key={stu.id} className="flex flex-col">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <CardTitle>{stu.name}</CardTitle>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {stu.course} · {stu.collegeName} · CGPA {stu.cgpa}
                    </p>
                  </div>
                  <Badge variant="demo" className="text-xs font-bold">
                    <Sparkles className="h-3 w-3" /> {score}% Demo
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="flex-1 space-y-4">
                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>Simulated Skill &amp; Qualification Alignment</span>
                    <span className="font-semibold text-indigo-700">{score}%</span>
                  </div>
                  <Progress value={score} indicatorClassName="bg-indigo-600" />
                </div>

                <div>
                  <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    Skills Comparison
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {stu.skills.slice(0, 6).map((sk) => (
                      <Badge key={sk} variant="secondary" className="text-[11px]">{sk}</Badge>
                    ))}
                  </div>
                </div>

                <Button
                  size="sm"
                  variant={isShortlisted ? "outline" : "default"}
                  className="w-full"
                  onClick={() => toggleShortlist(stu.id)}
                >
                  {isShortlisted ? (
                    <>
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" /> Shortlisted by Recruiter
                    </>
                  ) : (
                    "Shortlist for Review"
                  )}
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
