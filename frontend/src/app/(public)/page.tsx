"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Award,
  BarChart3,
  Bookmark,
  BookmarkCheck,
  BookOpen,
  Briefcase,
  Building2,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Clock,
  Cpu,
  FileText,
  FlaskConical,
  GraduationCap,
  Layers,
  MapPin,
  Palette,
  Scale,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { CounsellingDialog } from "@/components/shared/counselling-dialog";
import { KineticButton } from "@/components/shared/kinetic-button";
import { Reveal } from "@/components/shared/reveal";
import { useDesignSample } from "@/components/shared/design-sample-context";
import { HeroSaas } from "@/components/home/hero-saas";
import { HeroCampus } from "@/components/home/hero-campus";
import { useDemoStore } from "@/services/demo-store";
import { getCollegeImage } from "@/lib/college-images";
import { cn, formatDate } from "@/lib/utils";

const STUDY_GOALS = [
  {
    id: "engineering",
    title: "Engineering",
    count: "42 Colleges",
    icon: Cpu,
    accent: "text-blue-700 bg-blue-50 border-blue-100",
    links: [
      { label: "BE / B.Tech", query: "B.Tech" },
      { label: "ME / M.Tech", query: "M.Tech" },
      { label: "Computer Science", query: "Computer" },
    ],
  },
  {
    id: "management",
    title: "Management",
    count: "31 Colleges",
    icon: BarChart3,
    accent: "text-teal-700 bg-teal-50 border-teal-100",
    links: [
      { label: "MBA / PGDM", query: "MBA" },
      { label: "BBA / BMS", query: "BBA" },
      { label: "Operations & Analytics", query: "Management" },
    ],
  },
  {
    id: "it",
    title: "Computer Apps",
    count: "36 Colleges",
    icon: Layers,
    accent: "text-sky-700 bg-sky-50 border-sky-100",
    links: [
      { label: "BCA", query: "BCA" },
      { label: "MCA", query: "MCA" },
      { label: "Data Science & AI", query: "Data Science" },
    ],
  },
  {
    id: "science",
    title: "Sciences",
    count: "28 Colleges",
    icon: FlaskConical,
    accent: "text-indigo-700 bg-indigo-50 border-indigo-100",
    links: [
      { label: "B.Sc Physics & IT", query: "B.Sc" },
      { label: "M.Sc Biotechnology", query: "M.Sc" },
      { label: "Environmental Science", query: "Science" },
    ],
  },
  {
    id: "medical",
    title: "Pharmacy & Health",
    count: "15 Colleges",
    icon: Stethoscope,
    accent: "text-emerald-700 bg-emerald-50 border-emerald-100",
    links: [
      { label: "B.Pharm", query: "Pharm" },
      { label: "B.Sc Nursing", query: "Nursing" },
      { label: "Allied Health", query: "Health" },
    ],
  },
  {
    id: "arts",
    title: "Arts & Design",
    count: "24 Colleges",
    icon: Palette,
    accent: "text-amber-700 bg-amber-50 border-amber-100",
    links: [
      { label: "B.Des / Design", query: "Design" },
      { label: "B.A Economics", query: "Economics" },
      { label: "Mass Communication", query: "Mass" },
    ],
  },
  {
    id: "law",
    title: "Law & Policy",
    count: "11 Colleges",
    icon: Scale,
    accent: "text-slate-700 bg-slate-100 border-slate-200",
    links: [
      { label: "LL.B", query: "LL.B" },
      { label: "BA LL.B", query: "Law" },
      { label: "Public Policy", query: "University" },
    ],
  },
];

const DESTINATIONS = [
  { city: "Guwahati", state: "Assam", count: "28 Institutions", image: "/images/hero-campus-1.jpg" },
  { city: "Tezpur", state: "Assam", count: "12 Institutions", image: "/images/hero-campus-3.jpg" },
  { city: "Silchar", state: "Assam", count: "10 Institutions", image: "/images/hero-campus-2.jpg" },
  { city: "Jorhat", state: "Assam", count: "9 Institutions", image: "/images/hero-campus-4.jpg" },
  { city: "Shillong", state: "Meghalaya", count: "14 Institutions", image: "/images/hero-campus-1.jpg" },
];

type EcosystemRole = "student" | "college" | "recruiter" | "admin";

const ECOSYSTEM_TABS: {
  id: EcosystemRole;
  label: string;
  tagline: string;
  icon: React.ComponentType<{ className?: string }>;
  href: string;
  bullets: string[];
}[] = [
  {
    id: "student",
    label: "Student Portal",
    tagline: "Discover colleges, take timed exams & track job offers from one desk.",
    icon: GraduationCap,
    href: "/student",
    bullets: [
      "Save & compare shortlisted institutions across Assam & NE India",
      "Attempt interactive MCQ exams with palette, timer & instant review",
      "Apply to verified jobs and monitor interview statuses live",
      "Preview responsible AI career guidance & skill-gap insights",
    ],
  },
  {
    id: "college",
    label: "College Management",
    tagline: "Digitize students, question banks, exams & placement reporting.",
    icon: Building2,
    href: "/college",
    bullets: [
      "Maintain verified college profile, courses & campus facilities",
      "Search student records, CGPA & assessment performance",
      "Build question banks & review AI-drafted questions before publishing",
      "Coordinate recruiter drives & track department placement rates",
    ],
  },
  {
    id: "recruiter",
    label: "Company & Recruiter",
    tagline: "Publish openings, screen applicants & shortlist campus-ready talent.",
    icon: Briefcase,
    href: "/recruiter",
    bullets: [
      "Post jobs with eligibility criteria, skills, salary range & deadlines",
      "Filter applicants and move candidates across hiring stages",
      "Review simulated skill-match scores — humans make every decision",
      "Manage employer branding and multi-campus hiring drives",
    ],
  },
  {
    id: "admin",
    label: "Super Administrator",
    tagline: "Govern verification queues, users, RBAC & platform analytics.",
    icon: ShieldCheck,
    href: "/admin",
    bullets: [
      "Approve or reject pending college & company registrations",
      "Oversee students, institutions, recruiters & admin accounts",
      "Manage course, academic, job & assessment categories",
      "Inspect growth trends, placement analytics & system settings",
    ],
  },
];

const WORKFLOW_STEPS = [
  {
    step: "01",
    icon: Building2,
    title: "Discover & Shortlist",
    desc: "Compare verified colleges, courses, fees & placements across Assam and Northeast India.",
  },
  {
    step: "02",
    icon: ClipboardCheck,
    title: "Assess & Validate",
    desc: "Attempt structured readiness tests with timer, palette & instant answer explanations.",
  },
  {
    step: "03",
    icon: Target,
    title: "Match & Apply",
    desc: "Connect directly with verified companies hiring freshers, trainees & interns.",
  },
  {
    step: "04",
    icon: TrendingUp,
    title: "Place & Measure",
    desc: "Track real-time offers, department placement rates & ecosystem analytics.",
  },
];

export default function HomePage() {
  const { colleges, jobs, assessments, savedCollegeIds, toggleSaveCollege } = useDemoStore();
  const { sample } = useDesignSample();

  const [collegeFilterTab, setCollegeFilterTab] = useState("All");
  const [ecosystemRole, setEcosystemRole] = useState<EcosystemRole>("student");
  const [counsellingOpen, setCounsellingOpen] = useState(false);

  const studyGoalScrollRef = useRef<HTMLDivElement | null>(null);

  const scrollGoals = (dir: "left" | "right") => {
    studyGoalScrollRef.current?.scrollBy({
      left: dir === "left" ? -320 : 320,
      behavior: "smooth",
    });
  };

  const filteredTopColleges = colleges
    .filter((c) => {
      if (collegeFilterTab === "All") return true;
      if (collegeFilterTab === "Assam" || collegeFilterTab === "Meghalaya") {
        return c.state === collegeFilterTab;
      }
      return c.type === collegeFilterTab;
    })
    .slice(0, 4);

  const activeJobs = jobs.filter((j) => j.status === "Active").slice(0, 4);
  const activeTab = ECOSYSTEM_TABS.find((t) => t.id === ecosystemRole)!;

  return (
    <div className="w-full overflow-x-clip bg-slate-50/60">
      {/* =================================================================== */}
      {/* 1. ACTIVE FULL-SCREEN HERO SAMPLE                                   */}
      {/* =================================================================== */}
      {sample === "saas" ? (
        <HeroSaas onOpenCounselling={() => setCounsellingOpen(true)} />
      ) : (
        <HeroCampus onOpenCounselling={() => setCounsellingOpen(true)} />
      )}

      {/* =================================================================== */}
      {/* 2. SELECT YOUR STUDY GOAL (Full-Width Horizontal Carousel)          */}
      {/* =================================================================== */}
      <section className="w-full border-b border-slate-200 bg-white">
        <div className="mx-auto w-full max-w-[1680px] px-5 py-16 sm:px-8 lg:px-14 xl:px-20">
          <Reveal>
            <div className="mb-8 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-teal-700">
                  Start Discovery
                </p>
                <h2 className="mt-1 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                  Select Your Study Goal
                </h2>
              </div>
              <div className="hidden items-center gap-2 sm:flex">
                <button
                  type="button"
                  onClick={() => scrollGoals("left")}
                  aria-label="Scroll study goals left"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:-translate-y-[1px] hover:border-blue-300 hover:text-blue-700 hover:shadow-md"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollGoals("right")}
                  aria-label="Scroll study goals right"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:-translate-y-[1px] hover:border-blue-300 hover:text-blue-700 hover:shadow-md"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </Reveal>

          <div
            ref={studyGoalScrollRef}
            className="flex gap-4 overflow-x-auto pb-3 scroll-smooth snap-x scrollbar-thin"
          >
            {STUDY_GOALS.map((goal, idx) => {
              const Icon = goal.icon;
              return (
                <Reveal key={goal.id} delay={idx * 45} className="snap-start shrink-0">
                  <div className="w-[258px] rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg">
                    <div className="flex items-center gap-3 pb-4">
                      <div
                        className={cn(
                          "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border",
                          goal.accent
                        )}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-slate-900">{goal.title}</h3>
                        <p className="text-xs font-medium text-slate-500">{goal.count}</p>
                      </div>
                    </div>
                    <ul className="divide-y divide-slate-100 border-t border-slate-100">
                      {goal.links.map((lk) => (
                        <li key={lk.label}>
                          <Link
                            href={`/colleges?q=${encodeURIComponent(lk.query)}`}
                            className="group flex items-center justify-between py-2.5 text-sm font-medium text-slate-600 transition-colors hover:text-blue-700"
                          >
                            <span>{lk.label}</span>
                            <ChevronRight className="h-3.5 w-3.5 text-slate-300 transition-transform group-hover:translate-x-1 group-hover:text-blue-600" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 3. FEATURED COLLEGES WITH REAL CAMPUS PHOTOGRAPHY                   */}
      {/* =================================================================== */}
      <section className="mx-auto w-full max-w-[1680px] px-5 py-16 sm:px-8 lg:px-14 xl:px-20">
        <Reveal>
          <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                Top Institutions
              </p>
              <h2 className="mt-1 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Featured Colleges &amp; Universities
              </h2>
              <p className="mt-1 text-sm text-slate-600 sm:text-base">
                Verified institutions across Assam and Northeast India with placement highlights.
              </p>
            </div>
            <KineticButton href="/colleges" tone="light" size="md">
              View All {colleges.length} Colleges
            </KineticButton>
          </div>

          <div className="mb-7 flex gap-2 overflow-x-auto pb-1 scrollbar-thin">
            {[
              "All",
              "Institute of National Importance",
              "Central University",
              "State University",
              "Government",
              "Assam",
              "Meghalaya",
            ].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setCollegeFilterTab(tab)}
                className={cn(
                  "whitespace-nowrap rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-200 hover:-translate-y-[1px]",
                  collegeFilterTab === tab
                    ? "border-slate-900 bg-gradient-to-b from-slate-800 to-slate-950 text-white shadow-md"
                    : "border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-700"
                )}
              >
                {tab === "All" ? "All Featured" : tab}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {filteredTopColleges.map((college, idx) => {
            const isSaved = savedCollegeIds.includes(college.id);
            const imgSrc = getCollegeImage(college.id, idx);
            return (
              <Reveal key={college.id} delay={idx * 60}>
                <Card className="group flex h-full flex-col overflow-hidden rounded-2xl border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                    <img
                      src={imgSrc}
                      alt={college.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-slate-950/20" />
                    <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
                      {college.verified && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600/95 px-2.5 py-0.5 text-[10px] font-bold text-white shadow">
                          <CheckCircle2 className="h-3 w-3" /> Verified
                        </span>
                      )}
                      {college.nirfRank && (
                        <span className="rounded-full bg-slate-950/75 px-2.5 py-0.5 text-[10px] font-semibold text-white backdrop-blur">
                          {college.nirfRank}
                        </span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleSaveCollege(college.id)}
                      aria-label={isSaved ? "Remove from saved" : "Save college"}
                      className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-slate-700 shadow transition hover:scale-110 hover:text-blue-700"
                    >
                      {isSaved ? (
                        <BookmarkCheck className="h-4 w-4 text-blue-700" />
                      ) : (
                        <Bookmark className="h-4 w-4" />
                      )}
                    </button>
                    <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-white">
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium">
                        <MapPin className="h-3 w-3 text-teal-300" />
                        {college.city}, {college.state}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-slate-950/65 px-2 py-0.5 text-[11px] font-bold backdrop-blur">
                        <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                        {college.rating}
                      </span>
                    </div>
                  </div>
                  <CardContent className="flex flex-1 flex-col p-5">
                    <div className="flex items-start gap-2.5">
                      <div
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold text-white shadow-sm"
                        style={{ backgroundColor: college.accentColor }}
                      >
                        {college.shortName}
                      </div>
                      <div className="min-w-0">
                        <Link
                          href={`/colleges/${college.id}`}
                          className="line-clamp-2 text-sm font-bold leading-snug text-slate-900 hover:text-blue-700"
                        >
                          {college.name}
                        </Link>
                        <p className="text-[11px] text-slate-500">{college.accreditation}</p>
                      </div>
                    </div>
                    <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl bg-slate-50 p-2.5 text-center text-[11px]">
                      <div>
                        <p className="font-bold text-slate-900">{college.placementRate}%</p>
                        <p className="text-slate-500">Placed</p>
                      </div>
                      <div className="border-x border-slate-200">
                        <p className="font-bold text-teal-700">₹{college.averagePackageLPA}L</p>
                        <p className="text-slate-500">Avg Pkg</p>
                      </div>
                      <div>
                        <p className="font-bold text-blue-700">₹{college.highestPackageLPA}L</p>
                        <p className="text-slate-500">Highest</p>
                      </div>
                    </div>
                    <div className="mt-auto pt-4 flex items-center justify-between gap-2">
                      <Button variant="outline" size="sm" className="flex-1" asChild>
                        <Link href={`/colleges/${college.id}`}>Courses</Link>
                      </Button>
                      <KineticButton href={`/colleges/${college.id}`} tone="primary" size="sm" className="flex-1">
                        Details
                      </KineticButton>
                    </div>
                  </CardContent>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* =================================================================== */}
      {/* 4. LIGHT ENTERPRISE 4-PORTAL ECOSYSTEM SHOWCASE                     */}
      {/* =================================================================== */}
      <section className="relative w-full overflow-hidden border-y border-slate-200 bg-white py-16 lg:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-blue-50/80 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-teal-50/80 blur-3xl"
        />
        <div className="relative mx-auto w-full max-w-[1680px] px-5 sm:px-8 lg:px-14 xl:px-20">
          <Reveal>
            <div className="mx-auto mb-10 max-w-2xl text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold text-blue-700">
                <Sparkles className="h-3.5 w-3.5" /> Interactive 4-Portal Ecosystem
              </span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Built for Every Stakeholder in Education
              </h2>
              <p className="mt-2 text-sm text-slate-600 sm:text-base">
                Switch between live portal views to explore how GrowthWeave connects discovery,
                examinations, hiring, and governance.
              </p>
            </div>
          </Reveal>

          <div className="grid items-center gap-8 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 shadow-sm">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <img
                    src="/images/hero-campus-2.jpg"
                    alt="GrowthWeave Connected Education Ecosystem"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-slate-900/10 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 text-white">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-teal-200">
                        Unified Architecture
                      </p>
                      <p className="text-sm font-bold">One Account · Four Connected Portals</p>
                    </div>
                    <Badge className="border-white/30 bg-white/20 text-white backdrop-blur">
                      Demo Live
                    </Badge>
                  </div>
                </div>
                <div className="grid grid-cols-2 divide-x divide-y divide-slate-200 bg-white text-center text-xs">
                  <div className="p-3.5">
                    <p className="font-bold text-slate-900">Students</p>
                    <p className="text-slate-500">Discovery &amp; Exams</p>
                  </div>
                  <div className="p-3.5">
                    <p className="font-bold text-slate-900">Colleges</p>
                    <p className="text-slate-500">Tests &amp; Placements</p>
                  </div>
                  <div className="p-3.5">
                    <p className="font-bold text-slate-900">Recruiters</p>
                    <p className="text-slate-500">Jobs &amp; Shortlisting</p>
                  </div>
                  <div className="p-3.5">
                    <p className="font-bold text-slate-900">Admins</p>
                    <p className="text-slate-500">Trust &amp; Analytics</p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={100} className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-1.5 w-fit">
                {ECOSYSTEM_TABS.map((tab) => {
                  const Icon = tab.icon;
                  const active = ecosystemRole === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setEcosystemRole(tab.id)}
                      className={cn(
                        "flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition-all",
                        active
                          ? "bg-blue-700 text-white shadow-sm"
                          : "text-slate-600 hover:bg-white hover:text-slate-900"
                      )}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {tab.label.replace(" Management", "").replace(" & Recruiter", "")}
                    </button>
                  );
                })}
              </div>

              <div className="rounded-3xl border border-slate-200 bg-slate-50/70 p-6 sm:p-7 space-y-5">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-teal-700">
                    Interactive Demo Workspace
                  </p>
                  <h3 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">{activeTab.label}</h3>
                  <p className="mt-1 text-sm text-slate-600">{activeTab.tagline}</p>
                </div>

                <ul className="grid gap-3 sm:grid-cols-2">
                  {activeTab.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2.5 rounded-2xl border border-slate-200 bg-white p-3.5 text-xs text-slate-700 shadow-sm"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                {ecosystemRole === "student" && (
                  <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="font-medium text-slate-600">Sample Placement Readiness</span>
                      <span className="font-bold text-teal-700">86%</span>
                    </div>
                    <Progress
                      value={86}
                      className="bg-slate-100"
                      indicatorClassName="bg-gradient-to-r from-blue-600 to-teal-500"
                    />
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <KineticButton href={activeTab.href} tone="primary" size="lg">
                    Launch {activeTab.label}
                  </KineticButton>
                  {ecosystemRole === "student" && (
                    <Button variant="outline" size="lg" className="rounded-full" asChild>
                      <Link href="/student/assessments/asm-1">Try Live MCQ Exam</Link>
                    </Button>
                  )}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 5. ACTIVE JOBS & LIVE ASSESSMENTS SPLIT                             */}
      {/* =================================================================== */}
      <section className="mx-auto w-full max-w-[1680px] px-5 py-16 sm:px-8 lg:px-14 xl:px-20">
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="space-y-5 lg:col-span-7">
            <div className="flex items-end justify-between gap-2">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                  Career Portal
                </p>
                <h2 className="mt-1 text-3xl font-extrabold tracking-tight text-slate-900">
                  Active Campus &amp; Fresher Jobs
                </h2>
              </div>
              <Link href="/jobs" className="text-xs font-bold text-blue-700 hover:underline">
                View all jobs →
              </Link>
            </div>
            <div className="grid gap-3.5">
              {activeJobs.map((job) => (
                <Link key={job.id} href={`/jobs/${job.id}`} className="group block">
                  <Card className="rounded-2xl p-5 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-blue-300 group-hover:shadow-md">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-700">
                          {job.title}
                        </h3>
                        <p className="text-xs font-medium text-slate-600">
                          {job.companyName} · {job.location} ({job.workMode})
                        </p>
                      </div>
                      <Badge variant="teal" className="text-[11px]">{job.type}</Badge>
                    </div>
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex flex-wrap gap-1.5">
                        {job.skills.slice(0, 4).map((sk) => (
                          <span
                            key={sk}
                            className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-600"
                          >
                            {sk}
                          </span>
                        ))}
                      </div>
                      <span className="inline-flex items-center gap-1 font-bold text-slate-900">
                        ₹{job.salaryMinLPA}–{job.salaryMaxLPA} LPA
                        <ArrowUpRight className="h-3.5 w-3.5 text-blue-600" />
                      </span>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120} className="space-y-5 lg:col-span-5">
            <div className="flex items-end justify-between gap-2">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-teal-700">
                  Assessment Centre
                </p>
                <h2 className="mt-1 text-3xl font-extrabold tracking-tight text-slate-900">
                  Live &amp; Upcoming Tests
                </h2>
              </div>
              <Link
                href="/student/assessments"
                className="text-xs font-bold text-teal-700 hover:underline"
              >
                All tests →
              </Link>
            </div>
            <div className="space-y-3.5">
              {assessments.map((asm) => (
                <Card key={asm.id} className="rounded-2xl p-5 space-y-3 transition-all hover:shadow-md">
                  <div className="flex items-center justify-between gap-2">
                    <Badge
                      variant={
                        asm.status === "Live"
                          ? "success"
                          : asm.status === "Upcoming"
                            ? "warning"
                            : "secondary"
                      }
                    >
                      {asm.status === "Live" ? "Live Demo" : asm.status}
                    </Badge>
                    <span className="flex items-center gap-1 text-[11px] text-slate-500">
                      <Clock className="h-3 w-3" /> {asm.durationMinutes} min
                    </span>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">{asm.title}</h3>
                    <p className="text-xs text-slate-500">
                      {asm.collegeName} · {formatDate(asm.scheduledDate)}
                    </p>
                  </div>
                  <KineticButton
                    href={`/student/assessments/${asm.id}`}
                    tone={asm.status === "Live" ? "primary" : "light"}
                    size="sm"
                    className="w-full justify-between"
                  >
                    {asm.status === "Live" ? "Start Interactive Exam" : "View Instructions"}
                  </KineticButton>
                </Card>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 6. TOP STUDY DESTINATIONS                                           */}
      {/* =================================================================== */}
      <section className="w-full border-y border-slate-200 bg-white">
        <div className="mx-auto w-full max-w-[1680px] px-5 py-16 sm:px-8 lg:px-14 xl:px-20">
          <Reveal>
            <div className="mb-7 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-teal-700">
                  Study Hubs
                </p>
                <h2 className="mt-1 text-3xl font-extrabold tracking-tight text-slate-900">
                  Explore Top Education Cities
                </h2>
              </div>
              <Link href="/colleges" className="text-xs font-bold text-blue-700 hover:underline">
                Browse all →
              </Link>
            </div>
          </Reveal>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {DESTINATIONS.map((dest, idx) => (
              <Reveal key={dest.city} delay={idx * 55}>
                <Link
                  href={`/colleges?q=${encodeURIComponent(dest.city)}`}
                  className="group relative block aspect-[4/3] overflow-hidden rounded-2xl border border-slate-200 shadow-sm"
                >
                  <img
                    src={dest.image}
                    alt={dest.city}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent" />
                  <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
                    <p className="text-sm font-bold">{dest.city}</p>
                    <p className="text-[11px] text-slate-200">
                      {dest.state} · {dest.count}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 7. ANIMATED STATS + CONNECTED PIPELINE                              */}
      {/* =================================================================== */}
      <section className="mx-auto w-full max-w-[1680px] space-y-16 px-5 py-16 sm:px-8 lg:px-14 xl:px-20">
        <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
          {[
            { value: "12,840+", label: "Students Registered", icon: Users, color: "text-blue-700 bg-blue-50" },
            { value: "85+", label: "Partner Colleges", icon: Building2, color: "text-teal-700 bg-teal-50" },
            { value: "140+", label: "Hiring Companies", icon: Briefcase, color: "text-sky-700 bg-sky-50" },
            { value: "38,500+", label: "Assessments Taken", icon: Award, color: "text-indigo-700 bg-indigo-50" },
          ].map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <Reveal key={stat.label} delay={idx * 60}>
                <Card className="flex items-center gap-4 rounded-2xl p-6 transition-all hover:-translate-y-0.5 hover:shadow-md">
                  <div className={cn("flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl", stat.color)}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-3xl font-extrabold tracking-tight text-slate-900">{stat.value}</p>
                    <p className="text-xs font-medium text-slate-500">{stat.label}</p>
                  </div>
                </Card>
              </Reveal>
            );
          })}
        </div>

        <Reveal>
          <div className="mb-10 text-center">
            <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
              How It Works
            </p>
            <h2 className="mt-1 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Automated Flow from Discovery to Placement
            </h2>
          </div>

          <div className="relative">
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute left-[12%] right-[12%] top-11 hidden h-2 w-[76%] lg:block"
              viewBox="0 0 800 8"
              preserveAspectRatio="none"
            >
              <line
                x1="0"
                y1="4"
                x2="800"
                y2="4"
                stroke="#2563EB"
                strokeWidth="2.5"
                strokeOpacity="0.45"
                className="animate-dash-flow"
              />
            </svg>
            <div className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {WORKFLOW_STEPS.map((w) => {
                const Icon = w.icon;
                return (
                  <Card
                    key={w.step}
                    className="rounded-2xl bg-white p-6 space-y-3 transition-all hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-700 ring-4 ring-white">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="text-xs font-extrabold text-slate-300">{w.step}</span>
                    </div>
                    <h3 className="text-base font-bold text-slate-900">{w.title}</h3>
                    <p className="text-xs leading-relaxed text-slate-600">{w.desc}</p>
                  </Card>
                );
              })}
            </div>
          </div>
        </Reveal>
      </section>

      {/* =================================================================== */}
      {/* 8. RESPONSIBLE AI PREVIEW + FINAL SLEEK NAVY CTA                    */}
      {/* =================================================================== */}
      <section className="mx-auto w-full max-w-[1680px] space-y-8 px-5 pb-20 sm:px-8 lg:px-14 xl:px-20">
        <Reveal>
          <Card className="rounded-3xl border-indigo-200 bg-indigo-50/55 p-7 sm:p-10">
            <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
              <div className="space-y-3 lg:col-span-5">
                <Badge variant="demo">
                  <Sparkles className="h-3.5 w-3.5" /> Demonstration Preview
                </Badge>
                <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                  AI-Assisted Workflows — Humans Decide
                </h2>
                <p className="text-sm text-slate-600 sm:text-base">
                  Sample outputs illustrating career guidance, faculty-reviewed question drafting,
                  and candidate-job skill matching previews.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
                {[
                  { icon: BookOpen, title: "Career Guidance", desc: "Role fit & skill gaps", href: "/student/ai-guidance" },
                  { icon: FileText, title: "Question Drafting", desc: "Faculty-reviewed MCQs", href: "/college/ai-assessment" },
                  { icon: Target, title: "Candidate Match", desc: "Simulated fit scores", href: "/recruiter/ai-matching" },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.title}
                      href={item.href}
                      className="rounded-2xl border border-indigo-200/80 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-indigo-400 hover:shadow-md"
                    >
                      <Icon className="h-5 w-5 text-indigo-600" />
                      <p className="mt-3 text-sm font-bold text-slate-900">{item.title}</p>
                      <p className="mt-0.5 text-xs text-slate-600">{item.desc}</p>
                    </Link>
                  );
                })}
              </div>
            </div>
          </Card>
        </Reveal>

        <Reveal delay={80}>
          <div className="relative overflow-hidden rounded-3xl border border-blue-200 bg-gradient-to-r from-blue-50 via-white to-teal-50 p-8 shadow-sm sm:p-12">
            <div className="relative grid gap-6 lg:grid-cols-2 lg:items-center">
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-widest text-teal-700">
                  Aajori Private Limited
                </p>
                <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                  Ready to explore the full ecosystem?
                </h2>
                <p className="text-sm text-slate-600 sm:text-base">
                  Create a demo profile, request academic counselling, or launch right into any of
                  the four live portals.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 lg:justify-end">
                <KineticButton href="/auth/register?role=student" tone="primary" size="lg">
                  Get started free
                </KineticButton>
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  className="rounded-full border-teal-300 bg-white text-teal-800 hover:bg-teal-50"
                  onClick={() => setCounsellingOpen(true)}
                >
                  Need Counselling?
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <CounsellingDialog open={counsellingOpen} onOpenChange={setCounsellingOpen} />
    </div>
  );
}
