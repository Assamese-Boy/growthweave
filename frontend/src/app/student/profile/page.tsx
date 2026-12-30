"use client";

import React, { useState } from "react";
import { FileText, Plus, Award, GraduationCap, CheckCircle2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { PageHeader } from "@/components/shared/page-header";
import { useDemoStore } from "@/services/demo-store";
import { getInitials } from "@/lib/utils";

export default function StudentProfilePage() {
  const { currentStudent, updateStudentProfile } = useDemoStore();
  const [name, setName] = useState(currentStudent.name);
  const [phone, setPhone] = useState(currentStudent.phone);
  const [bio, setBio] = useState(currentStudent.bio);
  const [newSkill, setNewSkill] = useState("");
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateStudentProfile({ name, phone, bio });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  const addSkill = () => {
    const s = newSkill.trim();
    if (!s || currentStudent.skills.includes(s)) return;
    updateStudentProfile({ skills: [...currentStudent.skills, s] });
    setNewSkill("");
  };

  const removeSkill = (skill: string) => {
    updateStudentProfile({ skills: currentStudent.skills.filter((s) => s !== skill) });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Student Profile"
        description="Manage personal details, academic history, skills, certifications, resume, and career interests."
        breadcrumbs={[
          { label: "Student Portal", href: "/student" },
          { label: "My Profile" },
        ]}
      />

      {savedNotice && (
        <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-medium text-emerald-800">
          <CheckCircle2 className="h-4 w-4" /> Profile updates saved in prototype state.
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left Summary Card */}
        <div className="space-y-5">
          <Card className="p-6 text-center">
            <Avatar className="mx-auto h-20 w-20 text-lg">
              <AvatarFallback>{getInitials(currentStudent.name)}</AvatarFallback>
            </Avatar>
            <h2 className="mt-3 text-lg font-bold text-slate-900">{currentStudent.name}</h2>
            <p className="text-sm text-slate-600">{currentStudent.course}</p>
            <p className="text-xs text-slate-500">{currentStudent.collegeName}</p>
            <div className="mt-3 flex justify-center gap-2">
              <Badge variant="success">{currentStudent.status}</Badge>
              <Badge variant="info">CGPA {currentStudent.cgpa}</Badge>
            </div>
            <div className="mt-5 space-y-1.5 text-left">
              <div className="flex justify-between text-xs font-medium">
                <span className="text-slate-600">Profile Completion</span>
                <span className="text-blue-700">{currentStudent.profileCompletion}%</span>
              </div>
              <Progress value={currentStudent.profileCompletion} />
            </div>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Resume Document</CardTitle>
              <CardDescription>Visible to recruiters when you apply</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3">
                <FileText className="h-5 w-5 text-blue-700" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold text-slate-900">
                    {currentStudent.resumeFileName}
                  </p>
                  <p className="text-[11px] text-slate-500">PDF · 248 KB (Sample)</p>
                </div>
              </div>
              <Button variant="outline" size="sm" className="w-full" onClick={() => setSavedNotice(true)}>
                Upload Updated Resume (Demo)
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Career Interests</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {currentStudent.careerInterests.map((ci) => (
                <Badge key={ci} variant="teal">{ci}</Badge>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Right Edit Forms */}
        <div className="space-y-6 lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSave} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="stu-name">Full Name</Label>
                    <Input id="stu-name" value={name} onChange={(e) => setName(e.target.value)} />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="stu-email">Email Address</Label>
                    <Input id="stu-email" value={currentStudent.email} disabled className="bg-slate-50" />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="stu-phone">Phone Number</Label>
                    <Input id="stu-phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Location</Label>
                    <Input value={`${currentStudent.district}, ${currentStudent.state}`} disabled className="bg-slate-50" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="stu-bio">Professional Summary</Label>
                  <Textarea id="stu-bio" value={bio} onChange={(e) => setBio(e.target.value)} />
                </div>
                <div className="flex justify-end">
                  <Button type="submit">Save Profile Changes</Button>
                </div>
              </form>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Skills</CardTitle>
              <CardDescription>Add or remove technical and domain skills</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {currentStudent.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-800"
                  >
                    {skill}
                    <button
                      type="button"
                      onClick={() => removeSkill(skill)}
                      className="text-blue-600 hover:text-blue-900"
                      aria-label={`Remove ${skill}`}
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <Input
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  placeholder="Add a skill (e.g. Docker, Power BI)"
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addSkill();
                    }
                  }}
                />
                <Button type="button" variant="outline" onClick={addSkill}>
                  <Plus className="h-4 w-4" /> Add
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <GraduationCap className="h-5 w-5 text-blue-700" /> Educational Qualifications
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {currentStudent.education.map((edu) => (
                <div key={edu.id} className="rounded-lg border border-slate-200 p-4">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">{edu.level}</p>
                      <p className="text-xs text-slate-600">{edu.institution} · {edu.boardOrUniversity}</p>
                    </div>
                    <Badge variant="info">{edu.score}</Badge>
                  </div>
                  <p className="mt-1 text-xs text-slate-500">{edu.year}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5 text-teal-700" /> Certifications
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {currentStudent.certifications.map((cert) => (
                <div key={cert.id} className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 p-3.5">
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{cert.name}</p>
                    <p className="text-xs text-slate-500">{cert.issuer} · Issued {cert.issueDate}</p>
                  </div>
                  <Badge variant="outline" className="font-mono text-[11px]">{cert.credentialId}</Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
