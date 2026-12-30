"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUpRight, Pause, Play, RotateCcw, Sparkles, PhoneCall } from "lucide-react";
import { Input } from "@/components/ui/input";
import { KineticButton } from "@/components/shared/kinetic-button";
import { cn } from "@/lib/utils";

const STORY_BUBBLES = [
  {
    id: 1,
    text: "Looking for B.Tech CSE in Assam?",
    sub: "Student Query",
    variant: "white" as const,
    pos: "top-[10%] left-[1%] xl:left-[3%]",
  },
  {
    id: 2,
    text: "Top match: IIT Guwahati & GU",
    sub: "Verified Discovery",
    variant: "blue" as const,
    pos: "top-[28%] right-[0%] xl:right-[2%]",
  },
  {
    id: 3,
    text: "Placement Test: 88% scored!",
    sub: "Assessment Centre",
    variant: "white" as const,
    pos: "top-[50%] left-[1%] xl:left-[3%]",
  },
  {
    id: 4,
    text: "Shortlisted · Full-Stack Engineer",
    sub: "Recruiter Pipeline",
    variant: "blue" as const,
    pos: "bottom-[22%] right-[1%] xl:right-[2%]",
  },
  {
    id: 5,
    text: "Offer confirmed · ₹8.5 LPA",
    sub: "Campus Placement",
    variant: "emerald" as const,
    pos: "bottom-[7%] left-[8%] xl:left-[12%]",
  },
];

const FEATURED_PARTNERS = [
  { name: "IIT Guwahati", short: "IITG", href: "/colleges/col-iit-guwahati" },
  { name: "Gauhati Univ.", short: "GU", href: "/colleges/col-gauhati-univ" },
  { name: "Tezpur Univ.", short: "TU", href: "/colleges/col-tezpur-univ" },
  { name: "NIT Silchar", short: "NITS", href: "/colleges/col-nit-silchar" },
];

export function HeroSaas({ onOpenCounselling }: { onOpenCounselling: () => void }) {
  const router = useRouter();
  const [searchTarget, setSearchTarget] = useState<"colleges" | "jobs">("colleges");
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleBubbleStep, setVisibleBubbleStep] = useState(3);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const interval = window.setInterval(() => {
      setVisibleBubbleStep((prev) => (prev >= 6 ? 0 : prev + 1));
    }, 1850);
    return () => window.clearInterval(interval);
  }, [playing]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = encodeURIComponent(searchQuery.trim());
    router.push(`/${searchTarget}${q ? `?q=${q}` : ""}`);
  };

  return (
    <section className="relative flex min-h-[calc(100vh-76px)] w-full flex-col justify-between overflow-hidden bg-[#060B1B] text-white">
      {/* Ambient edge-to-edge glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-0 h-[720px] w-[900px] rounded-full bg-[radial-gradient(circle_at_center,rgba(29,78,216,0.44),rgba(15,39,102,0.18)_45%,transparent_72%)] blur-2xl animate-orb-glow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 bottom-10 h-[440px] w-[560px] rounded-full bg-[radial-gradient(circle_at_center,rgba(13,148,136,0.18),transparent_65%)] blur-2xl"
      />

      {/* Full-width Hero Main Area */}
      <div className="relative mx-auto flex w-full max-w-[1680px] flex-1 items-center px-5 py-10 sm:px-8 lg:px-14 xl:px-20">
        <div className="grid w-full items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* LEFT */}
          <div className="space-y-7 lg:col-span-5 xl:col-span-5 animate-fade-up">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-[11px] font-semibold text-blue-200 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-teal-400 animate-pulse" />
              Aajori Private Limited · Full-Screen Education Ecosystem
            </div>

            <h1 className="text-[2.7rem] font-semibold leading-[1.04] tracking-[-0.032em] text-white sm:text-[3.5rem] xl:text-[4.15rem]">
              Find Your College.
              <br />
              Master Your Exams.
              <br />
              <span className="bg-gradient-to-r from-blue-300 via-sky-200 to-teal-300 bg-clip-text text-transparent">
                Launch Your Career.
              </span>
            </h1>

            <p className="max-w-lg text-[15px] leading-relaxed text-slate-300/90 sm:text-base">
              One connected platform where students discover verified colleges, practice live
              assessments, and get matched with recruiters—built for Assam, Northeast India &amp;
              beyond.
            </p>

            {/* Sleek Pill Search Input + Sculpted Kinetic Button */}
            <form
              onSubmit={handleSearch}
              className="flex max-w-xl flex-col gap-2.5 sm:flex-row sm:items-center"
            >
              <div className="flex flex-1 items-center gap-2.5 rounded-full border border-white/15 bg-[#0B1020]/90 pl-3 pr-4 py-1 shadow-inner backdrop-blur transition focus-within:border-blue-400/70 focus-within:ring-2 focus-within:ring-blue-500/25">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10">
                  <Sparkles className="h-4 w-4 text-teal-300" />
                </span>
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    searchTarget === "colleges"
                      ? "Search IIT Guwahati, B.Tech, MBA..."
                      : "Search engineer, analyst, Guwahati..."
                  }
                  className="h-10 border-0 bg-transparent px-0 text-sm text-white placeholder:text-slate-400 focus-visible:ring-0 shadow-none"
                />
              </div>
              <KineticButton type="submit" tone="primary" size="lg">
                Explore Now
              </KineticButton>
            </form>

            {/* Modern tactile micro-pills */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <button
                type="button"
                onClick={() => setSearchTarget("colleges")}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 font-semibold transition-all",
                  searchTarget === "colleges"
                    ? "border-blue-400/70 bg-blue-500/25 text-white shadow-[0_0_16px_-4px_rgba(46,139,255,0.6)]"
                    : "border-white/12 bg-white/[0.03] text-slate-300 hover:border-white/30 hover:text-white"
                )}
              >
                Colleges
              </button>
              <button
                type="button"
                onClick={() => setSearchTarget("jobs")}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 font-semibold transition-all",
                  searchTarget === "jobs"
                    ? "border-blue-400/70 bg-blue-500/25 text-white shadow-[0_0_16px_-4px_rgba(46,139,255,0.6)]"
                    : "border-white/12 bg-white/[0.03] text-slate-300 hover:border-white/30 hover:text-white"
                )}
              >
                Jobs &amp; Internships
              </button>
              <button
                type="button"
                onClick={onOpenCounselling}
                className="inline-flex items-center gap-1.5 rounded-full border border-teal-400/35 bg-teal-500/15 px-3.5 py-1.5 font-semibold text-teal-200 transition hover:bg-teal-500/25"
              >
                <PhoneCall className="h-3.5 w-3.5" /> Counselling
              </button>
              <Link
                href="/student/assessments/asm-1"
                className="inline-flex items-center gap-1 px-2 py-1 font-semibold text-blue-300 transition hover:text-white"
              >
                Live Demo Exam <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* RIGHT — Larger Full-Scale 3D Education Machine */}
          <div className="relative lg:col-span-7 xl:col-span-7">
            <div className="relative mx-auto aspect-[4/3] w-full max-w-[820px]">
              <div className="relative h-full w-full animate-float-slow">
                <img
                  src="/images/hero-edu-machine.jpg"
                  alt="Interactive Education to Career Pipeline Sculpture"
                  className="h-full w-full object-cover object-center mix-blend-lighten select-none"
                  style={{
                    maskImage:
                      "radial-gradient(ellipse 86% 86% at 54% 50%, black 60%, transparent 100%)",
                    WebkitMaskImage:
                      "radial-gradient(ellipse 86% 86% at 54% 50%, black 60%, transparent 100%)",
                  }}
                />
              </div>

              {/* Animated Story Bubbles */}
              {STORY_BUBBLES.map((bubble) => {
                const isVisible = visibleBubbleStep >= bubble.id && visibleBubbleStep <= 5;
                if (!isVisible) return null;
                return (
                  <div
                    key={`${bubble.id}-${visibleBubbleStep === 0 ? "r" : "a"}`}
                    className={cn(
                      "hidden sm:flex absolute z-20 flex-col rounded-2xl px-4 py-2.5 shadow-2xl animate-bubble-pop max-w-[230px] border backdrop-blur-md",
                      bubble.pos,
                      bubble.variant === "white" &&
                        "bg-white/95 text-slate-900 border-white/60 shadow-slate-950/35",
                      bubble.variant === "blue" &&
                        "bg-[#2E8BFF]/95 text-white border-blue-300/40 shadow-blue-950/50",
                      bubble.variant === "emerald" &&
                        "bg-white/95 text-slate-900 border-emerald-300/70 shadow-emerald-950/40"
                    )}
                  >
                    <span
                      className={cn(
                        "text-[9.5px] font-bold uppercase tracking-wider",
                        bubble.variant === "blue"
                          ? "text-blue-100"
                          : bubble.variant === "emerald"
                            ? "text-emerald-600"
                            : "text-slate-400"
                      )}
                    >
                      {bubble.sub}
                    </span>
                    <span className="mt-0.5 text-[12.5px] font-semibold leading-snug">
                      {bubble.text}
                    </span>
                  </div>
                );
              })}

              {/* Compact Playback Controls */}
              <div className="absolute bottom-3 right-3 z-30 flex items-center gap-1.5 rounded-full border border-white/15 bg-[#060B1B]/75 px-2 py-1 backdrop-blur">
                <button
                  type="button"
                  onClick={() => setPlaying((p) => !p)}
                  aria-label={playing ? "Pause animation" : "Play animation"}
                  className="flex h-7 w-7 items-center justify-center rounded-full text-slate-200 transition hover:bg-white/15 hover:text-white"
                >
                  {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setVisibleBubbleStep(1);
                    setPlaying(true);
                  }}
                  aria-label="Replay journey animation"
                  className="flex h-7 w-7 items-center justify-center rounded-full text-slate-200 transition hover:bg-white/15 hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Full-Width Social Proof Dock */}
      <div className="relative mx-auto w-full max-w-[1680px] px-5 pb-6 sm:px-8 lg:px-14 xl:px-20">
        <div className="rounded-2xl border border-white/10 bg-[#141926]/85 p-4 backdrop-blur-md sm:p-5">
          <div className="grid items-center gap-5 lg:grid-cols-12">
            <div className="space-y-1.5 lg:col-span-4">
              <p className="text-2xl font-light italic tracking-tight text-white">
                &ldquo;Transformative&rdquo;
              </p>
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-teal-500 text-xs font-bold text-white">
                  PB
                </div>
                <div className="leading-tight">
                  <p className="text-xs font-semibold text-white">Dr. Pranjal Bezbaruah</p>
                  <p className="text-[11px] text-slate-400">
                    Placement Cell · Gauhati University (Demo)
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:col-span-8">
              {FEATURED_PARTNERS.map((partner) => (
                <Link
                  key={partner.name}
                  href={partner.href}
                  className="group flex h-14 flex-col items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 text-center transition-all hover:border-blue-400/50 hover:bg-white/[0.08]"
                >
                  <span className="text-sm font-bold tracking-tight text-white/90 group-hover:text-white">
                    {partner.name}
                  </span>
                  <span className="text-[10px] font-medium uppercase tracking-widest text-slate-400 group-hover:text-teal-300">
                    {partner.short} · Verified
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
