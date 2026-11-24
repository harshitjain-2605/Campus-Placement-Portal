-- ==============================================================================
-- CAREER CONNECT — FULL POSTGRESQL & SUPABASE DATABASE SCHEMA
-- Campus Career & Placement Management System (Sprint 2 & 3 Production DDL)
-- ==============================================================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. USERS TABLE (Or maps to Supabase auth.users)
CREATE TABLE IF NOT EXISTS public.users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('student', 'admin', 'recruiter', 'guest')),
  name TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. STUDENTS ROSTER & PROFILE
CREATE TABLE IF NOT EXISTS public.students (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  roll_number TEXT UNIQUE NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  date_of_birth DATE,
  address TEXT,
  college TEXT DEFAULT 'Apex Institute of Technology',
  department TEXT DEFAULT 'School of Computer Science & Engineering',
  branch TEXT NOT NULL,
  degree TEXT DEFAULT 'B.Tech',
  semester INT DEFAULT 7,
  batch_year INT DEFAULT 2026,
  cgpa NUMERIC(4,2) NOT NULL,
  tenth_percent NUMERIC(5,2),
  twelfth_percent NUMERIC(5,2),
  active_backlogs INT DEFAULT 0,
  cleared_backlogs INT DEFAULT 0,
  career_summary TEXT,
  resume_file_name TEXT,
  resume_upload_date DATE,
  skills JSONB DEFAULT '[]'::jsonb,
  preferred_roles JSONB DEFAULT '[]'::jsonb,
  preferred_locations JSONB DEFAULT '[]'::jsonb,
  linkedin_url TEXT,
  github_url TEXT,
  portfolio_url TEXT,
  projects JSONB DEFAULT '[]'::jsonb,
  certifications JSONB DEFAULT '[]'::jsonb,
  placement_status TEXT DEFAULT 'Not Placed' CHECK (placement_status IN ('Placed', 'In Process', 'Not Placed')),
  placed_company TEXT,
  placed_package TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. CORPORATE PARTNERS / COMPANIES
CREATE TABLE IF NOT EXISTS public.companies (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  logo TEXT,
  industry TEXT NOT NULL,
  category TEXT,
  tier TEXT NOT NULL CHECK (tier IN ('Super Dream', 'Dream', 'Standard')),
  website TEXT,
  location TEXT,
  description TEXT,
  about TEXT,
  poc_name TEXT,
  poc_email TEXT,
  poc_phone TEXT,
  total_hired INT DEFAULT 0,
  active_openings INT DEFAULT 0,
  total_applications INT DEFAULT 0,
  status TEXT DEFAULT 'Active' CHECK (status IN ('Active', 'Upcoming', 'Completed', 'Archived')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. RECRUITMENT DRIVES / JOB POSTINGS
CREATE TABLE IF NOT EXISTS public.jobs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_id UUID REFERENCES public.companies(id) ON DELETE CASCADE,
  company_name TEXT NOT NULL,
  company_logo TEXT,
  role_title TEXT NOT NULL,
  job_type TEXT NOT NULL CHECK (job_type IN ('Full-Time', 'Internship', 'Internship + PPO')),
  tier TEXT NOT NULL CHECK (tier IN ('Super Dream', 'Dream', 'Standard')),
  ctc TEXT NOT NULL,
  stipend TEXT,
  location TEXT NOT NULL,
  deadline DATE NOT NULL,
  drive_date DATE NOT NULL,
  posted_date DATE DEFAULT CURRENT_DATE,
  description TEXT NOT NULL,
  responsibilities JSONB DEFAULT '[]'::jsonb,
  requirements JSONB DEFAULT '[]'::jsonb,
  skills_required JSONB DEFAULT '[]'::jsonb,
  eligibility JSONB NOT NULL,
  rounds JSONB DEFAULT '[]'::jsonb,
  applicants_count INT DEFAULT 0,
  openings_count INT DEFAULT 1,
  status TEXT DEFAULT 'Active' CHECK (status IN ('Active', 'Upcoming', 'Closed', 'Completed')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. APPLICATION SUBMISSIONS & ASSESSMENT WORKFLOWS
CREATE TABLE IF NOT EXISTS public.applications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  job_id UUID REFERENCES public.jobs(id) ON DELETE CASCADE,
  student_id UUID REFERENCES public.students(id) ON DELETE CASCADE,
  student_name TEXT,
  student_roll TEXT,
  student_branch TEXT,
  student_cgpa NUMERIC(4,2),
  company_name TEXT NOT NULL,
  role_title TEXT NOT NULL,
  company_logo TEXT,
  applied_date DATE DEFAULT CURRENT_DATE,
  deadline DATE,
  status TEXT NOT NULL DEFAULT 'Applied' CHECK (status IN ('Applied', 'Under Review', 'Shortlisted', 'Assessment', 'Interview', 'Selected', 'Rejected')),
  ctc TEXT NOT NULL,
  tier TEXT,
  last_updated DATE DEFAULT CURRENT_DATE,
  next_step_title TEXT,
  next_step_date TIMESTAMPTZ,
  assessment_link TEXT,
  interview_details JSONB,
  notes TEXT,
  timeline JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. NOTIFICATIONS & CAMPUS BROADCASTS
CREATE TABLE IF NOT EXISTS public.notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  timestamp TEXT NOT NULL,
  type TEXT NOT NULL,
  read BOOLEAN DEFAULT FALSE,
  link_route TEXT,
  priority TEXT DEFAULT 'Normal' CHECK (priority IN ('Normal', 'High', 'Urgent')),
  audience TEXT DEFAULT 'All Students',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. INSTITUTIONAL ACCREDITATION REPORTS
CREATE TABLE IF NOT EXISTS public.reports (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  generated_date DATE DEFAULT CURRENT_DATE,
  file_size TEXT NOT NULL,
  format TEXT NOT NULL CHECK (format IN ('PDF', 'CSV', 'XLSX')),
  download_count INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 9. PLACEMENT CELL POLICY & SETTINGS
CREATE TABLE IF NOT EXISTS public.settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);

-- 10. INDEXES FOR HIGH-THROUGHPUT QUERIES
CREATE INDEX IF NOT EXISTS idx_students_roll ON public.students(roll_number);
CREATE INDEX IF NOT EXISTS idx_students_cgpa ON public.students(cgpa);
CREATE INDEX IF NOT EXISTS idx_jobs_company ON public.jobs(company_id);
CREATE INDEX IF NOT EXISTS idx_jobs_deadline ON public.jobs(deadline);
CREATE INDEX IF NOT EXISTS idx_applications_student ON public.applications(student_id);
CREATE INDEX IF NOT EXISTS idx_applications_job ON public.applications(job_id);
CREATE INDEX IF NOT EXISTS idx_applications_status ON public.applications(status);
CREATE INDEX IF NOT EXISTS idx_notifications_user ON public.notifications(user_id);
