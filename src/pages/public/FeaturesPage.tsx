import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  GraduationCap,
  ShieldCheck,
  Search,
  FileCheck,
  UserCheck,
  Building2,
  PieChart,
  FilePlus2,
  Clock,
  Bell,
  Download,
  Lock,
  ArrowRight,
  Sparkles,
  CheckCircle2
} from 'lucide-react';

interface FeatureItem {
  id: string;
  icon: React.ReactNode;
  title: string;
  category: 'Student Portal' | 'Administration' | 'Core Architecture';
  description: string;
  demoRoute: string;
  demoRole: 'student' | 'admin';
}

export const FeaturesPage: React.FC = () => {
  const { navigateTo, setRole } = useApp();

  const features: FeatureItem[] = [
    {
      id: '1',
      icon: <GraduationCap className="w-6 h-6 text-brand-emerald" />,
      title: '1. Personalized Student Dashboard',
      category: 'Student Portal',
      description: 'Mission control showcasing dynamic profile readiness (94%), verified CGPA, upcoming interview dates, coding test windows, and tailored opportunity recommendations.',
      demoRoute: '/student/dashboard',
      demoRole: 'student'
    },
    {
      id: '2',
      icon: <ShieldCheck className="w-6 h-6 text-brand-emerald" />,
      title: '2. Smart Eligibility Engine',
      category: 'Student Portal',
      description: 'Algorithmic criteria engine evaluating applicant CGPA, allowed engineering branches, backlogs, and graduation year before submission to prevent disqualified applications.',
      demoRoute: '/student/jobs/job_google_swe',
      demoRole: 'student'
    },
    {
      id: '3',
      icon: <Search className="w-6 h-6 text-brand-emerald" />,
      title: '3. Job Discovery & Search',
      category: 'Student Portal',
      description: 'Search by title, company, skills, or location. Multi-filters for role types (Full-Time, Internship, PPO), CTC tiers (Super Dream, Dream, Standard), and 1-click "Eligible Only" filtering.',
      demoRoute: '/student/jobs',
      demoRole: 'student'
    },
    {
      id: '4',
      icon: <FileCheck className="w-6 h-6 text-brand-emerald" />,
      title: '4. Application Management',
      category: 'Student Portal',
      description: 'Centralized candidate pipeline tracking every submitted application with real-time timestamps, scheduled interview links, and recruiter feedback notes.',
      demoRoute: '/student/applications',
      demoRole: 'student'
    },
    {
      id: '5',
      icon: <UserCheck className="w-6 h-6 text-brand-emerald" />,
      title: '5. Resume & Profile Management',
      category: 'Student Portal',
      description: 'Comprehensive academic portfolio manager: verified semester grade sheets, technical skill chips, project showcase, and standardized PDF resume upload and preview.',
      demoRoute: '/student/profile',
      demoRole: 'student'
    },
    {
      id: '6',
      icon: <Building2 className="w-6 h-6 text-brand-emerald" />,
      title: '6. Company Management',
      category: 'Administration',
      description: 'Directory of authorized corporate recruiters with hiring history, tier classification (Super Dream, Dream, Standard), active openings, and corporate POC details.',
      demoRoute: '/admin/companies',
      demoRole: 'admin'
    },
    {
      id: '7',
      icon: <PieChart className="w-6 h-6 text-brand-emerald" />,
      title: '7. Placement Analytics',
      category: 'Administration',
      description: 'Executive dashboards showing branch-wise placement percentages, salary tier distribution, total offers released, and historical recruiter engagement trends.',
      demoRoute: '/admin/analytics',
      demoRole: 'admin'
    },
    {
      id: '8',
      icon: <FilePlus2 className="w-6 h-6 text-brand-emerald" />,
      title: '8. Admin Job Management',
      category: 'Administration',
      description: 'Publish and manage recruitment drives with granular eligibility parameters (minimum CGPA cutoffs, allowed engineering branches, maximum backlogs, and deadlines).',
      demoRoute: '/admin/jobs',
      demoRole: 'admin'
    },
    {
      id: '9',
      icon: <Clock className="w-6 h-6 text-brand-emerald" />,
      title: '9. Application Status Tracking',
      category: 'Administration',
      description: 'Directorate oversight across all submitted candidacies. Update candidate statuses across Applied, Under Review, Assessment, Interview, Selected, and Rejected.',
      demoRoute: '/admin/applications',
      demoRole: 'admin'
    },
    {
      id: '10',
      icon: <Bell className="w-6 h-6 text-brand-emerald" />,
      title: '10. Notifications & Announcements',
      category: 'Core Architecture',
      description: 'Real-time alert system notifying students of test link activations, interview schedule confirmations, and critical 24-hour application closing deadlines.',
      demoRoute: '/student/notifications',
      demoRole: 'student'
    },
    {
      id: '11',
      icon: <Download className="w-6 h-6 text-brand-emerald" />,
      title: '11. Reports & CSV Export',
      category: 'Administration',
      description: 'Generate institutional reports, departmental summaries, and 1-click recruiter-ready candidate manifests in CSV, Excel (XLSX), and PDF formats.',
      demoRoute: '/admin/reports',
      demoRole: 'admin'
    },
    {
      id: '12',
      icon: <Lock className="w-6 h-6 text-brand-emerald" />,
      title: '12. Secure Role-Based Access',
      category: 'Core Architecture',
      description: 'Enforces strict separation between student permissions and administrator management capabilities via protected routing and Row Level Security architecture.',
      demoRoute: '/login',
      demoRole: 'student'
    }
  ];

  return (
    <div className="min-h-screen bg-brand-ivory text-brand-text">
      {/* Hero */}
      <section className="bg-brand-dark text-white pt-16 pb-20 border-b border-brand-midnight">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-emerald/20 text-brand-emerald text-xs font-bold tracking-wider uppercase border border-brand-emerald/30 mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              12 Core Modules
            </span>

            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              A smarter way to manage the <span className="text-brand-emerald">placement journey.</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 mt-5 leading-relaxed">
              Explore the complete feature architecture of Career Connect across student workflows, placement directorate administration, and intelligence modules.
            </p>
          </div>
        </div>
      </section>

      {/* 12 Features Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feat) => (
              <div
                key={feat.id}
                className="bg-white rounded-3xl border border-brand-border p-7 shadow-subtle hover:shadow-card transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-brand-mint flex items-center justify-center shrink-0">
                      {feat.icon}
                    </div>
                    <span className="text-[10px] font-bold text-brand-dark bg-brand-ivory border border-brand-border px-2.5 py-1 rounded-full">
                      {feat.category}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-brand-dark mb-2">{feat.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-6">
                    {feat.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] text-brand-muted font-medium">
                    Demo Role: <strong className="text-brand-dark capitalize">{feat.demoRole}</strong>
                  </span>

                  <button
                    onClick={() => {
                      setRole(feat.demoRole);
                      navigateTo(feat.demoRoute);
                    }}
                    className="px-3.5 py-1.5 bg-brand-dark hover:bg-slate-900 text-brand-emerald rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-sm border border-brand-emerald/30"
                  >
                    <span>Launch Demo</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
