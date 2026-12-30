"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight, MapPin, PhoneCall, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { KineticButton } from "@/components/shared/kinetic-button";
import { cn } from "@/lib/utils";

const HERO_SLIDES = [
  {
    image: "/images/hero-campus-1.jpg",
    campusName: "IIT Guwahati · Assam",
    collegeId: "col-iit-guwahati",
    eyebrow: "Assam & Northeast India's Premier Education Ecosystem",
    headline: "Find Over 85+ Verified Colleges & Launch Your Career",
    subheadline:
      "Compare courses, fees, placements, and rankings — then take skill assessments and apply directly to top recruiters.",
  },
  {
    image: "/images/hero-campus-2.jpg",
    campusName: "Innovation Library & Assessment Hub",
    collegeId: "col-nit-silchar",
    eyebrow: "Unified Discovery · Assessments · Placements",
    headline: "One Platform for Students, Colleges & Hiring Teams",
    subheadline:
      "Move seamlessly from discovering the right degree to practicing MCQ assessments and getting shortlisted by verified employers.",
  },
  {
    image: "/images/hero-campus-3.jpg",
    campusName: "Tezpur University · Sonitpur",
    collegeId: "col-tezpur-univ",
    eyebrow: "Trusted Institutional Network",
    headline: "Explore Engineering, MBA, Sciences & Emerging Tech",
    subheadline:
      "Discover verified academic programs, admission timelines, campus facilities, and verified placement insights across the region.",
  },
  {
    image: "/images/hero-campus-4.jpg",
    campusName: "Gauhati University · Jalukbari",
    collegeId: "col-gauhati-univ",
    eyebrow: "Heritage Meets Digital Governance",
    headline: "Empowering Placements Across Northeast India",
    subheadline:
      "Built by Aajori Private Limited to connect colleges, students, recruiters, and administrators inside one modern platform.",
  },
];

export function HeroCampus({ onOpenCounselling }: { onOpenCounselling: () => void }) {
  const router = useRouter();
  const [slideIndex, setSlideIndex] = useState(0);
  const [searchTarget, setSearchTarget] = useState<"colleges" | "jobs">("colleges");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[slideIndex];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = encodeURIComponent(searchQuery.trim());
    router.push(`/${searchTarget}${q ? `?q=${q}` : ""}`);
  };

  return (
    <section className="relative flex min-h-[540px] lg:min-h-[600px] w-full items-center justify-center overflow-hidden bg-slate-900">
      {HERO_SLIDES.map((slide, idx) => (
        <img
          key={slide.image}
          src={slide.image}
          alt={slide.campusName}
          className={cn(
            "absolute inset-0 h-full w-full object-cover transition-all duration-1000 ease-in-out",
            idx === slideIndex ? "opacity-100 scale-100" : "opacity-0 scale-[1.04]"
          )}
        />
      ))}

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-slate-950/65 via-slate-950/50 to-slate-950/80"
      />

      {/* Side Carousel Controls */}
      <button
        type="button"
        onClick={() =>
          setSlideIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
        }
        aria-label="Previous slide"
        className="absolute left-5 top-1/2 z-20 hidden -translate-y-1/2 rounded-full border border-white/25 bg-slate-950/45 p-3 text-white backdrop-blur transition hover:scale-105 hover:bg-slate-950/75 md:flex"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        onClick={() => setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length)}
        aria-label="Next slide"
        className="absolute right-5 top-1/2 z-20 hidden -translate-y-1/2 rounded-full border border-white/25 bg-slate-950/45 p-3 text-white backdrop-blur transition hover:scale-105 hover:bg-slate-950/75 md:flex"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Center Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center justify-center px-4 pt-12 pb-20 text-center sm:px-8 sm:py-16">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/12 px-3.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md sm:mb-4 sm:px-4 sm:py-1.5 sm:text-xs">
          <span className="h-1.5 w-1.5 rounded-full bg-teal-400 animate-pulse" />
          {currentSlide.eyebrow}
        </div>

        <h1 className="max-w-4xl text-3xl font-extrabold leading-tight tracking-tight text-white drop-shadow-sm sm:text-5xl lg:text-6xl lg:leading-[1.08]">
          {currentSlide.headline}
        </h1>

        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-200 sm:mt-4 sm:text-lg">
          {currentSlide.subheadline}
        </p>

        {/* Elevated Search Bar (clean card on mobile, pill on desktop) */}
        <form
          onSubmit={handleSearch}
          className="mt-6 flex w-full max-w-3xl flex-col gap-2.5 rounded-2xl bg-white p-3 shadow-2xl shadow-slate-950/45 sm:mt-8 sm:flex-row sm:items-center sm:gap-2 sm:rounded-full sm:p-2"
        >
          <div className="grid w-full shrink-0 grid-cols-2 rounded-xl bg-slate-100 p-1 sm:flex sm:w-auto sm:rounded-full">
            <button
              type="button"
              onClick={() => setSearchTarget("colleges")}
              className={cn(
                "rounded-lg px-4 py-2 text-xs font-bold transition-all sm:rounded-full",
                searchTarget === "colleges"
                  ? "bg-gradient-to-b from-[#2E8BFF] to-[#1D4ED8] text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              )}
            >
              Colleges
            </button>
            <button
              type="button"
              onClick={() => setSearchTarget("jobs")}
              className={cn(
                "rounded-lg px-4 py-2 text-xs font-bold transition-all sm:rounded-full",
                searchTarget === "jobs"
                  ? "bg-gradient-to-b from-[#2E8BFF] to-[#1D4ED8] text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              )}
            >
              Jobs
            </button>
          </div>

          <div className="relative flex-1 rounded-xl border border-slate-200 bg-slate-50/70 sm:border-0 sm:bg-transparent">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                searchTarget === "colleges"
                  ? "Search colleges, courses, cities..."
                  : "Search jobs, skills, Guwahati..."
              }
              className="h-11 border-0 bg-transparent pl-9 text-sm text-slate-900 shadow-none placeholder:text-slate-400 focus-visible:ring-0"
            />
          </div>

          <KineticButton type="submit" tone="primary" size="md" className="w-full justify-center sm:w-auto">
            Search
          </KineticButton>
        </form>

        {/* Trending & Counselling Row */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs">
          <span className="hidden font-medium text-slate-200 sm:inline">Trending:</span>
          {["IIT Guwahati", "Gauhati University", "B.Tech CSE", "MBA"].map((term) => (
            <Link
              key={term}
              href={`/colleges?q=${encodeURIComponent(term)}`}
              className="rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 font-medium text-white backdrop-blur transition hover:bg-white/22"
            >
              {term}
            </Link>
          ))}
          <button
            type="button"
            onClick={onOpenCounselling}
            className="ml-1 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-b from-teal-400 to-teal-700 px-5 py-2 font-bold text-white shadow-[0_8px_22px_-4px_rgba(13,148,136,0.7),inset_0_1px_0_rgba(255,255,255,0.3)] transition hover:-translate-y-[1px]"
          >
            <PhoneCall className="h-3.5 w-3.5" /> Need Counselling?
          </button>
        </div>
      </div>

      {/* Bottom Edge Campus Credit + Dots */}
      <div className="absolute inset-x-0 bottom-0 z-10 mx-auto flex w-full max-w-[1680px] items-center justify-between px-5 pb-6 sm:px-8 lg:px-14 xl:px-20">
        <div className="flex items-center gap-2">
          {HERO_SLIDES.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => setSlideIndex(i)}
              className={cn(
                "h-2 rounded-full transition-all",
                i === slideIndex ? "w-8 bg-teal-400" : "w-2 bg-white/45 hover:bg-white/80"
              )}
            />
          ))}
        </div>

        <div className="hidden items-center gap-3 text-xs text-white/95 sm:flex">
          <Link
            href={`/colleges/${currentSlide.collegeId}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-slate-950/55 px-3.5 py-1.5 backdrop-blur transition hover:bg-slate-950/80"
          >
            <MapPin className="h-3.5 w-3.5 text-teal-400" />
            <span className="underline underline-offset-2">{currentSlide.campusName}</span>
          </Link>
          <span className="rounded-full bg-slate-950/55 px-3 py-1.5 font-semibold backdrop-blur">
            {slideIndex + 1} / {HERO_SLIDES.length}
          </span>
        </div>
      </div>
    </section>
  );
}
