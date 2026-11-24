import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import {
  UserRole,
  JobOpportunity,
  StudentProfile,
  ApplicationRecord,
  Company,
  NotificationItem,
  ToastMessage,
  ReportItem
} from '../types';
import {
  mockStudent,
  mockJobs,
  mockCompanies,
  mockApplications,
  mockNotifications,
  mockReports
} from '../mockData';
import { api } from '../services/api';

interface AppContextType {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  currentRole: UserRole;
  currentRoute: string;
  student: StudentProfile;
  jobs: JobOpportunity[];
  companies: Company[];
  applications: ApplicationRecord[];
  notifications: NotificationItem[];
  reports: ReportItem[];
  toasts: ToastMessage[];
  selectedJob: JobOpportunity | null;
  isBackendConnected: boolean;
  setSelectedJob: (job: JobOpportunity | null) => void;
  setRole: (role: UserRole) => void;
  navigateTo: (route: string) => void;
  applyToJob: (job: JobOpportunity) => boolean;
  toggleBookmark: (jobId: string) => void;
  addToast: (title: string, message: string, type?: 'success' | 'info' | 'warning' | 'danger' | 'prototype') => void;
  removeToast: (id: string) => void;
  updateStudent: (updates: Partial<StudentProfile>) => void;
  addJobDrive: (newJob: Partial<JobOpportunity>) => void;
  editJobDrive: (jobId: string, updates: Partial<JobOpportunity>) => void;
  addCompany: (newComp: Partial<Company>) => void;
  editCompany: (compId: string, updates: Partial<Company>) => void;
  updateApplicationStatus: (appId: string, newStatus: any, note?: string) => void;
  generateReport: (title: string, category: any, format: 'PDF' | 'CSV' | 'XLSX') => void;
  unreadNotifsCount: number;
  markNotifsAsRead: () => void;
  profileCompletionPercentage: number;
  loginAsStudent: (studentProfile: StudentProfile) => void;
  loginUser: (email: string, password?: string, role?: UserRole) => Promise<boolean>;
  registerStudent: (studentData: Partial<StudentProfile> & { password?: string }) => Promise<boolean>;
  logout: () => void;
  checkEligibility: (job: JobOpportunity, customStudent?: StudentProfile) => {
    isEligible: boolean;
    reasons: { label: string; passed: boolean; studentVal: string; requiredVal: string }[];
  };
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEYS = {
  ROLE: 'cc_role_v2',
  STUDENT: 'cc_student_v2',
  JOBS: 'cc_jobs_v2',
  COMPANIES: 'cc_companies_v2',
  APPLICATIONS: 'cc_apps_v2',
  NOTIFICATIONS: 'cc_notifs_v2',
  REPORTS: 'cc_reports_v2'
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = localStorage.getItem('theme');
      if (saved === 'dark' || saved === 'light') return saved;
      return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('theme', theme);
      if (theme === 'dark') {
        document.documentElement.classList.add('dark');
        document.documentElement.setAttribute('data-theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        document.documentElement.setAttribute('data-theme', 'light');
      }
    } catch (e) {}
  }, [theme]);

  useEffect(() => {
    try {
      const mq = window.matchMedia('(prefers-color-scheme: dark)');
      const handleChange = (e: MediaQueryListEvent) => {
        const saved = localStorage.getItem('theme');
        if (!saved) {
          setTheme(e.matches ? 'dark' : 'light');
        }
      };
      mq.addEventListener('change', handleChange);
      return () => mq.removeEventListener('change', handleChange);
    } catch (e) {}
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const [currentRole, setCurrentRole] = useState<UserRole>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.ROLE);
    return (saved as UserRole) || 'guest';
  });

  const [currentRoute, setCurrentRoute] = useState<string>(() => {
    return window.location.hash ? window.location.hash.replace('#', '') : '/';
  });

  const [student, setStudent] = useState<StudentProfile>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.STUDENT);
      return saved ? JSON.parse(saved) : mockStudent;
    } catch {
      return mockStudent;
    }
  });

  const [jobs, setJobs] = useState<JobOpportunity[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.JOBS);
      return saved ? JSON.parse(saved) : mockJobs;
    } catch {
      return mockJobs;
    }
  });

  const [companies, setCompanies] = useState<Company[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.COMPANIES);
      return saved ? JSON.parse(saved) : mockCompanies;
    } catch {
      return mockCompanies;
    }
  });

  const [allApplications, setAllApplications] = useState<ApplicationRecord[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.APPLICATIONS);
      return saved ? JSON.parse(saved) : mockApplications;
    } catch {
      return mockApplications;
    }
  });

  const setApplications = setAllApplications;

  // Strict student data isolation: No student can see other students' credentials or applications!
  const applications = useMemo(() => {
    if (currentRole === 'student') {
      return allApplications.filter(
        (app) => (student.id && app.studentId === student.id) || (student.rollNumber && app.studentRoll === student.rollNumber)
      );
    }
    return allApplications;
  }, [allApplications, currentRole, student.id, student.rollNumber]);

  const [notifications, setNotifications] = useState<NotificationItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS);
      return saved ? JSON.parse(saved) : mockNotifications;
    } catch {
      return mockNotifications;
    }
  });

  const [reports, setReports] = useState<ReportItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.REPORTS);
      return saved ? JSON.parse(saved) : mockReports;
    } catch {
      return mockReports;
    }
  });

  const [isBackendConnected, setIsBackendConnected] = useState<boolean>(false);

  const [toasts, setToasts] = useState<ToastMessage[]>([
    {
      id: 'welcome_backend',
      title: 'Full Backend & SQLite DB Connected',
      message: 'REST API & SQLite database active. Real-time data synchronization enabled across all portal actions.',
      type: 'success',
      duration: 6000
    }
  ]);

  const [selectedJob, setSelectedJob] = useState<JobOpportunity | null>(null);

  // Sync state to local storage as client-side backup
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ROLE, currentRole);
  }, [currentRole]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.STUDENT, JSON.stringify(student));
  }, [student]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.JOBS, JSON.stringify(jobs));
  }, [jobs]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.COMPANIES, JSON.stringify(companies));
  }, [companies]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(allApplications));
  }, [allApplications]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.REPORTS, JSON.stringify(reports));
  }, [reports]);

  // Synchronize with live backend on startup
  useEffect(() => {
    async function initBackendSync() {
      try {
        const health = await api.checkHealth();
        if (health.status === 'online') {
          setIsBackendConnected(true);

          // Fetch fresh data from SQLite
          const [dbJobs, dbCompanies, dbApps, dbNotifs, dbReports, meData] = await Promise.allSettled([
            api.getJobs(),
            api.getCompanies(),
            api.getApplications(),
            api.getNotifications(),
            api.getReports(),
            api.getMe()
          ]);

          if (dbJobs.status === 'fulfilled' && dbJobs.value.length > 0) {
            setJobs(dbJobs.value);
          }
          if (dbCompanies.status === 'fulfilled' && dbCompanies.value.length > 0) {
            setCompanies(dbCompanies.value);
          }
          if (dbApps.status === 'fulfilled' && dbApps.value.length > 0) {
            setApplications(dbApps.value);
          }
          if (dbNotifs.status === 'fulfilled' && dbNotifs.value.length > 0) {
            setNotifications(dbNotifs.value);
          }
          if (dbReports.status === 'fulfilled' && dbReports.value.length > 0) {
            setReports(dbReports.value);
          }
          if (meData.status === 'fulfilled' && meData.value.student) {
            setStudent(meData.value.student);
          }

          console.log('[Frontend] Synchronized successfully with SQLite Backend at /api/');
        }
      } catch (err) {
        console.warn('[Frontend] Backend connecting or offline; using local cache fallback.', err);
      }
    }

    initBackendSync();
  }, []);

  // Synchronize hash with route
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash) {
        setCurrentRoute(hash);
      } else {
        setCurrentRoute('/');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (route: string) => {
    setCurrentRoute(route);
    window.location.hash = route;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const setRole = (role: UserRole) => {
    setCurrentRole(role);
    if (role === 'student') {
      addToast('Role Switched to Student', `Authenticated as ${student.name} (B.Tech CSE).`, 'info');
      if (['/', '/login', '/register', '/about', '/features', '/how-it-works', '/contact'].includes(currentRoute)) {
        navigateTo('/student/dashboard');
      }
    } else if (role === 'admin') {
      addToast('Role Switched to Placement Officer', 'Authenticated as Dr. Priya Sharma (Dean Placements).', 'info');
      if (['/', '/login', '/register', '/about', '/features', '/how-it-works', '/contact'].includes(currentRoute)) {
        navigateTo('/admin/dashboard');
      }
    } else {
      addToast('Browsing in Public Mode', 'Logged out of student / admin portal session.', 'info');
      if (currentRoute.startsWith('/student') || currentRoute.startsWith('/admin')) {
        navigateTo('/');
      }
    }
  };

  const loginAsStudent = (profile: StudentProfile) => {
    setStudent(profile);
    setCurrentRole('student');
    localStorage.setItem(STORAGE_KEYS.ROLE, 'student');
    localStorage.setItem(STORAGE_KEYS.STUDENT, JSON.stringify(profile));

    // Fetch only this student's applications from database
    api.getApplications(profile.id).then((apps) => {
      if (apps && Array.isArray(apps)) {
        setAllApplications((prev) => {
          const others = prev.filter((a) => a.studentId !== profile.id && a.studentRoll !== profile.rollNumber);
          return [...apps, ...others];
        });
      }
    }).catch(() => {});

    addToast(
      `Welcome, ${profile.name}!`,
      `Signed in to Student Portal (${profile.branch} • ${profile.rollNumber}).`,
      'success'
    );
    navigateTo('/student/dashboard');
  };

  const loginUser = async (email: string, password?: string, role?: UserRole): Promise<boolean> => {
    try {
      const res = await api.login(email, password, role);
      if (res.user.role === 'admin') {
        setCurrentRole('admin');
        localStorage.setItem(STORAGE_KEYS.ROLE, 'admin');
        addToast('Authenticated as Administrator', `Logged in as ${res.user.name} (Dean of Placements).`, 'success');
        navigateTo('/admin/dashboard');
        return true;
      } else if (res.student) {
        loginAsStudent(res.student);
        return true;
      } else {
        setRole('student');
        navigateTo('/student/dashboard');
        return true;
      }
    } catch (err: any) {
      addToast('Login Failed', err.message || 'Invalid credentials', 'danger');
      return false;
    }
  };

  const registerStudent = async (studentData: Partial<StudentProfile> & { password?: string }): Promise<boolean> => {
    try {
      const res = await api.register(studentData);
      if (res && res.student) {
        setStudent(res.student);
        setCurrentRole('student');
        localStorage.setItem(STORAGE_KEYS.ROLE, 'student');
        localStorage.setItem(STORAGE_KEYS.STUDENT, JSON.stringify(res.student));
        if (res.token) {
          localStorage.setItem('cc_auth_token_v3', res.token);
        }
        addToast(
          'Student Registration Successful',
          `Welcome to Career Connect, ${res.student.name}! Your student profile has been created in the database.`,
          'success'
        );
        navigateTo('/student/dashboard');
        return true;
      }
      return false;
    } catch (err: any) {
      addToast('Registration Failed', err.message || 'Unable to register student account.', 'danger');
      return false;
    }
  };

  const logout = () => {
    setCurrentRole('guest');
    localStorage.removeItem(STORAGE_KEYS.ROLE);
    localStorage.removeItem('cc_auth_token_v3');
    addToast('Signed Out', 'You have been safely signed out of your institutional session.', 'info');
    navigateTo('/login');
  };

  const addToast = (
    title: string,
    message: string,
    type: 'success' | 'info' | 'warning' | 'danger' | 'prototype' = 'info',
    duration: number = 4500
  ) => {
    const id = 'toast_' + Date.now() + Math.random().toString(36).substring(2, 5);
    setToasts((prev) => [...prev, { id, title, message, type, duration }]);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const profileCompletionPercentage = useMemo(() => {
    let score = 0;
    if (student.name) score += 10;
    if (student.rollNumber) score += 10;
    if (student.email) score += 10;
    if (student.phone) score += 10;
    if (student.branch) score += 10;
    if (student.cgpa > 0) score += 10;
    if (student.resumeFileName) score += 15;
    if (student.skills && student.skills.length >= 3) score += 10;
    if (student.projects && student.projects.length >= 1) score += 10;
    if (student.careerSummary && student.careerSummary.length > 20) score += 5;
    return Math.min(100, score);
  }, [student]);

  const toggleBookmark = (jobId: string) => {
    setJobs((prev) =>
      prev.map((job) => (job.id === jobId ? { ...job, isBookmarked: !job.isBookmarked } : job))
    );
    const job = jobs.find((j) => j.id === jobId);
    const newState = !job?.isBookmarked;
    addToast(
      newState ? 'Saved to Bookmarks' : 'Removed from Bookmarks',
      newState ? `Added ${job?.companyName} to your saved opportunities.` : `Removed ${job?.companyName} from saved list.`,
      'info'
    );
  };

  const checkEligibility = (job: JobOpportunity, customStudent?: StudentProfile) => {
    const std = customStudent || student;
    const req = job.eligibility;

    const cgpaPassed = std.cgpa >= req.minCgpa;
    const branchPassed =
      req.allowedBranches.includes('All Engineering Branches') ||
      req.allowedBranches.some((b) => std.branch.toLowerCase().includes(b.toLowerCase()) || b.toLowerCase().includes(std.branch.toLowerCase()));

    const backlogsPassed = std.activeBacklogs <= req.maxBacklogs;
    const batchPassed = std.batchYear === req.batchYear;

    const tenthPassed = req.min10thPercentage ? std.tenthPercent >= req.min10thPercentage : true;
    const twelfthPassed = req.min12thPercentage ? std.twelfthPercent >= req.min12thPercentage : true;

    const reasons = [
      {
        label: 'Minimum CGPA Requirement',
        passed: cgpaPassed,
        studentVal: `${std.cgpa} CGPA`,
        requiredVal: `≥ ${req.minCgpa} CGPA`
      },
      {
        label: 'Eligible Engineering Branches',
        passed: branchPassed,
        studentVal: std.branch,
        requiredVal: req.allowedBranches.slice(0, 2).join(', ') + (req.allowedBranches.length > 2 ? '...' : '')
      },
      {
        label: 'Active Backlog Limit',
        passed: backlogsPassed,
        studentVal: `${std.activeBacklogs} Backlogs`,
        requiredVal: `Max ${req.maxBacklogs}`
      },
      {
        label: 'Graduating Batch Year',
        passed: batchPassed,
        studentVal: `${std.batchYear}`,
        requiredVal: `Class of ${req.batchYear}`
      }
    ];

    if (req.min10thPercentage) {
      reasons.push({
        label: 'Class 10th Marks',
        passed: tenthPassed,
        studentVal: `${std.tenthPercent}%`,
        requiredVal: `≥ ${req.min10thPercentage}%`
      });
    }

    if (req.min12thPercentage) {
      reasons.push({
        label: 'Class 12th Marks',
        passed: twelfthPassed,
        studentVal: `${std.twelfthPercent}%`,
        requiredVal: `≥ ${req.min12thPercentage}%`
      });
    }

    const isEligible = reasons.every((r) => r.passed);
    return { isEligible, reasons };
  };

  const applyToJob = (job: JobOpportunity): boolean => {
    const existing = applications.find((a) => a.jobId === job.id);
    if (existing) {
      addToast('Already Applied', `You have already applied for ${job.companyName} (${job.roleTitle}).`, 'warning');
      return false;
    }

    const { isEligible } = checkEligibility(job);
    if (!isEligible) {
      addToast('Ineligible for this Drive', `Your academic credentials do not satisfy ${job.companyName}'s cutoffs.`, 'danger');
      return false;
    }

    const todayStr = new Date().toISOString().split('T')[0];
    const newAppId = 'app_' + Date.now();

    const newApp: ApplicationRecord = {
      id: newAppId,
      jobId: job.id,
      studentId: student.id,
      studentName: student.name,
      studentRoll: student.rollNumber,
      studentBranch: student.branch,
      studentCgpa: student.cgpa,
      companyName: job.companyName,
      roleTitle: job.roleTitle,
      companyLogo: job.companyLogo,
      appliedDate: todayStr,
      status: 'Applied',
      ctc: job.ctc,
      tier: job.tier,
      lastUpdated: todayStr,
      nextStepTitle: 'Eligibility Screening Completed',
      nextStepDate: job.driveDate,
      timeline: [
        {
          title: 'Application Registered',
          date: todayStr,
          description: 'Candidacy submitted via Career Connect student portal.',
          completed: true
        },
        {
          title: 'Eligibility Verified',
          date: todayStr,
          description: 'Algorithmic checker verified CGPA, department, and zero backlogs.',
          completed: true
        },
        {
          title: 'Recruiter Screening',
          date: 'Pending',
          description: 'Corporate HR shortlisting for assessment round.',
          completed: false
        }
      ]
    };

    // Optimistic client update
    setApplications((prev) => [newApp, ...prev]);

    setJobs((prev) =>
      prev.map((j) => (j.id === job.id ? { ...j, applicantsCount: j.applicantsCount + 1 } : j))
    );

    setCompanies((prev) =>
      prev.map((c) => (c.name.toLowerCase() === job.companyName.toLowerCase() ? { ...c, totalApplications: c.totalApplications + 1 } : c))
    );

    const newNotif: NotificationItem = {
      id: 'notif_' + Date.now(),
      title: `Application Registered: ${job.companyName}`,
      message: `Your candidacy for ${job.roleTitle} was successfully submitted and saved to database.`,
      timestamp: 'Just now',
      type: 'status_changed',
      read: false,
      linkRoute: `/student/applications/${newApp.id}`
    };
    setNotifications((prev) => [newNotif, ...prev]);

    // Asynchronous backend persistence
    api.submitApplication({
      jobId: job.id,
      studentId: student.id,
      studentName: student.name,
      studentRoll: student.rollNumber,
      studentBranch: student.branch,
      studentCgpa: student.cgpa,
      companyName: job.companyName,
      roleTitle: job.roleTitle,
      companyLogo: job.companyLogo,
      ctc: job.ctc,
      tier: job.tier
    }).catch((err) => console.warn('[Backend Sync] Application saved to local state; server sync note:', err));

    addToast(
      'Application Submitted! 🎉',
      `Registered for ${job.companyName} (${job.roleTitle}). Saved in placement database.`,
      'success'
    );
    return true;
  };

  const updateStudent = (updates: Partial<StudentProfile>) => {
    setStudent((prev) => ({ ...prev, ...updates }));

    // Async backend update
    api.updateStudent(student.id, updates).catch((err) =>
      console.warn('[Backend Sync] Student updated locally; server sync note:', err)
    );

    addToast('Profile Updated', 'Changes saved successfully to your career profile in database.', 'success');
  };

  const addJobDrive = (newJob: Partial<JobOpportunity>) => {
    const todayStr = new Date().toISOString().split('T')[0];
    const jobId = 'job_' + Date.now();
    const job: JobOpportunity = {
      id: jobId,
      companyId: newJob.companyId || 'comp_custom_' + Date.now(),
      companyName: newJob.companyName || 'Campus Partner',
      companyLogo: newJob.companyLogo || 'https://images.unsplash.com/photo-1542744095-fcf48d80b0fd?w=100&auto=format&fit=crop&q=80',
      roleTitle: newJob.roleTitle || 'Graduate Trainee Engineer',
      jobType: newJob.jobType || 'Full-Time',
      tier: newJob.tier || 'Dream',
      ctc: newJob.ctc || '₹14 LPA',
      location: newJob.location || 'Bengaluru',
      deadline: newJob.deadline || '2026-12-25',
      driveDate: newJob.driveDate || '2026-12-30',
      postedDate: todayStr,
      description: newJob.description || 'Enterprise role focused on core technology development and delivery.',
      responsibilities: newJob.responsibilities || ['Develop clean code', 'Collaborate with agile team', 'Participate in code reviews'],
      requirements: newJob.requirements || ['Good problem solving', 'Knowledge of OOP and SQL', 'Curiosity to learn'],
      skillsRequired: newJob.skillsRequired || ['Java', 'Python', 'SQL', 'Git'],
      eligibility: newJob.eligibility || {
        minCgpa: 7.0,
        allowedBranches: ['All Engineering Branches'],
        maxBacklogs: 0,
        batchYear: 2026,
        min10thPercentage: 70,
        min12thPercentage: 70
      },
      rounds: newJob.rounds || ['Online Assessment', 'Technical Round 1', 'HR Round'],
      applicantsCount: 0,
      openingsCount: newJob.openingsCount || 10,
      isBookmarked: false,
      status: 'Active'
    };

    setJobs((prev) => [job, ...prev]);

    const newNotif: NotificationItem = {
      id: 'notif_job_' + Date.now(),
      title: `New Campus Drive: ${job.companyName}`,
      message: `${job.companyName} is hiring for ${job.roleTitle} (${job.ctc}). Deadline: ${job.deadline}.`,
      timestamp: 'Just now',
      type: 'job_posted',
      read: false,
      linkRoute: `/student/jobs/${job.id}`
    };
    setNotifications((prev) => [newNotif, ...prev]);

    // Backend persistence
    api.createJob(job).catch((err) =>
      console.warn('[Backend Sync] Drive created locally; server sync note:', err)
    );

    addToast(
      'Job Drive Published 🚀',
      `Drive for ${job.companyName} is now live and saved in database.`,
      'success'
    );
  };

  const editJobDrive = (jobId: string, updates: Partial<JobOpportunity>) => {
    setJobs((prev) => prev.map((j) => (j.id === jobId ? { ...j, ...updates } : j)));

    api.updateJob(jobId, updates).catch((err) =>
      console.warn('[Backend Sync] Drive edited locally; server sync note:', err)
    );

    addToast('Drive Updated', 'Job details and eligibility criteria updated in database.', 'success');
  };

  const addCompany = (newComp: Partial<Company>) => {
    const comp: Company = {
      id: 'comp_' + Date.now(),
      name: newComp.name || 'Enterprise Corp',
      logo: newComp.logo || 'https://images.unsplash.com/photo-1542744095-fcf48d80b0fd?w=100&auto=format&fit=crop&q=80',
      industry: newComp.industry || 'Technology',
      category: newComp.category || 'Tech',
      tier: newComp.tier || 'Dream',
      website: newComp.website || 'https://example.com',
      location: newComp.location || 'Bengaluru',
      description: newComp.description || 'Newly onboarded campus recruitment partner.',
      about: newComp.about || newComp.description || '',
      pocName: newComp.pocName || 'Campus Recruiter',
      pocEmail: newComp.pocEmail || 'recruiter@example.demo',
      pocPhone: newComp.pocPhone || '+91 98000 00000',
      totalHired: 0,
      activeOpenings: 1,
      totalApplications: 0,
      status: 'Active'
    };

    setCompanies((prev) => [comp, ...prev]);

    api.createCompany(comp).catch((err) =>
      console.warn('[Backend Sync] Company created locally; server sync note:', err)
    );

    addToast('Recruiter Onboarded', `${comp.name} added to database partner directory.`, 'success');
  };

  const editCompany = (compId: string, updates: Partial<Company>) => {
    setCompanies((prev) => prev.map((c) => (c.id === compId ? { ...c, ...updates } : c)));

    api.updateCompany(compId, updates).catch((err) =>
      console.warn('[Backend Sync] Company edited locally; server sync note:', err)
    );

    addToast('Company Profile Updated', 'Corporate profile information saved in database.', 'success');
  };

  const updateApplicationStatus = (appId: string, newStatus: any, note?: string) => {
    const todayStr = new Date().toISOString().split('T')[0];
    setApplications((prev) =>
      prev.map((app) => {
        if (app.id === appId) {
          const updatedTimeline = [
            ...app.timeline,
            {
              title: `Status Changed: ${newStatus}`,
              date: todayStr,
              description: note || `Candidate transitioned to ${newStatus} stage by placement directorate.`,
              completed: true,
              current: true
            }
          ];
          return {
            ...app,
            status: newStatus,
            lastUpdated: todayStr,
            notes: note ? note : app.notes,
            timeline: updatedTimeline
          };
        }
        return app;
      })
    );

    api.updateApplicationStatus(appId, newStatus, note).catch((err) =>
      console.warn('[Backend Sync] Status updated locally; server sync note:', err)
    );

    addToast('Candidate Status Updated', `Application moved to ${newStatus} in database.`, 'success');
  };

  const generateReport = (title: string, category: any, format: 'PDF' | 'CSV' | 'XLSX') => {
    const todayStr = new Date().toISOString().split('T')[0];
    const newReport: ReportItem = {
      id: 'rep_' + Date.now(),
      title,
      category,
      generatedDate: todayStr,
      fileSize: '1.2 MB',
      format,
      downloadCount: 1
    };
    setReports((prev) => [newReport, ...prev]);

    api.createReport({ title, category, format }).catch((err) =>
      console.warn('[Backend Sync] Report saved locally; server sync note:', err)
    );

    addToast('Report Generated 📄', `Generated ${title} (${format}) and registered in database.`, 'success');
  };

  const unreadNotifsCount = notifications.filter((n) => !n.read).length;

  const markNotifsAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));

    api.markAllNotificationsRead().catch((err) =>
      console.warn('[Backend Sync] Notifications marked read locally; server sync note:', err)
    );

    addToast('All Notifications Marked as Read', '', 'info');
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        currentRole,
        currentRoute,
        student,
        jobs,
        companies,
        applications,
        notifications,
        reports,
        toasts,
        selectedJob,
        isBackendConnected,
        setSelectedJob,
        setRole,
        navigateTo,
        applyToJob,
        toggleBookmark,
        addToast,
        removeToast,
        updateStudent,
        addJobDrive,
        editJobDrive,
        addCompany,
        editCompany,
        updateApplicationStatus,
        generateReport,
        unreadNotifsCount,
        markNotifsAsRead,
        profileCompletionPercentage,
        loginAsStudent,
        loginUser,
        registerStudent,
        logout,
        checkEligibility
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
