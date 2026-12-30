"use client";

import React, { useEffect, useRef, useState } from "react";
import { Bot, Send, Sparkles, X, User, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { UserRole } from "@/types";
import { useDemoStore } from "@/services/demo-store";
import { cn } from "@/lib/utils";

interface ChatMessage {
  id: string;
  sender: "ai" | "user";
  text: string;
  time: string;
}

type AssistantRole = UserRole | "public";

const ROLE_PROMPTS: Record<AssistantRole, string[]> = {
  public: [
    "Top colleges in Assam",
    "Explore B.Tech & MBA courses",
    "Show active fresher jobs",
    "How does GrowthWeave work?",
  ],
  student: [
    "Summarize my readiness score",
    "Which colleges match B.Tech CSE?",
    "Top active jobs for me",
    "How to prepare for MCQ exams?",
  ],
  college: [
    "Placement snapshot",
    "Question bank summary",
    "Draft 2 sample MCQ ideas",
    "Pending assessments status",
  ],
  recruiter: [
    "Candidate pipeline summary",
    "Top matching skills",
    "Interview schedule overview",
    "Draft job description tips",
  ],
  admin: [
    "Platform verification queue",
    "Total ecosystem stats",
    "Category taxonomy count",
    "Security checklist summary",
  ],
};

function nowLabel() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export function AiAssistantWidget({ role }: { role: AssistantRole }) {
  const { colleges, jobs, assessments, questions, applications, companies, categories, currentStudent } =
    useDemoStore();

  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: "welcome",
      sender: "ai",
      text:
        role === "public"
          ? "Hi! I'm GrowthWeave AI (Demo Preview). Ask me about colleges, courses, jobs, or how our 4-portal platform works."
          : role === "student"
          ? `Hi ${currentStudent.name.split(" ")[0]}! I'm GrowthWeave AI (Demo Preview). Ask me about your readiness, colleges, jobs, or exam prep.`
          : role === "college"
            ? "Hello! I'm GrowthWeave AI (Demo Preview). Ask me about placement stats, your question bank, or assessment planning."
            : role === "recruiter"
              ? "Welcome! I'm GrowthWeave AI (Demo Preview). Ask me to summarize your hiring pipeline, interviews, or role criteria."
              : "Hello Admin! I'm GrowthWeave AI (Demo Preview). Ask me about pending verifications, ecosystem counts, or governance checks.",
      time: "Now",
    },
  ]);

  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing, open]);

  const generateReply = (prompt: string): string => {
    const q = prompt.toLowerCase();
    const pendingColleges = colleges.filter((c) => c.status === "pending").length;
    const pendingCompanies = companies.filter((c) => c.status === "pending").length;
    const activeJobs = jobs.filter((j) => j.status === "Active");
    const shortlisted = applications.filter((a) => a.status === "Shortlisted").length;
    const interviews = applications.filter((a) => a.status === "Interview Scheduled").length;

    if (q.includes("how does") || q.includes("growthweave") || q.includes("work") || q.includes("portal")) {
      return "GrowthWeave connects 4 portals: Students (discovery, exams & jobs), Colleges (question banks & placements), Recruiters (hiring pipelines), and Admins (verification & analytics). Use Login in the header to explore.";
    }
    if (q.includes("readiness") || q.includes("score") || q.includes("progress")) {
      return `Your average assessment score is ${currentStudent.averageScore}% across ${currentStudent.assessmentsTaken} tests, with ${currentStudent.profileCompletion}% profile completion. Adding one more cloud or SQL certification can push you past 95%!`;
    }
    if (q.includes("college") || q.includes("b.tech") || q.includes("mba")) {
      const top = colleges.slice(0, 3).map((c) => `${c.shortName} (${c.placementRate}% placed)`).join(", ");
      return `Based on verified placement data, top matches include: ${top}. Visit the Colleges directory to filter by state, district, and full course catalog.`;
    }
    if (q.includes("job") || q.includes("apply") || q.includes("role")) {
      const sample = activeJobs.slice(0, 2).map((j) => `${j.title} at ${j.companyName} (₹${j.salaryMinLPA}–${j.salaryMaxLPA}L)`).join("; ");
      return `There are currently ${activeJobs.length} active openings. Top highlights: ${sample}.`;
    }
    if (q.includes("mcq") || q.includes("question") || q.includes("exam") || q.includes("prepare")) {
      return `There are ${questions.length} questions in the bank across ${assessments.length} assessments. Tip: practice timed mock sets first, flag uncertain items for review, and focus on SQL indexing, React state, and aptitude speed.`;
    }
    if (q.includes("pipeline") || q.includes("candidate") || q.includes("interview") || q.includes("shortlist")) {
      return `Your hiring pipeline currently has ${applications.length} total applications: ${shortlisted} shortlisted and ${interviews} interviews scheduled across ${activeJobs.length} active roles. Always review portfolios directly before final selection.`;
    }
    if (q.includes("placement")) {
      return `Institutional placement overview shows 78% average placement rate across core departments, with ${companies.filter((c) => c.verified).length} verified employers actively hiring.`;
    }
    if (q.includes("verif") || q.includes("queue") || q.includes("pending")) {
      return `Current verification queue: ${pendingColleges} pending college(s) and ${pendingCompanies} pending company(ies). Open Admin → Verification to approve or reject records.`;
    }
    if (q.includes("stat") || q.includes("ecosystem") || q.includes("summary") || q.includes("taxonomy") || q.includes("categor")) {
      return `Ecosystem snapshot: ${colleges.length} colleges, ${companies.length} companies, ${jobs.length} jobs, ${assessments.length} assessments, and ${categories.length} taxonomy categories configured.`;
    }
    if (q.includes("security")) {
      return `Security checklist: Dedicated role login portals are active (/auth/login, /auth/college/login, /auth/recruiter/login, /auth/admin/login), Nginx security headers are enabled, and JWT + RBAC endpoints are stubbed in services/endpoints.ts for Django.`;
    }
    return `Here's a quick demo insight based on your workspace: ${colleges.length} verified/pending colleges, ${activeJobs.length} active jobs, and ${assessments.length} assessments are live. Note: I'm a simulated prototype assistant — live LLM responses will connect via backend APIs in production.`;
  };

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || typing) return;
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: "user",
      text: trimmed,
      time: nowLabel(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setTyping(true);
    window.setTimeout(() => {
      const reply: ChatMessage = {
        id: `a-${Date.now()}`,
        sender: "ai",
        text: generateReply(trimmed),
        time: nowLabel(),
      };
      setMessages((prev) => [...prev, reply]);
      setTyping(false);
    }, 650);
  };

  const resetChat = () => {
    setMessages((prev) => prev.slice(0, 1));
    setTyping(false);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {/* Chat Drawer */}
      {open && (
        <div className="flex h-[460px] w-[min(360px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl animate-page-enter">
          {/* Header */}
          <div className="flex items-center justify-between bg-gradient-to-r from-blue-700 to-teal-600 px-4 py-3 text-white">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/20 backdrop-blur">
                <Bot className="h-4 w-4" />
              </div>
              <div className="leading-tight">
                <p className="flex items-center gap-1.5 text-sm font-bold">
                  GrowthWeave AI
                  <Badge className="border-white/30 bg-white/20 px-1.5 py-0 text-[9px] text-white">
                    Demo
                  </Badge>
                </p>
                <p className="text-[11px] text-blue-100">Smart Assistant Preview</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={resetChat}
                className="rounded-lg p-1.5 text-white/80 hover:bg-white/15 hover:text-white"
                aria-label="Reset conversation"
                title="Reset chat"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg p-1.5 text-white/80 hover:bg-white/15 hover:text-white"
                aria-label="Close AI Assistant"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-3 overflow-y-auto bg-slate-50/70 p-3.5">
            {messages.map((m) => (
              <div
                key={m.id}
                className={cn(
                  "flex items-end gap-2",
                  m.sender === "user" ? "justify-end" : "justify-start"
                )}
              >
                {m.sender === "ai" && (
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-700">
                    <Sparkles className="h-3 w-3" />
                  </div>
                )}
                <div
                  className={cn(
                    "max-w-[82%] rounded-2xl px-3.5 py-2 text-xs leading-relaxed shadow-sm",
                    m.sender === "user"
                      ? "rounded-br-sm bg-blue-700 text-white"
                      : "rounded-bl-sm border border-slate-200 bg-white text-slate-700"
                  )}
                >
                  <p>{m.text}</p>
                  <p
                    className={cn(
                      "mt-1 text-[10px]",
                      m.sender === "user" ? "text-blue-200" : "text-slate-400"
                    )}
                  >
                    {m.time}
                  </p>
                </div>
                {m.sender === "user" && (
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-200 text-slate-700">
                    <User className="h-3 w-3" />
                  </div>
                )}
              </div>
            ))}

            {typing && (
              <div className="flex items-center gap-2">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-700">
                  <Sparkles className="h-3 w-3" />
                </div>
                <div className="flex items-center gap-1 rounded-2xl rounded-bl-sm border border-slate-200 bg-white px-3.5 py-2.5 shadow-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-bounce" />
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-bounce [animation-delay:120ms]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-bounce [animation-delay:240ms]" />
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Quick Prompt Chips */}
          <div className="flex gap-1.5 overflow-x-auto border-t border-slate-100 bg-white px-3 py-2">
            {ROLE_PROMPTS[role].map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => sendMessage(chip)}
                className="whitespace-nowrap rounded-full border border-blue-200 bg-blue-50 px-2.5 py-1 text-[11px] font-medium text-blue-700 hover:bg-blue-100"
              >
                {chip}
              </button>
            ))}
          </div>

          {/* Composer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex items-center gap-2 border-t border-slate-200 bg-white p-2.5"
          >
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask GrowthWeave AI..."
              className="h-9 text-xs"
            />
            <Button type="submit" size="icon" className="h-9 w-9 shrink-0" disabled={!input.trim() || typing} aria-label="Send message">
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      )}

      {/* Floating Toggle Button (compact icon FAB on mobile, pill on desktop) */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close AI Assistant" : "Open GrowthWeave AI Assistant"}
        className="group flex h-12 w-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-700 to-teal-600 text-white shadow-lg shadow-blue-900/25 transition hover:-translate-y-0.5 hover:shadow-xl sm:h-auto sm:w-auto sm:px-4 sm:py-3"
      >
        {open ? <X className="h-5 w-5 sm:h-4 sm:w-4" /> : <Sparkles className="h-5 w-5 sm:h-4 sm:w-4" />}
        <span className="hidden text-xs font-bold tracking-wide sm:inline">
          {open ? "Close AI" : "Ask AI Assistant"}
        </span>
      </button>
    </div>
  );
}
