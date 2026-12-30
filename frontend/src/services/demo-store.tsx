"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import {
  College,
  Company,
  Job,
  JobApplication,
  Question,
  Assessment,
  PlatformCategory,
  VerificationStatus,
  ApplicationStatus,
  Student,
  NotificationItem,
} from "@/types";
import { MOCK_COLLEGES } from "@/mock-data/colleges";
import { MOCK_COMPANIES, MOCK_JOBS } from "@/mock-data/jobs";
import { MOCK_STUDENTS, MOCK_APPLICATIONS, MOCK_CURRENT_STUDENT_ID } from "@/mock-data/students";
import { MOCK_QUESTIONS, MOCK_ASSESSMENTS } from "@/mock-data/assessments";
import { MOCK_CATEGORIES, MOCK_NOTIFICATIONS } from "@/mock-data/platform";

interface DemoStoreState {
  colleges: College[];
  companies: Company[];
  jobs: Job[];
  students: Student[];
  applications: JobApplication[];
  questions: Question[];
  assessments: Assessment[];
  categories: PlatformCategory[];
  notifications: NotificationItem[];
  savedCollegeIds: string[];
  currentStudent: Student;

  // Actions
  toggleSaveCollege: (collegeId: string) => void;
  applyToJob: (jobId: string) => boolean;
  updateApplicationStatus: (appId: string, status: ApplicationStatus, notes?: string) => void;
  updateStudentProfile: (updates: Partial<Student>) => void;
  addQuestion: (question: Omit<Question, "id" | "createdAt">) => void;
  updateQuestion: (id: string, updates: Partial<Question>) => void;
  deleteQuestion: (id: string) => void;
  addAssessment: (assessment: Omit<Assessment, "id" | "enrolledCount" | "attemptedCount">) => void;
  addJob: (job: Omit<Job, "id" | "postedAt" | "applicantsCount" | "shortlistedCount">) => void;
  updateJob: (id: string, updates: Partial<Job>) => void;
  setCollegeStatus: (id: string, status: VerificationStatus) => void;
  setCompanyStatus: (id: string, status: VerificationStatus) => void;
  addCategory: (cat: Omit<PlatformCategory, "id">) => void;
  deleteCategory: (id: string) => void;
  markNotificationRead: (id: string) => void;
  resetDemoData: () => void;
}

const DemoStoreContext = createContext<DemoStoreState | null>(null);

const STORAGE_KEY = "growthweave_demo_v1";

export function DemoStoreProvider({ children }: { children: React.ReactNode }) {
  const [colleges, setColleges] = useState<College[]>(MOCK_COLLEGES);
  const [companies, setCompanies] = useState<Company[]>(MOCK_COMPANIES);
  const [jobs, setJobs] = useState<Job[]>(MOCK_JOBS);
  const [students, setStudents] = useState<Student[]>(MOCK_STUDENTS);
  const [applications, setApplications] = useState<JobApplication[]>(MOCK_APPLICATIONS);
  const [questions, setQuestions] = useState<Question[]>(MOCK_QUESTIONS);
  const [assessments, setAssessments] = useState<Assessment[]>(MOCK_ASSESSMENTS);
  const [categories, setCategories] = useState<PlatformCategory[]>(MOCK_CATEGORIES);
  const [notifications, setNotifications] = useState<NotificationItem[]>(MOCK_NOTIFICATIONS);
  const [savedCollegeIds, setSavedCollegeIds] = useState<string[]>([
    "col-iit-guwahati",
    "col-gauhati-univ",
  ]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.colleges) setColleges(parsed.colleges);
        if (parsed.companies) setCompanies(parsed.companies);
        if (parsed.students) setStudents(parsed.students);
        if (parsed.categories) setCategories(parsed.categories);
        if (parsed.notifications) setNotifications(parsed.notifications);
        if (parsed.savedCollegeIds) setSavedCollegeIds(parsed.savedCollegeIds);
        if (parsed.applications) setApplications(parsed.applications);
        if (parsed.questions) setQuestions(parsed.questions);
        if (parsed.assessments) setAssessments(parsed.assessments);
        if (parsed.jobs) setJobs(parsed.jobs);
      }
    } catch {
      // ignore invalid storage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          colleges,
          companies,
          students,
          categories,
          notifications,
          savedCollegeIds,
          applications,
          questions,
          assessments,
          jobs,
        })
      );
    } catch {
      // ignore quota errors
    }
  }, [
    hydrated,
    colleges,
    companies,
    students,
    categories,
    notifications,
    savedCollegeIds,
    applications,
    questions,
    assessments,
    jobs,
  ]);

  const currentStudent =
    students.find((s) => s.id === MOCK_CURRENT_STUDENT_ID) ?? students[0];

  const toggleSaveCollege = (collegeId: string) => {
    setSavedCollegeIds((prev) =>
      prev.includes(collegeId)
        ? prev.filter((id) => id !== collegeId)
        : [...prev, collegeId]
    );
  };

  const applyToJob = (jobId: string): boolean => {
    const exists = applications.some(
      (a) => a.jobId === jobId && a.studentId === currentStudent.id
    );
    if (exists) return false;
    const job = jobs.find((j) => j.id === jobId);
    if (!job) return false;
    const newApp: JobApplication = {
      id: `app-${Date.now()}`,
      jobId: job.id,
      jobTitle: job.title,
      companyName: job.companyName,
      studentId: currentStudent.id,
      studentName: currentStudent.name,
      collegeName: currentStudent.collegeName,
      course: currentStudent.course,
      cgpa: currentStudent.cgpa,
      appliedDate: new Date().toISOString().split("T")[0],
      status: "Applied",
      matchScoreDemo: Math.floor(78 + Math.random() * 18),
    };
    setApplications((prev) => [newApp, ...prev]);
    setJobs((prev) =>
      prev.map((j) =>
        j.id === jobId ? { ...j, applicantsCount: j.applicantsCount + 1 } : j
      )
    );
    return true;
  };

  const updateApplicationStatus = (
    appId: string,
    status: ApplicationStatus,
    notes?: string
  ) => {
    setApplications((prev) =>
      prev.map((a) => (a.id === appId ? { ...a, status, ...(notes !== undefined ? { notes } : {}) } : a))
    );
  };

  const updateStudentProfile = (updates: Partial<Student>) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === currentStudent.id ? { ...s, ...updates } : s))
    );
  };

  const addQuestion = (question: Omit<Question, "id" | "createdAt">) => {
    const newQ: Question = {
      ...question,
      id: `q-${Date.now()}`,
      createdAt: new Date().toISOString().split("T")[0],
    };
    setQuestions((prev) => [newQ, ...prev]);
  };

  const updateQuestion = (id: string, updates: Partial<Question>) => {
    setQuestions((prev) => prev.map((q) => (q.id === id ? { ...q, ...updates } : q)));
  };

  const deleteQuestion = (id: string) => {
    setQuestions((prev) => prev.filter((q) => q.id !== id));
  };

  const addAssessment = (
    assessment: Omit<Assessment, "id" | "enrolledCount" | "attemptedCount">
  ) => {
    const newA: Assessment = {
      ...assessment,
      id: `asm-${Date.now()}`,
      enrolledCount: 0,
      attemptedCount: 0,
    };
    setAssessments((prev) => [newA, ...prev]);
  };

  const addJob = (
    job: Omit<Job, "id" | "postedAt" | "applicantsCount" | "shortlistedCount">
  ) => {
    const newJob: Job = {
      ...job,
      id: `job-${Date.now()}`,
      postedAt: new Date().toISOString().split("T")[0],
      applicantsCount: 0,
      shortlistedCount: 0,
    };
    setJobs((prev) => [newJob, ...prev]);
  };

  const updateJob = (id: string, updates: Partial<Job>) => {
    setJobs((prev) => prev.map((j) => (j.id === id ? { ...j, ...updates } : j)));
  };

  const setCollegeStatus = (id: string, status: VerificationStatus) => {
    setColleges((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, status, verified: status === "verified" } : c
      )
    );
  };

  const setCompanyStatus = (id: string, status: VerificationStatus) => {
    setCompanies((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, status, verified: status === "verified" } : c
      )
    );
  };

  const addCategory = (cat: Omit<PlatformCategory, "id">) => {
    setCategories((prev) => [{ ...cat, id: `cat-${Date.now()}` }, ...prev]);
  };

  const deleteCategory = (id: string) => {
    setCategories((prev) => prev.filter((c) => c.id !== id));
  };

  const markNotificationRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const resetDemoData = () => {
    window.localStorage.removeItem(STORAGE_KEY);
    setColleges(MOCK_COLLEGES);
    setCompanies(MOCK_COMPANIES);
    setJobs(MOCK_JOBS);
    setStudents(MOCK_STUDENTS);
    setApplications(MOCK_APPLICATIONS);
    setQuestions(MOCK_QUESTIONS);
    setAssessments(MOCK_ASSESSMENTS);
    setCategories(MOCK_CATEGORIES);
    setNotifications(MOCK_NOTIFICATIONS);
    setSavedCollegeIds(["col-iit-guwahati", "col-gauhati-univ"]);
  };

  return (
    <DemoStoreContext.Provider
      value={{
        colleges,
        companies,
        jobs,
        students,
        applications,
        questions,
        assessments,
        categories,
        notifications,
        savedCollegeIds,
        currentStudent,
        toggleSaveCollege,
        applyToJob,
        updateApplicationStatus,
        updateStudentProfile,
        addQuestion,
        updateQuestion,
        deleteQuestion,
        addAssessment,
        addJob,
        updateJob,
        setCollegeStatus,
        setCompanyStatus,
        addCategory,
        deleteCategory,
        markNotificationRead,
        resetDemoData,
      }}
    >
      {children}
    </DemoStoreContext.Provider>
  );
}

export function useDemoStore() {
  const ctx = useContext(DemoStoreContext);
  if (!ctx) {
    throw new Error("useDemoStore must be used inside DemoStoreProvider");
  }
  return ctx;
}
