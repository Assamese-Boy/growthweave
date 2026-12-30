"use client";

import React, { useState } from "react";
import { Plus, MapPin, Calendar, Users } from "lucide-react";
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
import { formatDate } from "@/lib/utils";

export default function RecruiterJobsPage() {
  const { jobs, addJob, updateJob } = useDemoStore();
  const [open, setOpen] = useState(false);

  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("Guwahati, Assam");
  const [workMode, setWorkMode] = useState<"On-site" | "Hybrid" | "Remote">("Hybrid");
  const [type, setType] = useState<"Full-time" | "Internship" | "Graduate Trainee">("Full-time");
  const [salaryMin, setSalaryMin] = useState("5.0");
  const [salaryMax, setSalaryMax] = useState("8.0");
  const [deadline, setDeadline] = useState("2027-02-28");
  const [skills, setSkills] = useState("TypeScript, React, SQL");
  const [description, setDescription] = useState("");

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addJob({
      title,
      companyId: "comp-brahmaputra-tech",
      companyName: "Brahmaputra Digital Systems",
      industry: "Information Technology",
      location,
      workMode,
      type,
      experience: "0–1 Years",
      salaryMinLPA: Number(salaryMin) || 5,
      salaryMaxLPA: Number(salaryMax) || 8,
      openings: 5,
      deadline,
      status: "Active",
      description: description || "Exciting campus opportunity at Brahmaputra Digital Systems.",
      responsibilities: ["Collaborate with engineering and product teams."],
      eligibility: ["B.Tech / MCA graduating in 2026 or 2027."],
      qualifications: ["B.Tech", "MCA"],
      skills: skills.split(",").map((s) => s.trim()).filter(Boolean),
    });
    setTitle("");
    setDescription("");
    setOpen(false);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Job Management"
        description="Create new roles, manage eligibility and compensation, and toggle active/closed listings."
        breadcrumbs={[
          { label: "Recruiter Portal", href: "/recruiter" },
          { label: "Job Postings" },
        ]}
        actions={
          <Button onClick={() => setOpen(true)}>
            <Plus className="h-4 w-4" /> Create Job Posting
          </Button>
        }
      />

      <div className="grid gap-4 md:grid-cols-2">
        {jobs.map((job) => (
          <Card key={job.id} className="p-5 space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="text-base font-semibold text-slate-900">{job.title}</h3>
                <p className="text-xs text-slate-500">{job.companyName} · {job.type}</p>
              </div>
              <Badge variant={job.status === "Active" ? "success" : "secondary"}>{job.status}</Badge>
            </div>
            <div className="flex flex-wrap gap-3 text-xs text-slate-600">
              <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {job.location}</span>
              <span className="font-medium text-slate-800">₹{job.salaryMinLPA}–{job.salaryMaxLPA} LPA</span>
              <span className="inline-flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {formatDate(job.deadline)}</span>
              <span className="inline-flex items-center gap-1"><Users className="h-3.5 w-3.5" /> {job.applicantsCount} applicants</span>
            </div>
            <div className="flex items-center justify-between border-t border-slate-100 pt-3">
              <div className="flex flex-wrap gap-1">
                {job.skills.slice(0, 3).map((s) => (
                  <Badge key={s} variant="secondary" className="text-[11px]">{s}</Badge>
                ))}
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  updateJob(job.id, { status: job.status === "Active" ? "Closed" : "Active" })
                }
              >
                {job.status === "Active" ? "Close Role" : "Reopen"}
              </Button>
            </div>
          </Card>
        ))}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Create Job Posting</DialogTitle>
            <DialogDescription>Publish a new demonstration role across the platform.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCreate} className="space-y-4">
            <div className="space-y-1.5">
              <Label>Job Title</Label>
              <Input required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Associate QA Engineer" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Location</Label>
                <Input value={location} onChange={(e) => setLocation(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label>Work Mode</Label>
                <Select value={workMode} onValueChange={(v) => setWorkMode(v as typeof workMode)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="On-site">On-site</SelectItem>
                    <SelectItem value="Hybrid">Hybrid</SelectItem>
                    <SelectItem value="Remote">Remote</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="space-y-1.5">
                <Label>Min LPA</Label>
                <Input type="number" step="0.1" value={salaryMin} onChange={(e) => setSalaryMin(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label>Max LPA</Label>
                <Input type="number" step="0.1" value={salaryMax} onChange={(e) => setSalaryMax(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label>Type</Label>
                <Select value={type} onValueChange={(v) => setType(v as typeof type)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Full-time">Full-time</SelectItem>
                    <SelectItem value="Internship">Internship</SelectItem>
                    <SelectItem value="Graduate Trainee">Graduate Trainee</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Required Skills (comma-separated)</Label>
                <Input value={skills} onChange={(e) => setSkills(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label>Application Deadline</Label>
                <Input type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>Description</Label>
              <Textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Describe the role and eligibility criteria..." />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
              <Button type="submit">Publish Job</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
