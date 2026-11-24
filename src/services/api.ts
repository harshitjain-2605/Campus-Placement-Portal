import {
  StudentProfile,
  JobOpportunity,
  Company,
  ApplicationRecord,
  NotificationItem,
  ReportItem,
  UserRole
} from '../types';

const API_BASE = '/api';

async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  let token = '';
  let role = 'guest';
  let studentId = '';

  try {
    token = localStorage.getItem('cc_auth_token_v3') || '';
    role = (localStorage.getItem('cc_role_v2') as string) || 'guest';
    const studentJson = localStorage.getItem('cc_student_v2');
    if (studentJson) {
      const parsed = JSON.parse(studentJson);
      studentId = parsed.id || '';
    }
  } catch {}

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    'X-User-Role': role,
    ...(studentId ? { 'X-Student-Id': studentId } : {}),
    ...((options.headers as Record<string, string>) || {}),
  };

  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    let errorMsg = `API Error: ${response.status} ${response.statusText}`;
    try {
      const errJson = await response.json();
      if (errJson.error) errorMsg = errJson.error;
    } catch {}
    throw new Error(errorMsg);
  }

  return response.json();
}

export const api = {
  // Health
  checkHealth: () => request<{ status: string; database: string; counts: any }>('/health'),

  // Auth
  login: (email: string, password?: string, role?: UserRole) =>
    request<{ token: string; user: any; student?: StudentProfile }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password, role }),
    }),

  loginWithStudentId: (studentId: string) =>
    request<{ token: string; user: any; student: StudentProfile }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ studentId }),
    }),

  getDemoUsers: () =>
    request<{ admin: any; students: any[] }>('/auth/demo-users'),

  register: (studentData: Partial<StudentProfile> & { password?: string }) =>
    request<{ token: string; user: any; student: StudentProfile }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(studentData),
    }),

  getMe: () => request<{ user: any; student?: StudentProfile }>('/auth/me'),

  // Students (Dean / Admin restricted for list; self-only for individual)
  getStudents: () => request<StudentProfile[]>('/students'),
  getStudent: (id: string) => request<StudentProfile>(`/students/${id}`),
  updateStudent: (id: string, updates: Partial<StudentProfile>) =>
    request<StudentProfile>(`/students/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    }),

  // Companies
  getCompanies: () => request<Company[]>('/companies'),
  getCompany: (id: string) => request<Company>(`/companies/${id}`),
  createCompany: (company: Partial<Company>) =>
    request<Company>('/companies', {
      method: 'POST',
      body: JSON.stringify(company),
    }),
  updateCompany: (id: string, updates: Partial<Company>) =>
    request<Company>(`/companies/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    }),

  // Jobs
  getJobs: () => request<JobOpportunity[]>('/jobs'),
  getJob: (id: string) => request<JobOpportunity>(`/jobs/${id}`),
  createJob: (job: Partial<JobOpportunity>) =>
    request<JobOpportunity>('/jobs', {
      method: 'POST',
      body: JSON.stringify(job),
    }),
  updateJob: (id: string, updates: Partial<JobOpportunity>) =>
    request<JobOpportunity>(`/jobs/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    }),
  getJobApplicants: (jobId: string) => request<ApplicationRecord[]>(`/jobs/${jobId}/applicants`),

  // Applications
  getApplications: (studentId?: string) => {
    let effectiveStudentId = studentId;
    if (!effectiveStudentId) {
      try {
        const role = localStorage.getItem('cc_role_v2');
        if (role === 'student') {
          const studentJson = localStorage.getItem('cc_student_v2');
          if (studentJson) {
            effectiveStudentId = JSON.parse(studentJson).id;
          }
        }
      } catch {}
    }
    return request<ApplicationRecord[]>(effectiveStudentId ? `/applications?studentId=${effectiveStudentId}` : '/applications');
  },
  getApplication: (id: string) => request<ApplicationRecord>(`/applications/${id}`),
  submitApplication: (application: Partial<ApplicationRecord>) =>
    request<ApplicationRecord>('/applications', {
      method: 'POST',
      body: JSON.stringify(application),
    }),
  updateApplicationStatus: (appId: string, status: string, note?: string) =>
    request<ApplicationRecord>(`/applications/${appId}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status, note }),
    }),

  // Notifications
  getNotifications: () => request<NotificationItem[]>('/notifications'),
  markNotificationRead: (id: string) =>
    request<{ success: boolean }>(`/notifications/${id}/read`, {
      method: 'PATCH',
    }),
  markAllNotificationsRead: () =>
    request<{ success: boolean }>('/notifications/mark-all-read', {
      method: 'POST',
    }),
  broadcastNotification: (broadcast: { title: string; message: string; priority: string; audience: string }) =>
    request<{ success: boolean; broadcastId: string }>('/notifications/broadcast', {
      method: 'POST',
      body: JSON.stringify(broadcast),
    }),

  // Analytics & Reports
  getAnalytics: () => request<any>('/analytics'),
  getReports: () => request<ReportItem[]>('/reports'),
  createReport: (report: { title: string; category: string; format: string }) =>
    request<ReportItem>('/reports', {
      method: 'POST',
      body: JSON.stringify(report),
    }),

  // Settings
  getSettings: () => request<Record<string, string>>('/settings'),
  updateSettings: (settings: Record<string, any>) =>
    request<{ success: boolean }>('/settings', {
      method: 'PUT',
      body: JSON.stringify(settings),
    }),
};
