"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  Menu,
  X,
  ChevronDown,
  Search,
  MapPin,
  GraduationCap,
  Building2,
  Briefcase,
  ShieldCheck,
  PhoneCall,
  Sparkles,
  ClipboardCheck,
  Compass,
  SwatchBook,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { CounsellingDialog } from "@/components/shared/counselling-dialog";
import { KineticButton } from "@/components/shared/kinetic-button";
import { useDesignSample } from "@/components/shared/design-sample-context";
import { cn } from "@/lib/utils";

const PILL_LINKS = [
  { label: "Colleges", href: "/colleges" },
  { label: "Exams", href: "/student/assessments" },
  { label: "Jobs", href: "/jobs" },
  { label: "AI Finder", href: "/student/ai-guidance" },
];

const COURSE_STRIP = [
  { label: "All Courses", href: "/colleges" },
  { label: "B.Tech", href: "/colleges?q=B.Tech" },
  { label: "MBA", href: "/colleges?q=MBA" },
  { label: "M.Tech", href: "/colleges?q=M.Tech" },
  { label: "BCA", href: "/colleges?q=BCA" },
  { label: "MCA", href: "/colleges?q=MCA" },
  { label: "B.Sc", href: "/colleges?q=B.Sc" },
  { label: "BBA", href: "/colleges?q=BBA" },
  { label: "B.Com", href: "/colleges?q=B.Com" },
  { label: "BA", href: "/colleges?q=BA" },
  { label: "B.Pharm", href: "/colleges?q=B.Pharm" },
  { label: "LL.B", href: "/colleges?q=LL.B" },
];

const MORE_COURSES_GROUPS = [
  {
    group: "Engineering & Tech",
    items: ["B.Tech", "M.Tech", "BE", "ME", "Polytechnic", "B.Arch"],
  },
  {
    group: "Management & Commerce",
    items: ["MBA", "PGDM", "BBA", "BMS", "B.Com", "M.Com"],
  },
  {
    group: "IT & Sciences",
    items: ["BCA", "MCA", "B.Sc", "M.Sc", "B.Sc Agriculture", "Ph.D"],
  },
  {
    group: "Medical, Law & Arts",
    items: ["MBBS", "BDS", "B.Pharm", "M.Pharm", "B.Sc Nursing", "LL.B", "BA LL.B", "LL.M", "BA", "MA", "B.Des", "BHM", "B.Ed"],
  },
];

function CourseStripNav() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const activeQ = (searchParams.get("q") ?? "").toLowerCase();

  return (
    <nav className="flex items-center gap-1 overflow-x-auto scrollbar-thin">
      {COURSE_STRIP.map((item, idx) => {
        const itemQ = item.href.includes("?q=")
          ? decodeURIComponent(item.href.split("?q=")[1]).toLowerCase()
          : "";
        const isSelected =
          pathname === "/colleges" &&
          (idx === 0 ? !activeQ : activeQ === itemQ);

        return (
          <Link
            key={item.label}
            href={item.href}
            className={cn(
              "whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium transition",
              isSelected
                ? "inline-flex items-center gap-1 bg-blue-700 font-semibold text-white shadow-sm"
                : idx === 0
                  ? "inline-flex items-center gap-1 font-semibold text-blue-700 hover:bg-blue-50"
                  : "text-slate-600 hover:bg-white hover:text-blue-700"
            )}
          >
            {idx === 0 && <Compass className="h-3.5 w-3.5" />}
            {item.label}
          </Link>
        );
      })}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button
            type="button"
            className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700 hover:border-blue-300 hover:text-blue-700"
          >
            + More Courses
            <ChevronDown className="h-3 w-3 opacity-70" />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-[min(560px,92vw)] p-4">
          <DropdownMenuLabel className="px-0 pt-0 text-xs font-bold uppercase tracking-wider text-slate-500">
            Browse All Courses &amp; Streams
          </DropdownMenuLabel>
          <DropdownMenuSeparator className="mb-3" />
          <div className="grid gap-4 sm:grid-cols-2">
            {MORE_COURSES_GROUPS.map((g) => (
              <div key={g.group} className="space-y-1.5">
                <p className="text-[11px] font-bold text-blue-700">{g.group}</p>
                <div className="flex flex-wrap gap-1.5">
                  {g.items.map((course) => (
                    <Link
                      key={course}
                      href={`/colleges?q=${encodeURIComponent(course)}`}
                      className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-700 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
                    >
                      {course}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </DropdownMenuContent>
      </DropdownMenu>
    </nav>
  );
}

export function PublicHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === "/";
  const { sample, setSample } = useDesignSample();
  const isDarkHero = isHome && sample === "saas";

  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCity, setSelectedCity] = useState("Assam & NE");
  const [counsellingOpen, setCounsellingOpen] = useState(false);

  const handleHeaderSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = encodeURIComponent(searchQuery.trim());
    router.push(`/colleges${q ? `?q=${q}` : ""}`);
  };

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 w-full transition-colors duration-300",
          isDarkHero
            ? "border-b border-white/10 bg-[#060B1B]/85 text-white backdrop-blur-xl"
            : "border-b border-slate-200 bg-white/95 text-slate-900 shadow-[0_1px_3px_rgba(15,23,42,0.05)] backdrop-blur-xl"
        )}
      >
        {/* Main Fluid Bar */}
        <div className="mx-auto flex h-[74px] w-full max-w-[1680px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-14 xl:px-20">
          {/* Left Cluster */}
          <div className="flex items-center gap-4 xl:gap-6">
            <Link
              href="/"
              className={cn(
                "relative flex shrink-0 items-center gap-2 rounded-2xl transition-transform hover:scale-[1.02]",
                isDarkHero ? "bg-white px-3 py-1.5 text-slate-950 shadow-lg shadow-blue-950/40" : "text-slate-900"
              )}
            >
              <img src="/growthweave-logo.svg" alt="GrowthWeave" className="h-8 w-8 rounded-lg shadow-sm" />
              <div className="leading-none">
                <span className="block text-[15px] font-extrabold tracking-tight">
                  Growth<span className="text-teal-600">Weave</span>
                </span>
                <span className="hidden text-[9px] font-semibold uppercase tracking-[0.14em] text-slate-500 sm:block">
                  Education &amp; Careers
                </span>
              </div>
              {isDarkHero && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-1.5 left-4 h-3 w-3 rotate-45 rounded-[2px] bg-white"
                />
              )}
            </Link>

            {/* Campus Sample: Region selector */}
            {!isDarkHero && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="hidden shrink-0 items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-left transition hover:border-blue-300 hover:bg-blue-50/40 xl:flex">
                    <MapPin className="h-3.5 w-3.5 text-teal-600" />
                    <span className="text-xs font-semibold text-slate-800">{selectedCity}</span>
                    <ChevronDown className="h-3 w-3 text-slate-400" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-48">
                  <DropdownMenuLabel>Select Region</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {["Assam & NE", "Guwahati", "Tezpur", "Silchar", "Jorhat", "Shillong"].map((city) => (
                    <DropdownMenuItem
                      key={city}
                      onClick={() => {
                        setSelectedCity(city);
                        if (city !== "Assam & NE") {
                          router.push(`/colleges?q=${encodeURIComponent(city)}`);
                        }
                      }}
                    >
                      <MapPin className="h-3.5 w-3.5 text-slate-400" /> {city}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            )}

            {/* SaaS Sample: Frosted Pill Nav */}
            {isDarkHero && (
              <nav className="hidden items-center gap-1 rounded-full border border-white/12 bg-white/[0.06] p-1 backdrop-blur-md lg:flex">
                {PILL_LINKS.map((item) => {
                  const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "rounded-full px-4 py-1.5 text-[13px] font-medium transition-all",
                        active
                          ? "bg-white/15 text-white"
                          : "text-slate-300 hover:bg-white/10 hover:text-white"
                      )}
                    >
                      {item.label}
                    </Link>
                  );
                })}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button className="inline-flex items-center gap-1 rounded-full px-4 py-1.5 text-[13px] font-medium text-slate-300 transition hover:bg-white/10 hover:text-white">
                      Portals <ChevronDown className="h-3.5 w-3.5 opacity-70" />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start" className="w-64">
                    <DropdownMenuLabel>Interactive Portal Demos</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild><Link href="/student" className="flex items-center gap-2.5"><GraduationCap className="h-4 w-4 text-blue-600" /> Student Portal</Link></DropdownMenuItem>
                    <DropdownMenuItem asChild><Link href="/college" className="flex items-center gap-2.5"><Building2 className="h-4 w-4 text-teal-600" /> College Management</Link></DropdownMenuItem>
                    <DropdownMenuItem asChild><Link href="/recruiter" className="flex items-center gap-2.5"><Briefcase className="h-4 w-4 text-sky-600" /> Company / Recruiter</Link></DropdownMenuItem>
                    <DropdownMenuItem asChild><Link href="/admin" className="flex items-center gap-2.5"><ShieldCheck className="h-4 w-4 text-slate-700" /> Super Administrator</Link></DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </nav>
            )}
          </div>

          {/* Inline Search Bar for Light / Campus Header */}
          {!isDarkHero && (
            <form onSubmit={handleHeaderSearch} className="hidden flex-1 max-w-xl md:flex">
              <div className="relative w-full">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search colleges, exams, courses, jobs & more..."
                  className="h-10 rounded-full border-slate-200 bg-slate-50 pl-10 pr-24 text-sm focus:bg-white"
                />
                <button
                  type="submit"
                  className="absolute right-1 top-1/2 -translate-y-1/2 rounded-full bg-gradient-to-b from-[#2E8BFF] to-[#1D4ED8] px-4 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:from-[#3B95FF] hover:to-[#1E40AF]"
                >
                  Search
                </button>
              </div>
            </form>
          )}

          {/* Right Cluster */}
          <div className="flex items-center gap-2">
            {/* Design Samples Switcher Button */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all hover:-translate-y-[1px]",
                    isDarkHero
                      ? "border-teal-400/35 bg-teal-500/15 text-teal-200 backdrop-blur hover:bg-teal-500/25"
                      : "border-blue-200 bg-blue-50 text-blue-800 hover:bg-blue-100"
                  )}
                >
                  <SwatchBook className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Design Samples</span>
                  <ChevronDown className="h-3 w-3 opacity-75" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-72">
                <DropdownMenuLabel>Switch Homepage Design Sample</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={() => {
                    setSample("campus");
                    if (!isHome) router.push("/?design=campus");
                  }}
                  className="flex items-start justify-between gap-2 py-2.5"
                >
                  <div>
                    <p className="text-sm font-semibold text-slate-900">Sample A · Campus Discovery (Default)</p>
                    <p className="text-[11px] text-slate-500">
                      Modern CollegeDunia-style light discovery, campus carousel &amp; course strip
                    </p>
                  </div>
                  {sample === "campus" && <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />}
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => {
                    setSample("saas");
                    if (!isHome) router.push("/?design=saas");
                  }}
                  className="flex items-start justify-between gap-2 py-2.5"
                >
                  <div>
                    <p className="text-sm font-semibold text-slate-900">Sample B · Kinetic SaaS</p>
                    <p className="text-[11px] text-slate-500">
                      Dark midnight hero + 3D education machine &amp; animated bubbles
                    </p>
                  </div>
                  {sample === "saas" && <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {!isDarkHero && (
              <button
                type="button"
                onClick={() => setCounsellingOpen(true)}
                className="hidden items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold text-teal-700 transition hover:bg-teal-50 xl:inline-flex"
              >
                <PhoneCall className="h-3.5 w-3.5" /> Counselling
              </button>
            )}

            <Link
              href="/auth/login"
              className={cn(
                "hidden rounded-full px-3.5 py-1.5 text-[13px] font-medium transition md:inline-flex",
                isDarkHero ? "text-slate-200 hover:bg-white/10 hover:text-white" : "text-slate-700 hover:bg-slate-100 hover:text-blue-700"
              )}
            >
              Login
            </Link>

            <div className="hidden md:block">
              <KineticButton
                href="/auth/register"
                tone={isDarkHero ? "glass" : "primary"}
                size="sm"
              >
                Get started
              </KineticButton>
            </div>

            <button
              className={cn(
                "rounded-full p-2 lg:hidden",
                isDarkHero ? "text-white hover:bg-white/10" : "text-slate-700 hover:bg-slate-100"
              )}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle navigation"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Secondary Course Strip shown in Campus Discovery mode */}
        {!isDarkHero && (
          <div className="hidden border-t border-slate-100 bg-slate-50/90 md:block">
            <div className="mx-auto flex h-10 w-full max-w-[1680px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-14 xl:px-20">
              <Suspense fallback={<div className="h-6" />}>
                <CourseStripNav />
              </Suspense>

              <div className="flex shrink-0 items-center gap-3 text-xs font-semibold">
                <Link href="/student/assessments" className="inline-flex items-center gap-1 text-slate-700 hover:text-blue-700">
                  <ClipboardCheck className="h-3.5 w-3.5 text-teal-600" /> Exams
                </Link>
                <Link href="/jobs" className="inline-flex items-center gap-1 text-slate-700 hover:text-blue-700">
                  <Briefcase className="h-3.5 w-3.5 text-blue-600" /> Jobs &amp; Careers
                </Link>
                <Link
                  href="/student/ai-guidance"
                  className="inline-flex items-center gap-1 rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 text-indigo-700 hover:bg-indigo-100"
                >
                  <Sparkles className="h-3 w-3" /> AI Finder
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-slate-200 bg-white px-5 py-4 text-slate-900 lg:hidden space-y-3">
            <div className="flex gap-2">
              <Button
                size="sm"
                variant={sample === "campus" ? "default" : "outline"}
                className="flex-1"
                onClick={() => {
                  setSample("campus");
                  setMobileOpen(false);
                  if (!isHome) router.push("/?design=campus");
                }}
              >
                Sample A · Campus
              </Button>
              <Button
                size="sm"
                variant={sample === "saas" ? "default" : "outline"}
                className="flex-1"
                onClick={() => {
                  setSample("saas");
                  setMobileOpen(false);
                  if (!isHome) router.push("/?design=saas");
                }}
              >
                Sample B · SaaS
              </Button>
            </div>
            <div className="space-y-1">
              <Link href="/" onClick={() => setMobileOpen(false)} className="block rounded-xl px-3 py-2 text-sm font-medium hover:bg-slate-100">Home</Link>
              <Link href="/colleges" onClick={() => setMobileOpen(false)} className="block rounded-xl px-3 py-2 text-sm font-medium hover:bg-slate-100">Colleges</Link>
              <Link href="/student/assessments" onClick={() => setMobileOpen(false)} className="block rounded-xl px-3 py-2 text-sm font-medium hover:bg-slate-100">Exams &amp; Assessments</Link>
              <Link href="/jobs" onClick={() => setMobileOpen(false)} className="block rounded-xl px-3 py-2 text-sm font-medium hover:bg-slate-100">Jobs &amp; Careers</Link>
              <div className="my-2 border-t border-slate-100 pt-2">
                <p className="px-3 pb-1 text-xs font-semibold uppercase tracking-wide text-slate-400">Portals</p>
                <Link href="/student" onClick={() => setMobileOpen(false)} className="block rounded-xl px-3 py-2 text-sm hover:bg-slate-100">Student Portal</Link>
                <Link href="/college" onClick={() => setMobileOpen(false)} className="block rounded-xl px-3 py-2 text-sm hover:bg-slate-100">College Management</Link>
                <Link href="/recruiter" onClick={() => setMobileOpen(false)} className="block rounded-xl px-3 py-2 text-sm hover:bg-slate-100">Recruiter Portal</Link>
                <Link href="/admin" onClick={() => setMobileOpen(false)} className="block rounded-xl px-3 py-2 text-sm hover:bg-slate-100">Super Admin</Link>
              </div>
              <div className="flex gap-2 pt-2">
                <Button variant="outline" size="sm" className="flex-1" asChild>
                  <Link href="/auth/login">Login</Link>
                </Button>
                <Button size="sm" className="flex-1" asChild>
                  <Link href="/auth/register">Get started</Link>
                </Button>
              </div>
            </div>
          </div>
        )}
      </header>

      <CounsellingDialog open={counsellingOpen} onOpenChange={setCounsellingOpen} />
    </>
  );
}
