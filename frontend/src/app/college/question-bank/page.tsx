"use client";

import React, { useState } from "react";
import { Plus, Trash2, CheckCircle2, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PageHeader } from "@/components/shared/page-header";
import { useDemoStore } from "@/services/demo-store";

export default function CollegeQuestionBankPage() {
  const { questions, addQuestion, deleteQuestion, updateQuestion } = useDemoStore();
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [open, setOpen] = useState(false);

  // Form state
  const [text, setText] = useState("");
  const [category, setCategory] = useState("Computer Science");
  const [subject, setSubject] = useState("Web Engineering");
  const [difficulty, setDifficulty] = useState<"Easy" | "Medium" | "Hard">("Medium");
  const [optA, setOptA] = useState("");
  const [optB, setOptB] = useState("");
  const [optC, setOptC] = useState("");
  const [optD, setOptD] = useState("");
  const [correct, setCorrect] = useState("a");
  const [explanation, setExplanation] = useState("");

  const categories = Array.from(new Set(questions.map((q) => q.category)));
  const filtered = questions.filter((q) => {
    if (categoryFilter !== "all" && q.category !== categoryFilter) return false;
    return `${q.text} ${q.subject} ${q.category}`.toLowerCase().includes(search.toLowerCase());
  });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim() || !optA.trim() || !optB.trim()) return;
    addQuestion({
      category,
      subject,
      difficulty,
      type: "MCQ",
      text,
      options: [
        { id: "a", text: optA },
        { id: "b", text: optB },
        { id: "c", text: optC || "None of the above" },
        { id: "d", text: optD || "All of the above" },
      ],
      correctOptionId: correct,
      marks: 2,
      explanation: explanation || "Verified by faculty reviewer.",
      status: "Approved",
    });
    setText("");
    setOptA("");
    setOptB("");
    setOptC("");
    setOptD("");
    setExplanation("");
    setOpen(false);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Question Bank Management"
        description="Create, categorize, review, and manage MCQs for campus assessments."
        breadcrumbs={[
          { label: "College Portal", href: "/college" },
          { label: "Question Bank" },
        ]}
        actions={
          <Button onClick={() => setOpen(true)}>
            <Plus className="h-4 w-4" /> Create MCQ
          </Button>
        }
      />

      <Card className="p-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search question text or subject..."
            className="pl-9"
          />
        </div>
        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
          <SelectTrigger className="w-48"><SelectValue placeholder="Category" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {categories.map((c) => (
              <SelectItem key={c} value={c}>{c}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Card>

      <div className="space-y-3">
        {filtered.map((q) => (
          <Card key={q.id} className="p-5 space-y-3">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                <Badge variant="info">{q.category}</Badge>
                <Badge variant="secondary">{q.subject}</Badge>
                <Badge variant={q.difficulty === "Hard" ? "danger" : q.difficulty === "Medium" ? "warning" : "success"}>
                  {q.difficulty}
                </Badge>
                <Badge variant={q.status === "Approved" ? "teal" : "warning"}>{q.status}</Badge>
              </div>
              <div className="flex items-center gap-1">
                {q.status !== "Approved" && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => updateQuestion(q.id, { status: "Approved" })}
                    className="text-emerald-700"
                  >
                    <CheckCircle2 className="h-4 w-4" /> Approve
                  </Button>
                )}
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => deleteQuestion(q.id)}
                  aria-label="Delete question"
                >
                  <Trash2 className="h-4 w-4 text-slate-400 hover:text-red-600" />
                </Button>
              </div>
            </div>
            <p className="text-sm font-semibold text-slate-900">{q.text}</p>
            <div className="grid gap-2 sm:grid-cols-2 text-xs">
              {q.options.map((opt) => (
                <div
                  key={opt.id}
                  className={`rounded-md border px-3 py-1.5 ${
                    opt.id === q.correctOptionId
                      ? "border-emerald-300 bg-emerald-50 font-medium text-emerald-900"
                      : "border-slate-200 text-slate-600"
                  }`}
                >
                  <span className="uppercase font-semibold mr-1">{opt.id}.</span> {opt.text}
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-xl">
          <DialogHeader>
            <DialogTitle>Create New MCQ</DialogTitle>
            <DialogDescription>Add a multiple-choice question to the local demonstration bank.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCreate} className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="space-y-1">
                <Label>Category</Label>
                <Input value={category} onChange={(e) => setCategory(e.target.value)} />
              </div>
              <div className="space-y-1">
                <Label>Subject</Label>
                <Input value={subject} onChange={(e) => setSubject(e.target.value)} />
              </div>
              <div className="space-y-1">
                <Label>Difficulty</Label>
                <Select value={difficulty} onValueChange={(v) => setDifficulty(v as typeof difficulty)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Easy">Easy</SelectItem>
                    <SelectItem value="Medium">Medium</SelectItem>
                    <SelectItem value="Hard">Hard</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-1">
              <Label>Question Text</Label>
              <Textarea required value={text} onChange={(e) => setText(e.target.value)} placeholder="Enter the question..." />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1">
                <Label>Option A</Label>
                <Input required value={optA} onChange={(e) => setOptA(e.target.value)} />
              </div>
              <div className="space-y-1">
                <Label>Option B</Label>
                <Input required value={optB} onChange={(e) => setOptB(e.target.value)} />
              </div>
              <div className="space-y-1">
                <Label>Option C</Label>
                <Input value={optC} onChange={(e) => setOptC(e.target.value)} />
              </div>
              <div className="space-y-1">
                <Label>Option D</Label>
                <Input value={optD} onChange={(e) => setOptD(e.target.value)} />
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1">
                <Label>Correct Option</Label>
                <Select value={correct} onValueChange={setCorrect}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="a">Option A</SelectItem>
                    <SelectItem value="b">Option B</SelectItem>
                    <SelectItem value="c">Option C</SelectItem>
                    <SelectItem value="d">Option D</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1">
                <Label>Explanation (optional)</Label>
                <Input value={explanation} onChange={(e) => setExplanation(e.target.value)} />
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
              <Button type="submit">Save Question</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
