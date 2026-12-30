export type UserRole = "student" | "college" | "recruiter" | "admin";

export type VerificationStatus = "verified" | "pending" | "rejected";
export type InstitutionType = "Government" | "Private" | "Central University" | "State University" | "Institute of National Importance";
export type ApplicationStatus = "Applied" | "Under Review" | "Shortlisted" | "Interview Scheduled" | "Offered" | "Rejected";
export type AssessmentStatus = "Live" | "Upcoming" | "Completed" | "Draft";
export type JobStatus = "Active" | "Draft" | "Closed" | "Expired";

export interface CourseItem {
  id: string;
  name: string;
  degree: string;
  duration: string;
  department: string;
  intake: number;
  annualFee: number;
  eligibility: string;
}

export interface College {
  id: string;
  name: string;
  shortName: string;
  tagline: string;
  type: InstitutionType;
  state: string;
  district: string;
  city: string;
  established: number;
  affiliation: string;
  accreditation: string;
  nirfRank?: string;
  website: string;
  email: string;
  phone: string;
  address: string;
  rating: number;
  reviewCount: number;
  studentsCount: number;
  placementRate: number;
  averagePackageLPA: number;
  highestPackageLPA: number;
  verified: boolean;
  featured: boolean;
  status: VerificationStatus;
  overview: string;
  admissionInfo: string;
  facilities: string[];
  popularCourses: string[];
  courses: CourseItem[];
  accentColor: string;
}

export interface Company {
  id: string;
  name: string;
  industry: string;
  headquarters: string;
  locations: string[];
  size: string;
  website: string;
  email: string;
  phone: string;
  description: string;
  founded: number;
  verified: boolean;
  status: VerificationStatus;
  activeJobs: number;
  totalHires: number;
  accentColor: string;
}

export interface Job {
  id: string;
  title: string;
  companyId: string;
  companyName: string;
  industry: string;
  location: string;
  workMode: "On-site" | "Hybrid" | "Remote";
  type: "Full-time" | "Internship" | "Graduate Trainee";
  experience: string;
  salaryMinLPA: number;
  salaryMaxLPA: number;
  openings: number;
  deadline: string;
  postedAt: string;
  status: JobStatus;
  description: string;
  responsibilities: string[];
  eligibility: string[];
  qualifications: string[];
  skills: string[];
  applicantsCount: number;
  shortlistedCount: number;
}

export interface StudentEducation {
  id: string;
  level: string;
  institution: string;
  boardOrUniversity: string;
  year: string;
  score: string;
}

export interface StudentCertification {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  credentialId: string;
}

export interface Student {
  id: string;
  name: string;
  email: string;
  phone: string;
  rollNumber: string;
  collegeId: string;
  collegeName: string;
  department: string;
  course: string;
  semester: string;
  graduationYear: number;
  cgpa: number;
  state: string;
  district: string;
  skills: string[];
  careerInterests: string[];
  profileCompletion: number;
  status: "Active" | "Placed" | "Inactive";
  assessmentsTaken: number;
  averageScore: number;
  resumeFileName: string;
  bio: string;
  education: StudentEducation[];
  certifications: StudentCertification[];
  matchScoreDemo?: number;
}

export interface QuestionOption {
  id: string;
  text: string;
}

export interface Question {
  id: string;
  category: string;
  subject: string;
  difficulty: "Easy" | "Medium" | "Hard";
  type: "MCQ" | "Descriptive";
  text: string;
  options: QuestionOption[];
  correctOptionId: string;
  marks: number;
  explanation: string;
  status: "Approved" | "Pending Review" | "Draft";
  createdAt: string;
}

export interface Assessment {
  id: string;
  title: string;
  code: string;
  category: string;
  collegeName: string;
  scheduledDate: string;
  durationMinutes: number;
  totalMarks: number;
  passingMarks: number;
  questionCount: number;
  status: AssessmentStatus;
  enrolledCount: number;
  attemptedCount: number;
  averageScore?: number;
  instructions: string[];
  questionIds: string[];
}

export interface JobApplication {
  id: string;
  jobId: string;
  jobTitle: string;
  companyName: string;
  studentId: string;
  studentName: string;
  collegeName: string;
  course: string;
  cgpa: number;
  appliedDate: string;
  status: ApplicationStatus;
  interviewDate?: string;
  matchScoreDemo: number;
  notes?: string;
}

export interface PlacementRecord {
  id: string;
  studentName: string;
  rollNumber: string;
  department: string;
  companyName: string;
  role: string;
  packageLPA: number;
  location: string;
  offerDate: string;
  status: "Accepted" | "Offered" | "Pending";
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  portal: UserRole;
}

export interface PlatformCategory {
  id: string;
  name: string;
  type: "Course" | "Academic" | "Job" | "Assessment";
  count: number;
  status: "Active" | "Inactive";
  description: string;
}

export interface RoleDefinition {
  id: string;
  name: string;
  usersCount: number;
  description: string;
  permissions: string[];
}
