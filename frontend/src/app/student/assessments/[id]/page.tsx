"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  Clock,
  Flag,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  XCircle,
  RotateCcw,
  ArrowLeft,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/shared/page-header";
import { useDemoStore } from "@/services/demo-store";
import { cn } from "@/lib/utils";

type ExamPhase = "instructions" | "active" | "result";

export default function ExamRunnerPage() {
  const params = useParams<{ id: string }>();
  const { assessments, questions } = useDemoStore();
  const assessment = assessments.find((a) => a.id === params.id);

  const examQuestions = assessment
    ? assessment.questionIds
        .map((qid) => questions.find((q) => q.id === qid))
        .filter((q): q is NonNullable<typeof q> => Boolean(q))
    : [];

  const [phase, setPhase] = useState<ExamPhase>("instructions");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [flagged, setFlagged] = useState<string[]>([]);
  const [secondsLeft, setSecondsLeft] = useState(
    (assessment?.durationMinutes ?? 15) * 60
  );

  useEffect(() => {
    if (phase === "instructions" && assessment) {
      setSecondsLeft(assessment.durationMinutes * 60);
    }
  }, [phase, assessment]);

  useEffect(() => {
    if (phase !== "active") return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase]);

  useEffect(() => {
    if (phase === "active" && secondsLeft === 0) {
      setPhase("result");
    }
  }, [phase, secondsLeft]);

  if (!assessment || examQuestions.length === 0) {
    return (
      <div className="py-12 text-center">
        <h1 className="text-xl font-bold text-slate-900">Assessment not found</h1>
        <Button className="mt-4" asChild>
          <Link href="/student/assessments"><ArrowLeft className="h-4 w-4" /> Back to Assessments</Link>
        </Button>
      </div>
    );
  }

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  const currentQ = examQuestions[currentIndex];
  const toggleFlag = (qid: string) => {
    setFlagged((prev) =>
      prev.includes(qid) ? prev.filter((id) => id !== qid) : [...prev, qid]
    );
  };

  const selectAnswer = (qid: string, optionId: string) => {
    setAnswers((prev) => ({ ...prev, [qid]: optionId }));
  };

  const totalScore = examQuestions.reduce(
    (acc, q) => acc + (answers[q.id] === q.correctOptionId ? q.marks : 0),
    0
  );
  const maxScore = examQuestions.reduce((acc, q) => acc + q.marks, 0);
  const correctCount = examQuestions.filter(
    (q) => answers[q.id] === q.correctOptionId
  ).length;
  const percentage = maxScore > 0 ? Math.round((totalScore / maxScore) * 100) : 0;

  const restartExam = () => {
    setAnswers({});
    setFlagged([]);
    setCurrentIndex(0);
    setSecondsLeft(assessment.durationMinutes * 60);
    setPhase("instructions");
  };

  if (phase === "instructions") {
    return (
      <div className="space-y-6 max-w-3xl">
        <PageHeader
          title={assessment.title}
          description={`${assessment.code} · ${assessment.collegeName}`}
          breadcrumbs={[
            { label: "Student Portal", href: "/student" },
            { label: "Assessments", href: "/student/assessments" },
            { label: "Instructions" },
          ]}
        />
        <Card>
          <CardHeader>
            <div className="flex flex-wrap gap-2">
              <Badge variant="demo">Interactive Examination Demo</Badge>
              <Badge variant="info">{examQuestions.length} Questions</Badge>
              <Badge variant="secondary">{assessment.durationMinutes} Minutes</Badge>
              <Badge variant="outline">{maxScore} Marks</Badge>
            </div>
            <CardTitle className="pt-2">Examination Instructions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <ul className="list-disc space-y-2 pl-5 text-sm text-slate-600">
              {assessment.instructions.map((ins, i) => (
                <li key={i}>{ins}</li>
              ))}
            </ul>
            <div className="rounded-lg border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900">
              <strong>Prototype Notice:</strong> This simulated exam interface runs entirely in the
              browser with sample questions. No official grade or proctoring is recorded.
            </div>
            <div className="flex flex-wrap gap-3">
              <Button size="lg" onClick={() => setPhase("active")}>
                Begin Examination
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/student/assessments">Cancel</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (phase === "result") {
    return (
      <div className="space-y-6 max-w-4xl">
        <PageHeader
          title="Sample Assessment Result"
          description={assessment.title}
          breadcrumbs={[
            { label: "Student Portal", href: "/student" },
            { label: "Assessments", href: "/student/assessments" },
            { label: "Result" },
          ]}
          actions={
            <>
              <Button variant="outline" onClick={restartExam}>
                <RotateCcw className="h-4 w-4" /> Retake Demo
              </Button>
              <Button asChild>
                <Link href="/student/assessments">Back to Centre</Link>
              </Button>
            </>
          }
        />

        <Card className="p-6">
          <div className="grid gap-4 sm:grid-cols-4 text-center">
            <div className="rounded-xl bg-blue-50 p-4">
              <p className="text-3xl font-bold text-blue-700">{percentage}%</p>
              <p className="text-xs font-medium text-blue-900">Percentage</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-3xl font-bold text-slate-900">
                {totalScore}/{maxScore}
              </p>
              <p className="text-xs font-medium text-slate-600">Total Marks</p>
            </div>
            <div className="rounded-xl bg-emerald-50 p-4">
              <p className="text-3xl font-bold text-emerald-700">{correctCount}</p>
              <p className="text-xs font-medium text-emerald-900">Correct</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-3xl font-bold text-slate-900">
                {Object.keys(answers).length}/{examQuestions.length}
              </p>
              <p className="text-xs font-medium text-slate-600">Attempted</p>
            </div>
          </div>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Answer Review &amp; Explanations</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {examQuestions.map((q, idx) => {
              const userAns = answers[q.id];
              const isCorrect = userAns === q.correctOptionId;
              return (
                <div key={q.id} className="rounded-lg border border-slate-200 p-4 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-semibold text-slate-900">
                      Q{idx + 1}. {q.text}
                    </p>
                    {isCorrect ? (
                      <Badge variant="success">
                        <CheckCircle2 className="h-3 w-3" /> Correct
                      </Badge>
                    ) : (
                      <Badge variant="danger">
                        <XCircle className="h-3 w-3" /> Incorrect
                      </Badge>
                    )}
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2 text-xs">
                    {q.options.map((opt) => {
                      const chosen = userAns === opt.id;
                      const correct = q.correctOptionId === opt.id;
                      return (
                        <div
                          key={opt.id}
                          className={cn(
                            "rounded-md border px-3 py-2",
                            correct
                              ? "border-emerald-300 bg-emerald-50 text-emerald-900 font-medium"
                              : chosen
                                ? "border-red-300 bg-red-50 text-red-900"
                                : "border-slate-200 text-slate-600"
                          )}
                        >
                          <span className="uppercase font-semibold mr-1.5">{opt.id}.</span>
                          {opt.text}
                        </div>
                      );
                    })}
                  </div>
                  <p className="text-xs text-slate-600 bg-slate-50 rounded-md p-2.5">
                    <strong>Explanation:</strong> {q.explanation}
                  </p>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>
    );
  }

  // Active Exam Phase
  const isFlagged = flagged.includes(currentQ.id);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-5 py-3.5 shadow-sm">
        <div>
          <p className="text-xs font-medium text-slate-500">{assessment.code} · Live Demo</p>
          <h1 className="text-base font-bold text-slate-900">{assessment.title}</h1>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-sm font-bold text-blue-800">
            <Clock className="h-4 w-4" />
            {formatTimer(secondsLeft)}
          </div>
          <Button variant="secondary" size="sm" onClick={() => setPhase("result")}>
            Submit Test
          </Button>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-4">
        {/* Question Card */}
        <Card className="lg:col-span-3 flex flex-col">
          <CardHeader className="flex flex-row items-center justify-between border-b border-slate-100">
            <div className="flex items-center gap-2">
              <Badge variant="info">
                Question {currentIndex + 1} of {examQuestions.length}
              </Badge>
              <Badge variant="outline">{currentQ.difficulty}</Badge>
              <Badge variant="secondary">{currentQ.marks} Marks</Badge>
            </div>
            <Button
              variant={isFlagged ? "subtle" : "ghost"}
              size="sm"
              onClick={() => toggleFlag(currentQ.id)}
            >
              <Flag className={cn("h-4 w-4", isFlagged && "fill-blue-700 text-blue-700")} />
              {isFlagged ? "Marked" : "Mark for Review"}
            </Button>
          </CardHeader>

          <CardContent className="flex-1 p-6 space-y-5">
            <p className="text-base font-medium leading-relaxed text-slate-900">
              {currentQ.text}
            </p>

            <div className="space-y-3">
              {currentQ.options.map((opt) => {
                const selected = answers[currentQ.id] === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => selectAnswer(currentQ.id, opt.id)}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-xl border p-4 text-left text-sm transition-all",
                      selected
                        ? "border-blue-600 bg-blue-50/70 text-blue-950 ring-1 ring-blue-600"
                        : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs font-bold uppercase",
                        selected
                          ? "border-blue-600 bg-blue-600 text-white"
                          : "border-slate-300 text-slate-600"
                      )}
                    >
                      {opt.id}
                    </span>
                    <span>{opt.text}</span>
                  </button>
                );
              })}
            </div>
          </CardContent>

          <div className="flex items-center justify-between border-t border-slate-100 px-6 py-4">
            <Button
              variant="outline"
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
            >
              <ChevronLeft className="h-4 w-4" /> Previous
            </Button>
            {currentIndex < examQuestions.length - 1 ? (
              <Button onClick={() => setCurrentIndex((i) => i + 1)}>
                Next Question <ChevronRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button variant="secondary" onClick={() => setPhase("result")}>
                Finish &amp; Review Score
              </Button>
            )}
          </div>
        </Card>

        {/* Question Palette */}
        <Card className="h-fit">
          <CardHeader>
            <CardTitle className="text-sm">Question Palette</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-5 gap-2">
              {examQuestions.map((q, idx) => {
                const answered = Boolean(answers[q.id]);
                const isMarked = flagged.includes(q.id);
                const active = idx === currentIndex;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    className={cn(
                      "flex h-9 w-9 items-center justify-center rounded-lg border text-xs font-semibold transition-colors",
                      active && "ring-2 ring-blue-600 ring-offset-1",
                      isMarked
                        ? "border-amber-400 bg-amber-100 text-amber-900"
                        : answered
                          ? "border-emerald-400 bg-emerald-100 text-emerald-900"
                          : "border-slate-200 bg-slate-50 text-slate-600"
                    )}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
            <div className="space-y-1.5 border-t border-slate-100 pt-3 text-xs text-slate-600">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded bg-emerald-200 border border-emerald-400" />
                Answered ({Object.keys(answers).length})
              </div>
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded bg-amber-200 border border-amber-400" />
                Marked for review ({flagged.length})
              </div>
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded bg-slate-100 border border-slate-300" />
                Not answered ({examQuestions.length - Object.keys(answers).length})
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
