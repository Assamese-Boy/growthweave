"use client";

import React, { useEffect, useMemo, useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Search,
  MapPin,
  CheckCircle2,
  Star,
  Bookmark,
  BookmarkCheck,
  Filter,
  RotateCcw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PageHeader } from "@/components/shared/page-header";
import { EmptyState } from "@/components/shared/empty-state";
import { useDemoStore } from "@/services/demo-store";
import { getCollegeImage } from "@/lib/college-images";
import { STATES, DISTRICTS, INSTITUTION_TYPES } from "@/mock-data/colleges";

const COURSE_OPTIONS = [
  "B.Tech",
  "M.Tech",
  "BE",
  "ME",
  "MBA",
  "PGDM",
  "BBA",
  "BMS",
  "BCA",
  "MCA",
  "B.Sc",
  "M.Sc",
  "B.Com",
  "M.Com",
  "BA",
  "MA",
  "B.Pharm",
  "M.Pharm",
  "D.Pharm",
  "MBBS",
  "BDS",
  "B.Sc Nursing",
  "LL.B",
  "BA LL.B",
  "LL.M",
  "B.Des",
  "M.Des",
  "B.Arch",
  "BHM",
  "B.Ed",
  "M.Ed",
  "B.Sc Agriculture",
  "Polytechnic",
  "Ph.D",
];

function CollegesDirectoryContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlQuery = searchParams.get("q") ?? "";
  const { colleges, savedCollegeIds, toggleSaveCollege } = useDemoStore();

  const [query, setQuery] = useState(urlQuery);
  const [stateFilter, setStateFilter] = useState("all");
  const [districtFilter, setDistrictFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [courseFilter, setCourseFilter] = useState(() => {
    const matched = COURSE_OPTIONS.find((c) => c.toLowerCase() === urlQuery.trim().toLowerCase());
    return matched ?? "all";
  });
  const [sortBy, setSortBy] = useState<"rating" | "placement" | "name">("rating");

  useEffect(() => {
    setQuery(urlQuery);
    const matched = COURSE_OPTIONS.find((c) => c.toLowerCase() === urlQuery.trim().toLowerCase());
    setCourseFilter(matched ?? "all");
  }, [urlQuery]);

  const filteredColleges = useMemo(() => {
    const q = query.trim().toLowerCase();
    return colleges
      .filter((c) => {
        if (stateFilter !== "all" && c.state !== stateFilter) return false;
        if (districtFilter !== "all" && c.district !== districtFilter) return false;
        if (typeFilter !== "all" && c.type !== typeFilter) return false;
        if (
          courseFilter !== "all" &&
          !c.popularCourses.some((pc) => pc.toLowerCase().includes(courseFilter.toLowerCase())) &&
          !c.courses.some(
            (co) =>
              co.degree.toLowerCase().includes(courseFilter.toLowerCase()) ||
              co.name.toLowerCase().includes(courseFilter.toLowerCase())
          )
        ) {
          return false;
        }
        if (q) {
          const courseText = c.courses.map((co) => `${co.name} ${co.degree}`).join(" ");
          const hay = `${c.name} ${c.shortName} ${c.city} ${c.district} ${c.state} ${c.type} ${c.accreditation} ${c.popularCourses.join(" ")} ${courseText}`.toLowerCase();
          return hay.includes(q);
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === "placement") return b.placementRate - a.placementRate;
        if (sortBy === "name") return a.name.localeCompare(b.name);
        return b.rating - a.rating;
      });
  }, [colleges, query, stateFilter, districtFilter, typeFilter, courseFilter, sortBy]);

  const resetFilters = () => {
    setQuery("");
    setStateFilter("all");
    setDistrictFilter("all");
    setTypeFilter("all");
    setCourseFilter("all");
    router.replace("/colleges");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader
        title="College Discovery Directory"
        description="Browse universities, engineering colleges, and management institutions across Assam and Northeast India."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Colleges" }]}
      />

      {/* Filter Panel */}
      <Card className="mb-6 p-4">
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-6">
          <div className="relative lg:col-span-2">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search college, city, or course..."
              className="pl-9"
            />
          </div>
          <Select value={stateFilter} onValueChange={setStateFilter}>
            <SelectTrigger>
              <SelectValue placeholder="State" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All States</SelectItem>
              {STATES.map((s) => (
                <SelectItem key={s} value={s}>{s}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={districtFilter} onValueChange={setDistrictFilter}>
            <SelectTrigger>
              <SelectValue placeholder="District" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Districts</SelectItem>
              {DISTRICTS.map((d) => (
                <SelectItem key={d} value={d}>{d}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={typeFilter} onValueChange={setTypeFilter}>
            <SelectTrigger>
              <SelectValue placeholder="Institution Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              {INSTITUTION_TYPES.map((t) => (
                <SelectItem key={t} value={t}>{t}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={courseFilter} onValueChange={setCourseFilter}>
            <SelectTrigger>
              <SelectValue placeholder="Course" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Courses</SelectItem>
              {COURSE_OPTIONS.map((opt) => (
                <SelectItem key={opt} value={opt}>{opt}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-slate-600">
          <div className="flex flex-wrap items-center gap-2">
            <Filter className="h-3.5 w-3.5 text-slate-400" />
            <span>
              Showing <strong className="text-slate-900">{filteredColleges.length}</strong> of{" "}
              {colleges.length} institutions
            </span>
            {query.trim() && (
              <Badge variant="info" className="gap-1">
                Filter: {query}
              </Badge>
            )}
            {courseFilter !== "all" && courseFilter.toLowerCase() !== query.trim().toLowerCase() && (
              <Badge variant="teal" className="gap-1">
                Course: {courseFilter}
              </Badge>
            )}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-slate-500">Sort by:</span>
            <Select value={sortBy} onValueChange={(v) => setSortBy(v as typeof sortBy)}>
              <SelectTrigger className="h-8 w-40 text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="rating">Highest Rated</SelectItem>
                <SelectItem value="placement">Placement Rate</SelectItem>
                <SelectItem value="name">Name (A–Z)</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="ghost" size="sm" onClick={resetFilters} className="h-8 text-xs">
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </Button>
          </div>
        </div>
      </Card>

      {/* Results */}
      {filteredColleges.length === 0 ? (
        <EmptyState
          title="No colleges match your filters"
          description="Try broadening your search keywords or resetting the state, district, and course filters."
          action={<Button onClick={resetFilters}>Reset Filters</Button>}
        />
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredColleges.map((college, idx) => {
            const isSaved = savedCollegeIds.includes(college.id);
            const imgSrc = getCollegeImage(college.id, idx);
            return (
              <Card key={college.id} className="group flex flex-col overflow-hidden transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-lg">
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100">
                  <img
                    src={imgSrc}
                    alt={college.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-slate-950/20" />
                  <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
                    {college.verified ? (
                      <Badge variant="success" className="text-[10px] bg-emerald-600/95 text-white border-0">
                        <CheckCircle2 className="h-3 w-3" /> Verified
                      </Badge>
                    ) : (
                      <Badge variant="warning" className="text-[10px]">Pending Review</Badge>
                    )}
                    {college.nirfRank && (
                      <span className="rounded-full bg-slate-950/75 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur">
                        {college.nirfRank}
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleSaveCollege(college.id)}
                    className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-slate-700 shadow transition hover:scale-105 hover:text-blue-700"
                    aria-label={isSaved ? "Remove saved college" : "Save college"}
                  >
                    {isSaved ? (
                      <BookmarkCheck className="h-4 w-4 text-blue-700" />
                    ) : (
                      <Bookmark className="h-4 w-4" />
                    )}
                  </button>
                  <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-white">
                    <span className="flex items-center gap-1 text-[11px] font-medium drop-shadow">
                      <MapPin className="h-3 w-3 text-teal-300" />
                      {college.city}, {college.state}
                    </span>
                    <span className="flex items-center gap-1 rounded bg-slate-950/65 px-1.5 py-0.5 text-[11px] font-bold backdrop-blur">
                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                      {college.rating}
                    </span>
                  </div>
                </div>
                <CardContent className="flex flex-1 flex-col p-5">
                  <div className="flex items-start gap-3">
                    <div
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-xs font-extrabold text-white shadow-sm"
                      style={{ backgroundColor: college.accentColor }}
                    >
                      {college.shortName}
                    </div>
                    <div className="min-w-0">
                      <Link
                        href={`/colleges/${college.id}`}
                        className="text-base font-bold leading-snug text-slate-900 hover:text-blue-700"
                      >
                        {college.name}
                      </Link>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {college.district}, {college.state}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    <Badge variant="secondary" className="text-[11px]">{college.type}</Badge>
                    <Badge variant="outline" className="text-[11px]">{college.accreditation}</Badge>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {college.popularCourses.slice(0, 3).map((pc) => (
                      <span
                        key={pc}
                        className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600"
                      >
                        {pc}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto pt-4">
                    <div className="grid grid-cols-3 gap-2 rounded-lg bg-slate-50 p-2.5 text-center text-xs">
                      <div>
                        <p className="font-bold text-slate-900">{college.placementRate}%</p>
                        <p className="text-[11px] text-slate-500">Placed</p>
                      </div>
                      <div className="border-x border-slate-200">
                        <p className="font-bold text-teal-700">₹{college.averagePackageLPA}L</p>
                        <p className="text-[11px] text-slate-500">Avg Pkg</p>
                      </div>
                      <div>
                        <p className="font-bold text-blue-700">₹{college.highestPackageLPA}L</p>
                        <p className="text-[11px] text-slate-500">Highest</p>
                      </div>
                    </div>
                    <Button size="sm" className="mt-3 w-full" asChild>
                      <Link href={`/colleges/${college.id}`}>View Institution Details</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function CollegesPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-12 text-sm text-slate-500">Loading colleges...</div>}>
      <CollegesDirectoryContent />
    </Suspense>
  );
}
