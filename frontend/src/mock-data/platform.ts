import { NotificationItem, PlatformCategory, RoleDefinition } from "@/types";

export const MOCK_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "n-1",
    title: "Interview Shortlist Updated",
    message: "Brahmaputra Digital Systems shortlisted you for the Junior Full-Stack Engineer role.",
    time: "2 hours ago",
    read: false,
    portal: "student",
  },
  {
    id: "n-2",
    title: "Live Assessment Reminder",
    message: "Campus Placement Readiness Test (PRT-2026-CS01) is open for demonstration.",
    time: "5 hours ago",
    read: false,
    portal: "student",
  },
  {
    id: "n-3",
    title: "New Recruiter Drive Request",
    message: "Kamarupa FinServe requested a placement drive slot for Jan 2027.",
    time: "1 day ago",
    read: false,
    portal: "college",
  },
  {
    id: "n-4",
    title: "New Applicants Received",
    message: "14 new candidates applied to Junior Full-Stack Software Engineer.",
    time: "3 hours ago",
    read: false,
    portal: "recruiter",
  },
  {
    id: "n-5",
    title: "Pending Verification Queue",
    message: "1 college and 1 company are awaiting administrative review.",
    time: "1 hour ago",
    read: false,
    portal: "admin",
  },
];

export const MOCK_CATEGORIES: PlatformCategory[] = [
  { id: "cat-1", name: "Engineering & Technology", type: "Course", count: 48, status: "Active", description: "B.Tech, M.Tech, Diploma, and Core Engineering tracks." },
  { id: "cat-2", name: "Management & Commerce", type: "Course", count: 32, status: "Active", description: "BBA, MBA, PGDM, and Finance programs." },
  { id: "cat-3", name: "Computer Applications & IT", type: "Course", count: 29, status: "Active", description: "BCA, MCA, B.Sc CS, and Data Science." },
  { id: "cat-4", name: "Sciences & Research", type: "Academic", count: 41, status: "Active", description: "Physics, Biotechnology, Chemistry, and Environmental Science." },
  { id: "cat-5", name: "Software Development", type: "Job", count: 64, status: "Active", description: "Frontend, Backend, Full-Stack, QA, and Cloud roles." },
  { id: "cat-6", name: "Energy & Core Engineering", type: "Job", count: 27, status: "Active", description: "PSU, refinery, civil, and mechanical trainee roles." },
  { id: "cat-7", name: "Placement Readiness", type: "Assessment", count: 19, status: "Active", description: "Standardized aptitude and technical screening tests." },
  { id: "cat-8", name: "AI-Assisted Topic Quizzes", type: "Assessment", count: 12, status: "Active", description: "Drafted by educators using human-in-the-loop review." },
];

export const MOCK_ROLES: RoleDefinition[] = [
  {
    id: "role-super-admin",
    name: "Super Administrator",
    usersCount: 3,
    description: "Full platform governance across verification, analytics, roles, and configuration.",
    permissions: ["All Modules", "User Management", "Institution Verification", "System Settings", "Audit Logs"],
  },
  {
    id: "role-college-admin",
    name: "College Administrator",
    usersCount: 28,
    description: "Manages institution profile, students, question banks, assessments, and placements.",
    permissions: ["Institution Profile", "Student Directory", "Question Bank", "Assessments", "Placement Cell"],
  },
  {
    id: "role-recruiter",
    name: "Company Recruiter",
    usersCount: 46,
    description: "Posts jobs, reviews applicants, conducts shortlisting, and explores matching previews.",
    permissions: ["Company Profile", "Job Postings", "Applicant Tracking", "AI Match Preview"],
  },
  {
    id: "role-student",
    name: "Student",
    usersCount: 12840,
    description: "Discovers colleges, builds profile, attempts assessments, and applies for opportunities.",
    permissions: ["College Discovery", "Student Profile", "Assessments", "Job Applications", "AI Guidance"],
  },
];

export const REGISTRATION_TREND_DATA = [
  { month: "Jul", students: 920, colleges: 4, companies: 6 },
  { month: "Aug", students: 1450, colleges: 6, companies: 9 },
  { month: "Sep", students: 2180, colleges: 9, companies: 14 },
  { month: "Oct", students: 3020, colleges: 12, companies: 19 },
  { month: "Nov", students: 4210, colleges: 15, companies: 25 },
  { month: "Dec", students: 5480, colleges: 18, companies: 31 },
];

export const PLACEMENT_BY_DEPT_DATA = [
  { dept: "CSE / IT", placed: 88, total: 96 },
  { dept: "ECE", placed: 64, total: 76 },
  { dept: "Mechanical", placed: 59, total: 72 },
  { dept: "Civil", placed: 42, total: 64 },
  { dept: "MBA", placed: 48, total: 55 },
];

export const ASSESSMENT_PERFORMANCE_DATA = [
  { topic: "DSA", score: 82, avg: 71 },
  { topic: "SQL", score: 89, avg: 74 },
  { topic: "Aptitude", score: 78, avg: 69 },
  { topic: "Web Dev", score: 91, avg: 76 },
  { topic: "Cloud", score: 72, avg: 64 },
];

export const MONTHLY_JOBS_DATA = [
  { month: "Jul", jobs: 22, applications: 420 },
  { month: "Aug", jobs: 31, applications: 690 },
  { month: "Sep", jobs: 38, applications: 880 },
  { month: "Oct", jobs: 44, applications: 1120 },
  { month: "Nov", jobs: 53, applications: 1480 },
  { month: "Dec", jobs: 61, applications: 1840 },
];
