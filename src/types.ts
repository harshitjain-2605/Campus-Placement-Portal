export type UserRole = 'guest' | 'student' | 'admin';

export type JobType = 'Full-Time' | 'Internship' | 'Internship + PPO';
export type JobTier = 'Super Dream' | 'Dream' | 'Standard';
export type ApplicationStatus = 'Applied' | 'Under Review' | 'Shortlisted' | 'Assessment' | 'Interview' | 'Selected' | 'Rejected';

export interface EligibilityCriteria {
  minCgpa: number;
  allowedBranches: string[];
  maxBacklogs: number;
  batchYear: number;
  min10thPercentage?: number;
  min12thPercentage?: number;
}

export interface JobOpportunity {
  id: string;
  companyId: string;
  companyName: string;
  companyLogo: string;
  roleTitle: string;
  jobType: JobType;
  tier: JobTier;
  ctc: string;
  stipend?: string;
  location: string;
  deadline: string; // YYYY-MM-DD
  driveDate: string;
  postedDate: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  skillsRequired: string[];
  eligibility: EligibilityCriteria;
  rounds: string[];
  applicantsCount: number;
  openingsCount: number;
  isBookmarked?: boolean;
  status?: 'Active' | 'Upcoming' | 'Closed' | 'Completed';
}

export interface ApplicationTimelineEvent {
  title: string;
  date: string;
  description: string;
  completed: boolean;
  current?: boolean;
}

export interface ApplicationRecord {
  id: string;
  jobId: string;
  studentId: string;
  studentName?: string;
  studentRoll?: string;
  studentBranch?: string;
  studentCgpa?: number;
  companyName: string;
  roleTitle: string;
  companyLogo: string;
  appliedDate: string;
  deadline?: string;
  status: ApplicationStatus;
  ctc: string;
  tier?: JobTier;
  lastUpdated: string;
  nextStepTitle?: string;
  nextStepDate?: string;
  assessmentLink?: string;
  interviewDetails?: {
    roundName: string;
    scheduledAt: string;
    locationOrLink: string;
    interviewer?: string;
    instructions?: string;
  };
  notes?: string;
  timeline: ApplicationTimelineEvent[];
}

export interface StudentProfile {
  id: string;
  name: string;
  rollNumber: string;
  email: string;
  phone: string;
  dateOfBirth?: string;
  address?: string;
  college: string;
  department: string;
  branch: string;
  degree: string;
  semester: number;
  batchYear: number;
  cgpa: number;
  tenthPercent: number;
  twelfthPercent: number;
  activeBacklogs: number;
  clearedBacklogs: number;
  careerSummary: string;
  resumeFileName: string;
  resumeUploadDate: string;
  skills: string[];
  preferredRoles: string[];
  preferredLocations: string[];
  linkedinUrl: string;
  githubUrl: string;
  portfolioUrl: string;
  profilePhotoUrl?: string;
  projects: {
    title: string;
    description: string;
    technologies: string[];
    link?: string;
  }[];
  certifications: {
    name: string;
    issuer: string;
    year: string;
  }[];
  placementStatus: 'Placed' | 'In Process' | 'Not Placed';
  placedCompany?: string;
  placedPackage?: string;
}

export interface Company {
  id: string;
  name: string;
  logo: string;
  industry: 'Technology' | 'Fintech & Banking' | 'Management Consulting' | 'Core Engineering' | 'Data & AI';
  category?: string;
  tier: JobTier;
  website: string;
  location: string;
  description: string;
  about?: string;
  pocName: string;
  pocEmail: string;
  pocPhone: string;
  totalHired: number;
  activeOpenings: number;
  totalApplications: number;
  status: 'Active' | 'Upcoming' | 'Completed' | 'Archived';
}

export type NotificationType =
  | 'job_posted'
  | 'profile_incomplete'
  | 'status_changed'
  | 'shortlisted'
  | 'interview_scheduled'
  | 'deadline_approaching'
  | 'selected'
  | 'announcement';

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  type: NotificationType;
  read: boolean;
  linkRoute?: string;
}

export interface ToastMessage {
  id: string;
  title: string;
  message: string;
  type?: 'success' | 'info' | 'warning' | 'danger' | 'prototype';
  duration?: number;
}

export interface ReportItem {
  id: string;
  title: string;
  category: 'Placement Summary' | 'Branch Analysis' | 'Recruiter Manifest' | 'Eligibility Audit';
  generatedDate: string;
  fileSize: string;
  format: 'PDF' | 'CSV' | 'XLSX';
  downloadCount: number;
}
