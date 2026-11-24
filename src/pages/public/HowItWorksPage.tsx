import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Compass,
  UserCheck,
  Search,
  ShieldCheck,
  TrendingUp,
  ArrowRight,
  Sparkles,
  FileText,
  Calendar,
  CheckCircle2,
  Building2,
  Award
} from 'lucide-react';

export const HowItWorksPage: React.FC = () => {
  const { navigateTo, setRole } = useApp();

  const steps = [
    {
      step: '01',
      title: 'Create & Verify Your Profile',
      category: 'Stage 1: Student Onboarding',
      description: 'Fill in your academic records (10th, 12th, semester CGPA), upload your standardized PDF resume, and tag your primary engineering skills and project links.',
      icon: <UserCheck className="w-6 h-6 text-brand-emerald" />,
      bullets: [
        'Automatic profile readiness calculation (0–100%)',
        'Academic verification by college placement coordinator',
        'Upload and preview standardized technical resume'
      ]
    },
    {
      step: '02',
      title: 'Discover Eligible Opportunities',
      category: 'Stage 2: Drive Exploration',
      description: 'Browse campus job and internship opportunities published by corporate partners. Filter by compensation tiers (Super Dream, Dream, Standard) and role types.',
      icon: <Search className="w-6 h-6 text-brand-emerald" />,
      bullets: [
        'Smart filters by Branch, CGPA, and Location',
        '1-click "Eligible Only" switch matching your credentials',
        'Detailed Job Descriptions with selection rounds'
      ]
    },
    {
      step: '03',
      title: 'Algorithmic Eligibility Verification',
      category: 'Stage 3: Automated Screening',
      description: 'Before application submission, our criteria engine automatically cross-references your CGPA, engineering branch, graduation batch, and backlog status.',
      icon: <ShieldCheck className="w-6 h-6 text-brand-emerald" />,
      bullets: [
        'Instant transparent pass/fail criteria checklist',
        'Eliminates disqualified applications and student anxiety',
        'Interactive Criteria Simulator to project "what-if" GPA scenarios'
      ]
    },
    {
      step: '04',
      title: 'Track Candidacy to Final Offer',
      category: 'Stage 4: Selection & Tracking',
      description: 'Monitor your progress across online coding challenges, technical interview rounds, and HR evaluations with real-time status timelines and alerts.',
      icon: <TrendingUp className="w-6 h-6 text-brand-emerald" />,
      bullets: [
        'Stage-by-stage Kanban tracking pipeline',
        'Direct links to active coding assessment windows',
        'Offer letter releases and placement milestone logging'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-brand-ivory text-brand-text">
      {/* Hero Header */}
      <section className="bg-brand-dark text-white pt-16 pb-20 border-b border-brand-midnight relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-emerald/20 text-brand-emerald text-xs font-bold tracking-wider uppercase border border-brand-emerald/30 mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              Process Blueprint
            </span>

            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              How Career Connect powers your <span className="text-brand-emerald">placement journey.</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 mt-5 leading-relaxed">
              From first-time portal registration to accepting your final corporate offer letter, here is the structured, automated workflow connecting students, recruiters, and placement officers.
            </p>
          </div>
        </div>
      </section>

      {/* 4 Steps Section */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {steps.map((item, idx) => (
            <div
              key={item.step}
              className="bg-white rounded-3xl border border-brand-border p-6 sm:p-8 shadow-subtle hover:shadow-card transition-all flex flex-col md:flex-row items-start gap-6"
            >
              <div className="flex md:flex-col items-center gap-3 shrink-0">
                <span className="text-2xl font-black text-brand-emerald bg-brand-mint w-14 h-14 rounded-2xl flex items-center justify-center border border-brand-emerald/30 shadow-sm">
                  {item.step}
                </span>
                <div className="hidden md:block w-px h-16 bg-slate-200 my-1" />
              </div>

              <div className="flex-1 space-y-3">
                <span className="text-xs font-bold text-brand-muted uppercase tracking-wider block">
                  {item.category}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-brand-dark">{item.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.description}</p>

                <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {item.bullets.map((b, i) => (
                    <div key={i} className="flex items-center gap-2 text-slate-700 bg-brand-ivory p-2 rounded-xl">
                      <CheckCircle2 className="w-3.5 h-3.5 text-brand-emerald shrink-0" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-brand-dark text-white border-t border-brand-midnight">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <h2 className="text-3xl font-extrabold tracking-tight">Ready to begin your journey?</h2>
          <p className="text-sm text-slate-300 max-w-xl mx-auto">
            Experience the automated student dashboard, test live company eligibility, and track your application pipeline.
          </p>
          <div className="flex justify-center gap-3 pt-2">
            <button
              onClick={() => {
                setRole('student');
                navigateTo('/student/dashboard');
              }}
              className="px-6 py-3 bg-brand-emerald hover:bg-emerald-400 text-brand-dark font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-1.5"
            >
              <span>Explore Student Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => navigateTo('/features')}
              className="px-6 py-3 bg-brand-midnight hover:bg-slate-800 text-white font-bold text-xs rounded-xl border border-brand-border transition-all"
            >
              View Feature Specs
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
