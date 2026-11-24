import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Compass,
  Target,
  Eye,
  CheckCircle2,
  AlertCircle,
  FileCode,
  Shield,
  Layers,
  ArrowRight,
  Database,
  Lock,
  Cpu,
  Sparkles,
  Building2,
  GraduationCap
} from 'lucide-react';

export const AboutPage: React.FC = () => {
  const { navigateTo, setRole } = useApp();

  return (
    <div className="min-h-screen bg-brand-ivory text-brand-text">
      {/* Hero Section */}
      <section className="bg-brand-dark text-white pt-16 pb-20 border-b border-brand-midnight relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-emerald/20 text-brand-emerald text-xs font-bold tracking-wider uppercase border border-brand-emerald/30 mb-4">
              <Compass className="w-3.5 h-3.5" />
              About Career Connect
            </span>

            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              Bridging talent and <span className="text-brand-emerald">opportunity.</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 mt-5 leading-relaxed">
              Career Connect was engineered to solve the operational chaos of higher education placements. We connect students, recruitment teams, and university leadership through one unified digital platform.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Our Mission */}
            <div className="bg-white p-8 rounded-3xl border border-brand-border shadow-subtle flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-brand-mint text-brand-dark flex items-center justify-center">
                  <Target className="w-6 h-6 text-brand-emerald" />
                </div>
                <h2 className="text-2xl font-bold text-brand-dark">Our Mission</h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  "Make campus recruitment more transparent, organized and accessible by connecting students, companies and placement administrators through one centralized platform."
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-slate-100 flex items-center gap-2 text-xs text-brand-emerald font-bold">
                <span>Student-centric placement engineering</span>
              </div>
            </div>

            {/* Our Vision */}
            <div className="bg-white p-8 rounded-3xl border border-brand-border shadow-subtle flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-brand-mint text-brand-dark flex items-center justify-center">
                  <Eye className="w-6 h-6 text-brand-emerald" />
                </div>
                <h2 className="text-2xl font-bold text-brand-dark">Our Vision</h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  "Create a smarter campus recruitment ecosystem where every student can discover opportunities, understand their eligibility and track their career progress."
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-slate-100 flex items-center gap-2 text-xs text-brand-emerald font-bold">
                <span>Data-driven recruitment infrastructure</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits for Students vs Placement Cell */}
      <section className="py-16 bg-white border-y border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-bold text-brand-dark uppercase tracking-wider bg-brand-mint px-3 py-1 rounded-full border border-brand-emerald/30">
              Stakeholder Value
            </span>
            <h2 className="text-3xl font-extrabold text-brand-dark tracking-tight mt-3">
              Designed for mutual success.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-6 rounded-3xl bg-brand-ivory border border-brand-border space-y-4">
              <div className="flex items-center gap-3">
                <GraduationCap className="w-6 h-6 text-brand-emerald" />
                <h3 className="font-bold text-lg text-brand-dark">Student Benefits</h3>
              </div>
              <ul className="space-y-2.5 text-xs text-slate-600">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-emerald shrink-0" />
                  Instant automated eligibility checking before applying.
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-emerald shrink-0" />
                  Consolidated tracking of all assessment links and interview schedules.
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-emerald shrink-0" />
                  Verified technical resume bank and skill competency tagging.
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-emerald shrink-0" />
                  Real-time alerts for impending 24-hour drive deadlines.
                </li>
              </ul>
            </div>

            <div className="p-6 rounded-3xl bg-brand-ivory border border-brand-border space-y-4">
              <div className="flex items-center gap-3">
                <Building2 className="w-6 h-6 text-brand-emerald" />
                <h3 className="font-bold text-lg text-brand-dark">Placement Cell Benefits</h3>
              </div>
              <ul className="space-y-2.5 text-xs text-slate-600">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-emerald shrink-0" />
                  Elimination of error-prone spreadsheet parsing and manual GPA verification.
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-emerald shrink-0" />
                  1-click export of recruiter-ready candidate rosters in XLSX/CSV format.
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-emerald shrink-0" />
                  Real-time executive dashboards with departmental placement rates and average CTCs.
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-emerald shrink-0" />
                  Seamless corporate partner relationship management and hiring records.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Project Information Panel */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-brand-dark text-white rounded-3xl p-8 sm:p-10 shadow-elevated border border-brand-midnight space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-brand-midnight">
              <div>
                <span className="text-xs font-bold text-brand-emerald uppercase tracking-wider">
                  Technical Architecture
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                  Career Connect Specifications
                </h2>
              </div>
              <span className="bg-brand-midnight text-amber-400 border border-amber-500/30 text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Institutional Navy Architecture
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs sm:text-sm">
              <div className="space-y-3 text-slate-300">
                <div>
                  <span className="text-brand-muted block text-xs">Framework:</span>
                  <strong className="text-white">React 18 + TypeScript + Vite</strong>
                </div>
                <div>
                  <span className="text-brand-muted block text-xs">Design System:</span>
                  <strong className="text-white">Institutional Navy (#19324D) &amp; Warm White</strong>
                </div>
                <div>
                  <span className="text-brand-muted block text-xs">Backend &amp; Database:</span>
                  <strong className="text-white">Persistent SQLite REST API &amp; Supabase PostgreSQL</strong>
                </div>
              </div>

              <div className="space-y-3 text-slate-300">
                <div>
                  <span className="text-brand-muted block text-xs">Backend & Storage Integration:</span>
                  <strong className="text-white">Supabase Auth, PostgreSQL, Row Level Security</strong>
                </div>
                <div>
                  <span className="text-brand-muted block text-xs">Security:</span>
                  <strong className="text-white">Role-Based Access Control (Student vs Admin)</strong>
                </div>
                <div>
                  <span className="text-brand-muted block text-xs">Iconography:</span>
                  <strong className="text-white">Lucide React</strong>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-brand-midnight flex flex-wrap items-center justify-between gap-4">
              <button
                onClick={() => navigateTo('/features')}
                className="text-xs font-bold text-brand-emerald hover:underline flex items-center gap-1.5"
              >
                <span>View All Platform Features</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => {
                  setRole('student');
                  navigateTo('/student/dashboard');
                }}
                className="px-5 py-2.5 bg-brand-emerald hover:bg-emerald-400 text-brand-dark rounded-xl text-xs font-extrabold transition-all"
              >
                Launch Student Dashboard
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
