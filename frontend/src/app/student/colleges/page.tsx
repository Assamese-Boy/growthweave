"use client";

import React from "react";
import Link from "next/link";
import { MapPin, BookmarkCheck, CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageHeader } from "@/components/shared/page-header";
import { EmptyState } from "@/components/shared/empty-state";
import { useDemoStore } from "@/services/demo-store";

export default function StudentCollegesPage() {
  const { colleges, savedCollegeIds, toggleSaveCollege } = useDemoStore();
  const savedColleges = colleges.filter((c) => savedCollegeIds.includes(c.id));

  return (
    <div className="space-y-6">
      <PageHeader
        title="College Discovery"
        description="Browse partner institutions, manage your saved shortlist, and review admission highlights."
        breadcrumbs={[
          { label: "Student Portal", href: "/student" },
          { label: "College Discovery" },
        ]}
        actions={
          <Button variant="outline" asChild>
            <Link href="/colleges">
              Open Full Search Filters <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        }
      />

      <Tabs defaultValue="saved">
        <TabsList>
          <TabsTrigger value="saved">Saved Colleges ({savedColleges.length})</TabsTrigger>
          <TabsTrigger value="browse">All Colleges ({colleges.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="saved">
          {savedColleges.length === 0 ? (
            <EmptyState
              title="No saved colleges yet"
              description="Save institutions from the browse tab or public directory to compare them here."
            />
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {savedColleges.map((col) => (
                <Card key={col.id} className="p-5 flex flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <div
                      className="flex h-10 w-10 items-center justify-center rounded-lg text-xs font-bold text-white"
                      style={{ backgroundColor: col.accentColor }}
                    >
                      {col.shortName}
                    </div>
                    <Button variant="ghost" size="sm" onClick={() => toggleSaveCollege(col.id)}>
                      <BookmarkCheck className="h-4 w-4 text-blue-700" />
                    </Button>
                  </div>
                  <h3 className="mt-3 text-base font-semibold text-slate-900">{col.name}</h3>
                  <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                    <MapPin className="h-3.5 w-3.5" /> {col.city}, {col.state}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    <Badge variant="success">Shortlisted</Badge>
                    <Badge variant="secondary">{col.placementRate}% placement</Badge>
                  </div>
                  <Button variant="outline" size="sm" className="mt-4 w-full" asChild>
                    <Link href={`/colleges/${col.id}`}>View Details</Link>
                  </Button>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="browse">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {colleges.map((col) => {
              const saved = savedCollegeIds.includes(col.id);
              return (
                <Card key={col.id} className="p-5 flex flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <div
                      className="flex h-10 w-10 items-center justify-center rounded-lg text-xs font-bold text-white"
                      style={{ backgroundColor: col.accentColor }}
                    >
                      {col.shortName}
                    </div>
                    {col.verified && (
                      <Badge variant="success" className="text-[11px]">
                        <CheckCircle2 className="h-3 w-3" /> Verified
                      </Badge>
                    )}
                  </div>
                  <h3 className="mt-3 text-base font-semibold text-slate-900">{col.name}</h3>
                  <p className="mt-1 text-xs text-slate-500">{col.city}, {col.state} · {col.type}</p>
                  <div className="mt-auto flex gap-2 pt-4">
                    <Button
                      size="sm"
                      variant={saved ? "subtle" : "outline"}
                      className="flex-1"
                      onClick={() => toggleSaveCollege(col.id)}
                    >
                      {saved ? "Saved" : "Save"}
                    </Button>
                    <Button size="sm" variant="default" className="flex-1" asChild>
                      <Link href={`/colleges/${col.id}`}>Details</Link>
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
