"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  MapPin,
  CheckCircle2,
  Star,
  Globe,
  Mail,
  Phone,
  Bookmark,
  BookmarkCheck,
  Building2,
  GraduationCap,
  Award,
  ArrowLeft,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageHeader } from "@/components/shared/page-header";
import { useDemoStore } from "@/services/demo-store";
import { getCollegeImage } from "@/lib/college-images";
import { formatCurrencyINR } from "@/lib/utils";

export default function CollegeDetailPage() {
  const params = useParams<{ id: string }>();
  const { colleges, savedCollegeIds, toggleSaveCollege } = useDemoStore();
  const college = colleges.find((c) => c.id === params.id);

  if (!college) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-slate-900">College not found</h1>
        <p className="mt-2 text-sm text-slate-600">
          The institution profile you requested could not be located in the demo dataset.
        </p>
        <Button className="mt-6" asChild>
          <Link href="/colleges">
            <ArrowLeft className="h-4 w-4" /> Back to Colleges
          </Link>
        </Button>
      </div>
    );
  }

  const isSaved = savedCollegeIds.includes(college.id);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader
        title={college.name}
        description={college.tagline}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Colleges", href: "/colleges" },
          { label: college.shortName },
        ]}
        actions={
          <>
            <Button variant="outline" onClick={() => toggleSaveCollege(college.id)}>
              {isSaved ? (
                <>
                  <BookmarkCheck className="h-4 w-4 text-blue-700" /> Saved
                </>
              ) : (
                <>
                  <Bookmark className="h-4 w-4" /> Save College
                </>
              )}
            </Button>
            <Button asChild>
              <Link href="/auth/register?role=student">Request Admission Info</Link>
            </Button>
          </>
        }
      />

      {/* Summary Banner */}
      <Card className="mb-6 overflow-hidden">
        <div className="relative h-44 w-full overflow-hidden bg-slate-900 sm:h-52">
          <img
            src={getCollegeImage(college.id)}
            alt={college.name}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/25 to-transparent" />
          <div className="absolute bottom-4 left-6 right-6 flex flex-wrap items-end justify-between gap-2 text-white">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-950/55 px-3 py-1 text-xs font-medium backdrop-blur">
              <MapPin className="h-3.5 w-3.5 text-teal-300" />
              {college.city}, {college.state} · Est. {college.established}
            </span>
            {college.nirfRank && (
              <span className="rounded-full bg-blue-700/90 px-3 py-1 text-xs font-semibold">
                {college.nirfRank}
              </span>
            )}
          </div>
        </div>
        <CardContent className="p-6">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-4">
              <div
                className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl text-lg font-bold text-white"
                style={{ backgroundColor: college.accentColor }}
              >
                {college.shortName}
              </div>
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  {college.verified && (
                    <Badge variant="success">
                      <CheckCircle2 className="h-3 w-3" /> Verified Institution
                    </Badge>
                  )}
                  <Badge variant="secondary">{college.type}</Badge>
                  <Badge variant="info">{college.accreditation}</Badge>
                  {college.nirfRank && <Badge variant="teal">{college.nirfRank}</Badge>}
                </div>
                <p className="flex items-center gap-1.5 text-sm text-slate-600">
                  <MapPin className="h-4 w-4 text-slate-400" />
                  {college.address}
                </p>
                <p className="text-xs text-slate-500">
                  Established {college.established} · Affiliated with {college.affiliation}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div className="rounded-lg bg-slate-50 px-4 py-2.5 text-center">
                <p className="text-lg font-bold text-slate-900">{college.placementRate}%</p>
                <p className="text-[11px] text-slate-500">Placement</p>
              </div>
              <div className="rounded-lg bg-slate-50 px-4 py-2.5 text-center">
                <p className="text-lg font-bold text-slate-900">₹{college.averagePackageLPA}L</p>
                <p className="text-[11px] text-slate-500">Avg Package</p>
              </div>
              <div className="rounded-lg bg-slate-50 px-4 py-2.5 text-center">
                <p className="text-lg font-bold text-slate-900">₹{college.highestPackageLPA}L</p>
                <p className="text-[11px] text-slate-500">Highest Pkg</p>
              </div>
              <div className="rounded-lg bg-slate-50 px-4 py-2.5 text-center">
                <p className="flex items-center justify-center gap-1 text-lg font-bold text-slate-900">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  {college.rating}
                </p>
                <p className="text-[11px] text-slate-500">{college.reviewCount} reviews</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Detail Tabs */}
      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="courses">Courses Offered ({college.courses.length})</TabsTrigger>
          <TabsTrigger value="admissions">Admissions</TabsTrigger>
          <TabsTrigger value="facilities">Facilities</TabsTrigger>
          <TabsTrigger value="contact">Contact</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <div className="grid gap-5 lg:grid-cols-3">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>About {college.name}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm leading-relaxed text-slate-600">
                <p>{college.overview}</p>
                <div>
                  <h4 className="mb-2 text-sm font-semibold text-slate-900">Popular Academic Tracks</h4>
                  <div className="flex flex-wrap gap-2">
                    {college.popularCourses.map((pc) => (
                      <Badge key={pc} variant="info">{pc}</Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Quick Facts</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <span className="flex items-center gap-2 text-slate-500"><Building2 className="h-4 w-4" /> Type</span>
                  <span className="font-medium text-slate-900">{college.type}</span>
                </div>
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <span className="flex items-center gap-2 text-slate-500"><GraduationCap className="h-4 w-4" /> Students</span>
                  <span className="font-medium text-slate-900">{college.studentsCount.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <span className="flex items-center gap-2 text-slate-500"><Award className="h-4 w-4" /> Accreditation</span>
                  <span className="font-medium text-slate-900">{college.accreditation}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">State / District</span>
                  <span className="font-medium text-slate-900">{college.city}, {college.state}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="courses">
          <div className="grid gap-4 md:grid-cols-2">
            {college.courses.map((course) => (
              <Card key={course.id}>
                <CardContent className="p-5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <Badge variant="info" className="mb-2">{course.degree}</Badge>
                      <h3 className="text-base font-semibold text-slate-900">{course.name}</h3>
                      <p className="text-xs text-slate-500">{course.department}</p>
                    </div>
                    <span className="text-right text-sm font-bold text-slate-900">
                      {formatCurrencyINR(course.annualFee)}
                      <span className="block text-[11px] font-normal text-slate-500">/ year</span>
                    </span>
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-100 pt-3 text-xs">
                    <div>
                      <p className="text-slate-500">Duration</p>
                      <p className="font-medium text-slate-900">{course.duration}</p>
                    </div>
                    <div>
                      <p className="text-slate-500">Annual Intake</p>
                      <p className="font-medium text-slate-900">{course.intake} seats</p>
                    </div>
                    <div className="col-span-2">
                      <p className="text-slate-500">Eligibility</p>
                      <p className="font-medium text-slate-900">{course.eligibility}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="admissions">
          <Card>
            <CardHeader>
              <CardTitle>Admission Process &amp; Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm leading-relaxed text-slate-600">
              <p>{college.admissionInfo}</p>
              <div className="rounded-lg border border-blue-200 bg-blue-50/70 p-4 text-xs text-blue-900">
                <strong>Prototype Notice:</strong> Online admission submission and document
                verification workflows will connect to the production Django REST backend in Phase 2.
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="facilities">
          <Card>
            <CardHeader>
              <CardTitle>Campus Facilities</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {college.facilities.map((facility) => (
                  <div
                    key={facility}
                    className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm font-medium text-slate-700"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-600" />
                    {facility}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="contact">
          <Card>
            <CardHeader>
              <CardTitle>Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              <div className="flex items-start gap-3 rounded-lg border border-slate-200 p-4">
                <MapPin className="mt-0.5 h-4 w-4 text-blue-600" />
                <div>
                  <p className="text-xs font-semibold text-slate-500">Campus Address</p>
                  <p className="text-sm text-slate-900">{college.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-lg border border-slate-200 p-4">
                <Phone className="mt-0.5 h-4 w-4 text-blue-600" />
                <div>
                  <p className="text-xs font-semibold text-slate-500">Admissions Desk</p>
                  <p className="text-sm text-slate-900">{college.phone}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-lg border border-slate-200 p-4">
                <Mail className="mt-0.5 h-4 w-4 text-blue-600" />
                <div>
                  <p className="text-xs font-semibold text-slate-500">Official Email</p>
                  <p className="text-sm text-slate-900">{college.email}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-lg border border-slate-200 p-4">
                <Globe className="mt-0.5 h-4 w-4 text-blue-600" />
                <div>
                  <p className="text-xs font-semibold text-slate-500">Website</p>
                  <p className="text-sm text-blue-700">{college.website}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
