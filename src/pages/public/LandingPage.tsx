import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Compass,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  TrendingUp,
  Building2,
  Users,
  Briefcase,
  Layers,
  Search,
  Bell,
  ShieldCheck,
  FileText,
  Calendar,
  Award,
  AlertTriangle,
  Clock,
  ChevronRight,
  PieChart,
  UserCheck,
  GraduationCap
} from 'lucide-react';

export const LandingPage: React.FC = () => {
  const { navigateTo, setRole, jobs, student } = useApp();
  const [activeTab, setActiveTab] = useState<'student' | 'admin'>('student');

  return (
    <div className="min-h-screen bg-bg text-text">
      {/* 1. TOP INSTITUTIONAL ACCREDITATION & DIRECTORY BAR */}
      <div className="bg-surface-alt text-text-muted text-xs py-2.5 px-4 border-b border-border">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="font-extrabold tracking-wide text-primary uppercase text-[11px]">
              Apex Institute of Technology &amp; Management
            </span>
            <span className="hidden md:inline-block text-border">•</span>
            <span className="hidden md:inline-block text-text-muted">
              Autonomous Institution • NAAC 'A++' Accredited • Approved by AICTE • Session 2024–2025
            </span>
          </div>
          <div className="flex items-center gap-4 text-[11px] text-text-muted">
            <span className="hidden sm:inline-block">T&amp;P Helpline: +91 11 2659 1234</span>
            <span className="hidden sm:inline-block">tpo@apex.edu</span>
            <span className="px-2 py-0.5 rounded bg-primary/10 text-primary font-bold border border-primary/20">
              Session 2024–2025
            </span>
          </div>
        </div>
      </div>

      {/* 2. HERO SECTION */}
      <section className="relative overflow-hidden bg-surface text-text pt-16 pb-24 lg:pt-24 lg:pb-32 border-b border-border">
        {/* Subtle decorative glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-primary/10 rounded-full blur-3xl pointer-events-none -z-0" />
        <div className="absolute top-10 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none -z-0" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Column: Copy & Actions */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-alt border border-border text-primary text-xs font-bold tracking-wide uppercase shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-primary" />
                <span>Directorate of Training &amp; Placement</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-text tracking-tight leading-[1.12]">
                Your journey from <span className="text-primary relative">campus to career.</span>
              </h1>

              <p className="text-lg text-text-muted max-w-2xl leading-relaxed">
                Centralized university placement portal connecting students, departmental coordinators, placement deans, and multinational corporate recruiters.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  onClick={() => navigateTo('/login')}
                  className="btn-primary text-sm py-3.5 px-7"
                >
                  <span>Sign In to Campus Portal</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => navigateTo('/register')}
                  className="btn-secondary text-sm py-3.5 px-7"
                >
                  <UserCheck className="w-4 h-4 text-accent" />
                  <span>Student Enrollment</span>
                </button>
              </div>

              {/* Supporting Highlights */}
              <div className="pt-8 border-t border-border grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-accent/10 text-accent flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4 h-4 text-accent" />
                  </div>
                  <span className="text-xs font-semibold text-text">Smarter job discovery</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-accent/10 text-accent flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4 h-4 text-accent" />
                  </div>
                  <span className="text-xs font-semibold text-text">Transparent eligibility</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-accent/10 text-accent flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4 h-4 text-accent" />
                  </div>
                  <span className="text-xs font-semibold text-text">Organized placement journey</span>
                </div>
              </div>
            </div>

            {/* Right Column: Hero Interactive Product Preview Mockup */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Product Preview Card */}
                <div className="card-themed p-6 shadow-elevated relative z-10 space-y-4 text-text">
                  {/* Top card bar: Student header */}
                  <div className="flex items-center justify-between pb-3 border-b border-border">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-primary text-primary-text font-extrabold flex items-center justify-center text-sm shadow-sm">
                        {student.name.split(' ').map((n) => n[0]).join('')}
                      </div>
                      <div>
                        <div className="text-xs font-bold text-text">{student.name}</div>
                        <div className="text-[11px] text-text-muted">{student.degree} {student.branch.split(' ')[0]} • Batch {student.batchYear}</div>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 bg-accent/10 text-accent border border-accent/20 text-[10px] font-bold px-2 py-0.5 rounded-full">
                      <CheckCircle2 className="w-3 h-3 text-accent" />
                      Verified Profile
                    </span>
                  </div>

                  {/* Profile Completion Indicator */}
                  <div className="bg-surface-alt p-3.5 rounded-2xl border border-border">
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="font-bold text-text">Career Profile Readiness</span>
                      <span className="font-extrabold text-accent">94%</span>
                    </div>
                    <div className="w-full bg-border h-2 rounded-full overflow-hidden">
                      <div className="bg-accent h-full rounded-full w-[94%]" />
                    </div>
                    <div className="text-[11px] text-text-muted mt-1.5 flex items-center justify-between">
                      <span>Academic records verified</span>
                      <span className="text-text font-semibold">Resume uploaded</span>
                    </div>
                  </div>

                  {/* Upcoming Opportunity Card */}
                  <div className="p-4 rounded-2xl border border-border bg-surface-alt/70 hover:bg-surface-alt transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-xl bg-surface border border-border flex items-center justify-center font-bold text-xs text-text shadow-xs">
                          G
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-text">Google</h4>
                          <p className="text-[11px] text-text-muted">Associate Software Engineer 2026</p>
                        </div>
                      </div>
                      <span className="text-[10px] font-bold bg-primary text-primary-text px-2 py-0.5 rounded-full">
                        Super Dream
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-xs pt-2 border-t border-border">
                      <span className="font-extrabold text-success text-sm">₹28 - ₹32 LPA</span>
                      <span className="text-[11px] text-danger font-semibold">Closes in 4 days</span>
                    </div>
                  </div>

                  {/* Placement Statistics Pills */}
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="p-2.5 rounded-xl bg-surface-alt border border-border">
                      <div className="text-base font-extrabold text-text">{student.cgpa}</div>
                      <div className="text-[10px] text-text-muted">CGPA</div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-surface-alt border border-border">
                      <div className="text-base font-extrabold text-accent">{jobs.length}</div>
                      <div className="text-[10px] text-text-muted">Eligible Drives</div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-surface-alt border border-border">
                      <div className="text-base font-extrabold text-success">3</div>
                      <div className="text-[10px] text-text-muted">Active Apps</div>
                    </div>
                  </div>

                  {/* Small Floating Notification Pill */}
                  <div className="flex items-center gap-2 p-2.5 rounded-xl bg-accent/10 border border-accent/20 text-xs text-text">
                    <Bell className="w-4 h-4 text-accent shrink-0" />
                    <p className="text-[11px] leading-tight">
                      <strong>Microsoft:</strong> Technical Round 2 confirmed for Nov 20, 2:00 PM IST.
                    </p>
                  </div>
                </div>

                {/* Decorative floating badge */}
                <div className="absolute -bottom-4 -left-4 bg-surface text-text px-4 py-2 rounded-2xl shadow-lg border border-border text-xs font-medium flex items-center gap-2 z-20 hidden sm:flex">
                  <ShieldCheck className="w-4 h-4 text-accent" />
                  <span>Real-time Criteria Validation</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. TRUST & PLACEMENT STATISTICS STRIP */}
      <section className="bg-surface border-b border-border py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[11px] font-bold uppercase tracking-wider text-text-muted">
              Campus Recruitment Ecosystem Metrics
            </span>
            <span className="text-[11px] text-accent bg-accent/10 px-2.5 py-0.5 rounded-full font-bold border border-accent/20">
              Verified University Records
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="card-themed p-5">
              <div className="text-3xl font-extrabold text-text tracking-tight">1,420</div>
              <div className="text-xs font-bold text-text-muted mt-1">Students Registered</div>
              <div className="text-[11px] text-text-muted/80 mt-0.5">Across 6 Academic Branches</div>
            </div>

            <div className="card-themed p-5">
              <div className="text-3xl font-extrabold text-text tracking-tight">138+</div>
              <div className="text-xs font-bold text-text-muted mt-1">Companies Participating</div>
              <div className="text-[11px] text-text-muted/80 mt-0.5">Tier 1, Tier 2 & Startups</div>
            </div>

            <div className="card-themed p-5">
              <div className="text-3xl font-extrabold text-primary tracking-tight">142+</div>
              <div className="text-xs font-bold text-text-muted mt-1">Opportunities Listed</div>
              <div className="text-[11px] text-text-muted/80 mt-0.5">Full-Time &amp; Internships</div>
            </div>

            <div className="card-themed p-5">
              <div className="text-3xl font-extrabold text-success tracking-tight">2,480</div>
              <div className="text-xs font-bold text-text-muted mt-1">Applications Submitted</div>
              <div className="text-[11px] text-text-muted/80 mt-0.5">94.2% Placement Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* 3.5 EMPANELED CORPORATE RECRUITERS & HIRING PARTNERS */}
      <section className="bg-surface-alt py-14 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-2 mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-[11px] font-bold uppercase tracking-wider border border-primary/20">
              <Building2 className="w-3.5 h-3.5" />
              <span>Institutional Hiring Partners</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-text tracking-tight">
              180+ Empaneled Corporate Recruiters
            </h2>
            <p className="text-xs sm:text-sm text-text-muted max-w-xl mx-auto">
              Premier multinational technology, finance, and engineering enterprises actively conducting campus placement drives.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
            <div className="card-themed p-4 text-center space-y-2 hover:border-primary transition-all">
              <div className="w-10 h-10 rounded-xl bg-surface-alt shadow-xs mx-auto flex items-center justify-center font-black text-base text-text border border-border">
                G
              </div>
              <div className="font-extrabold text-xs text-text">Google APAC</div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-badge-interview/15 text-badge-interview">
                Super Dream
              </span>
            </div>

            <div className="card-themed p-4 text-center space-y-2 hover:border-primary transition-all">
              <div className="w-10 h-10 rounded-xl bg-surface-alt shadow-xs mx-auto flex items-center justify-center font-black text-base text-primary border border-border">
                MS
              </div>
              <div className="font-extrabold text-xs text-text">Microsoft</div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-badge-interview/15 text-badge-interview">
                Super Dream
              </span>
            </div>

            <div className="card-themed p-4 text-center space-y-2 hover:border-primary transition-all">
              <div className="w-10 h-10 rounded-xl bg-surface-alt shadow-xs mx-auto flex items-center justify-center font-black text-base text-text border border-border">
                GS
              </div>
              <div className="font-extrabold text-xs text-text">Goldman Sachs</div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-badge-interview/15 text-badge-interview">
                Super Dream
              </span>
            </div>

            <div className="card-themed p-4 text-center space-y-2 hover:border-primary transition-all">
              <div className="w-10 h-10 rounded-xl bg-surface-alt shadow-xs mx-auto flex items-center justify-center font-black text-base text-primary border border-border">
                CS
              </div>
              <div className="font-extrabold text-xs text-text">Cisco Systems</div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-accent/15 text-accent">
                Dream Tier
              </span>
            </div>

            <div className="card-themed p-4 text-center space-y-2 hover:border-primary transition-all">
              <div className="w-10 h-10 rounded-xl bg-surface-alt shadow-xs mx-auto flex items-center justify-center font-black text-base text-success border border-border">
                D
              </div>
              <div className="font-extrabold text-xs text-text">Deloitte USI</div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-accent/15 text-accent">
                Dream Tier
              </span>
            </div>

            <div className="card-themed p-4 text-center space-y-2 hover:border-primary transition-all">
              <div className="w-10 h-10 rounded-xl bg-surface-alt shadow-xs mx-auto flex items-center justify-center font-black text-base text-text border border-border">
                TM
              </div>
              <div className="font-extrabold text-xs text-text">Tata Motors</div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-surface-alt text-text-muted border border-border">
                Standard Tier
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PROBLEM SECTION */}
      <section className="py-20 bg-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold text-danger uppercase tracking-wider bg-danger/10 px-3 py-1 rounded-full border border-danger/20">
              The Campus Challenge
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-text tracking-tight mt-3">
              The placement journey shouldn't be scattered.
            </h2>
            <p className="text-sm text-text-muted mt-3 leading-relaxed">
              Traditional campus placement drives rely on unorganized spreadsheets, fragmented messaging channels, and manual eligibility checks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="card-themed p-6 hover:shadow-card transition-all">
              <div className="w-12 h-12 rounded-2xl bg-danger/10 text-danger flex items-center justify-center mb-4">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-base text-text mb-2">Scattered Information</h3>
              <p className="text-xs text-text-muted leading-relaxed">
                Placement information scattered across multiple channels, notice boards, and chat groups, making critical drive details easy to lose.
              </p>
            </div>

            <div className="card-themed p-6 hover:shadow-card transition-all">
              <div className="w-12 h-12 rounded-2xl bg-warning/10 text-warning flex items-center justify-center mb-4">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-base text-text mb-2">Eligibility Confusion</h3>
              <p className="text-xs text-text-muted leading-relaxed">
                Complex company criteria involving 10th/12th percentages, CGPA thresholds, and backlog restrictions cause student uncertainty and disqualified submissions.
              </p>
            </div>

            <div className="card-themed p-6 hover:shadow-card transition-all">
              <div className="w-12 h-12 rounded-2xl bg-accent/10 text-accent flex items-center justify-center mb-4">
                <Briefcase className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-bold text-base text-text mb-2">No Centralized Tracking</h3>
              <p className="text-xs text-text-muted leading-relaxed">
                Students lack a consolidated dashboard showing round-by-round interview schedules, assessment links, and offer letter outcomes.
              </p>
            </div>

            <div className="card-themed p-6 hover:shadow-card transition-all">
              <div className="w-12 h-12 rounded-2xl bg-danger/10 text-danger flex items-center justify-center mb-4">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-base text-text mb-2">Missed Opportunities</h3>
              <p className="text-xs text-text-muted leading-relaxed">
                Crucial 24-hour application deadlines pass unnoticed, shutting qualified candidates out of premier recruitment opportunities.
              </p>
            </div>

            <div className="card-themed p-6 hover:shadow-card transition-all">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-bold text-base text-text mb-2">Manual Administration</h3>
              <p className="text-xs text-text-muted leading-relaxed">
                Placement officers spend countless hours manually parsing candidate rosters, validating GPAs, and emailing recruiter manifests.
              </p>
            </div>

            <div className="card-themed p-6 hover:shadow-card transition-all">
              <div className="w-12 h-12 rounded-2xl bg-accent/10 text-accent flex items-center justify-center mb-4">
                <PieChart className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-bold text-base text-text mb-2">Lack of Placement Analytics</h3>
              <p className="text-xs text-text-muted leading-relaxed">
                Institutions struggle to derive real-time departmental placement rates, salary tier distributions, and recruiter trend insights.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SOLUTION SECTION */}
      <section className="py-20 bg-surface border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold text-primary uppercase tracking-wider bg-primary/10 px-3 py-1 rounded-full border border-primary/20">
              The Unified Solution
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-text tracking-tight mt-3">
              One intelligent campus placement platform.
            </h2>
            <p className="text-sm text-text-muted mt-3 leading-relaxed">
              Career Connect centralizes campus recruitment into an integrated software ecosystem built specifically for university operations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="card-themed p-6 hover:border-primary transition-all shadow-subtle flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-primary text-primary-text flex items-center justify-center mb-5 shadow-sm">
                  <Search className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-lg text-text mb-2">Discover Opportunities</h3>
                <p className="text-xs text-text-muted leading-relaxed">
                  Search live openings with verified JDs, salary package tiers, and full-time vs internship filters.
                </p>
              </div>
            </div>

            <div className="card-themed p-6 hover:border-primary transition-all shadow-subtle flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-primary text-primary-text flex items-center justify-center mb-5 shadow-sm">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-lg text-text mb-2">Understand Eligibility</h3>
                <p className="text-xs text-text-muted leading-relaxed">
                  Instant algorithmic checks against CGPA cutoffs, allowed engineering branches, and backlog thresholds.
                </p>
              </div>
            </div>

            <div className="card-themed p-6 hover:border-primary transition-all shadow-subtle flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-primary text-primary-text flex items-center justify-center mb-5 shadow-sm">
                  <FileText className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-lg text-text mb-2">Manage Career Profile</h3>
                <p className="text-xs text-text-muted leading-relaxed">
                  Maintain standardized college credentials, verified semester grade sheets, technical skills, and resumes.
                </p>
              </div>
            </div>

            <div className="card-themed p-6 hover:border-primary transition-all shadow-subtle flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-primary text-primary-text flex items-center justify-center mb-5 shadow-sm">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-lg text-text mb-2">Track Placement Journey</h3>
                <p className="text-xs text-text-muted leading-relaxed">
                  Stage-by-stage Kanban tracking from registration to assessments, interview rounds, and offer letters.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. PRODUCT PREVIEW SECTION */}
      <section className="py-20 bg-brand-ivory border-t border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold text-brand-dark uppercase tracking-wider bg-brand-mint px-3 py-1 rounded-full border border-brand-emerald/30">
              Interactive Product Showcase
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark tracking-tight mt-3">
              Designed for high-impact campus recruitment.
            </h2>
            <p className="text-sm text-brand-muted mt-2">
              Linear-grade precision, Stripe-level information clarity, and Notion-clean structure.
            </p>

            <div className="inline-flex items-center gap-1 bg-white p-1 rounded-2xl border border-brand-border mt-6 shadow-subtle">
              <button
                onClick={() => setActiveTab('student')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  activeTab === 'student'
                    ? 'bg-brand-dark text-brand-emerald shadow-sm'
                    : 'text-slate-600 hover:text-brand-dark'
                }`}
              >
                Student Dashboard View
              </button>
              <button
                onClick={() => setActiveTab('admin')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  activeTab === 'admin'
                    ? 'bg-brand-dark text-brand-emerald shadow-sm'
                    : 'text-slate-600 hover:text-brand-dark'
                }`}
              >
                Placement Officer View
              </button>
            </div>
          </div>

          {/* Interactive Mock Dashboard Shell */}
          <div className="bg-white rounded-3xl border border-brand-border shadow-elevated overflow-hidden">
            <div className="bg-brand-dark text-white px-5 py-3.5 border-b border-brand-midnight flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                <span className="text-xs text-slate-300 font-mono ml-2">
                  careerconnect.campus.edu/{activeTab === 'student' ? 'student/dashboard' : 'admin/dashboard'}
                </span>
              </div>
              <span className="text-[10px] bg-brand-midnight text-brand-emerald font-bold px-2.5 py-0.5 rounded-full border border-brand-emerald/30">
                Live Prototype
              </span>
            </div>

            <div className="p-6 lg:p-8 bg-brand-ivory">
              {activeTab === 'student' ? (
                <div className="space-y-6">
                  <div className="bg-brand-dark rounded-2xl p-6 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div>
                      <div className="text-xs text-brand-emerald font-bold tracking-wide uppercase">
                        Current Semester • 7th Semester B.Tech
                      </div>
                      <h3 className="text-2xl font-bold mt-1">Good morning, Aarav Sharma 👋</h3>
                      <p className="text-xs text-slate-300 mt-1 max-w-md">
                        You qualify for {jobs.length} campus recruitment drives. 2 technical evaluations are scheduled this week.
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setRole('student');
                        navigateTo('/student/jobs');
                      }}
                      className="px-4 py-2 bg-brand-emerald hover:bg-emerald-400 text-brand-dark rounded-xl text-xs font-extrabold shadow-sm"
                    >
                      Browse {jobs.length} Opportunities
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="bg-white p-4 rounded-2xl border border-brand-border">
                      <div className="text-xs text-brand-muted font-medium">Verified CGPA</div>
                      <div className="text-2xl font-extrabold text-brand-dark mt-1">8.84</div>
                      <div className="text-[11px] text-brand-success font-semibold mt-1">Super Dream Tier Eligible</div>
                    </div>
                    <div className="bg-white p-4 rounded-2xl border border-brand-border">
                      <div className="text-xs text-brand-muted font-medium">Applications in Progress</div>
                      <div className="text-2xl font-extrabold text-brand-dark mt-1">3</div>
                      <div className="text-[11px] text-slate-500 font-medium mt-1">1 Interview, 1 OA, 1 Screening</div>
                    </div>
                    <div className="bg-white p-4 rounded-2xl border border-brand-border">
                      <div className="text-xs text-brand-muted font-medium">Profile Readiness</div>
                      <div className="text-2xl font-extrabold text-brand-emerald mt-1">94%</div>
                      <div className="text-[11px] text-slate-500 font-medium mt-1">Resume & Marks verified</div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="bg-brand-midnight text-white rounded-2xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div>
                      <div className="text-xs text-amber-400 font-bold tracking-wide uppercase">
                        Admin Directorate • 2026 Batch
                      </div>
                      <h3 className="text-2xl font-bold mt-1">Campus Placement Operations</h3>
                      <p className="text-xs text-slate-300 mt-1 max-w-md">
                        Manage corporate partner relationships, configure algorithmic eligibility criteria, and release student shortlists.
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setRole('admin');
                        navigateTo('/admin/dashboard');
                      }}
                      className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-brand-dark rounded-xl text-xs font-bold shadow-sm"
                    >
                      Open Admin Portal
                    </button>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-white p-4 rounded-2xl border border-brand-border">
                      <div className="text-xs text-brand-muted">Placed Rate</div>
                      <div className="text-2xl font-extrabold text-brand-dark mt-1">72.6%</div>
                      <div className="text-[10px] text-brand-success font-semibold">915 Students</div>
                    </div>
                    <div className="bg-white p-4 rounded-2xl border border-brand-border">
                      <div className="text-xs text-brand-muted">Avg Package</div>
                      <div className="text-2xl font-extrabold text-brand-dark mt-1">₹12.4 LPA</div>
                      <div className="text-[10px] text-brand-emerald font-semibold">Highest ₹54.2 LPA</div>
                    </div>
                    <div className="bg-white p-4 rounded-2xl border border-brand-border">
                      <div className="text-xs text-brand-muted">Active Drives</div>
                      <div className="text-2xl font-extrabold text-brand-dark mt-1">{jobs.length}</div>
                      <div className="text-[10px] text-amber-600 font-semibold">8 Upcoming</div>
                    </div>
                    <div className="bg-white p-4 rounded-2xl border border-brand-border">
                      <div className="text-xs text-brand-muted">Recruiters</div>
                      <div className="text-2xl font-extrabold text-brand-dark mt-1">138</div>
                      <div className="text-[10px] text-slate-500">Tier 1 & Tier 2</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 7. HOW IT WORKS */}
      <section className="py-20 bg-white border-t border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold text-brand-dark uppercase tracking-wider bg-brand-mint px-3 py-1 rounded-full border border-brand-emerald/30">
              The 4-Step Process
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark tracking-tight mt-3">
              How Career Connect works.
            </h2>
            <p className="text-sm text-brand-muted mt-2">
              A structured roadmap from day one of placement registration to signing your offer letter.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="p-6 rounded-3xl bg-brand-ivory border border-brand-border flex flex-col justify-between">
              <div>
                <span className="w-10 h-10 rounded-2xl bg-brand-dark text-brand-emerald text-sm font-black flex items-center justify-center mb-4 shadow-sm">
                  01
                </span>
                <h3 className="font-bold text-base text-brand-dark mb-2">Create Your Profile</h3>
                <p className="text-xs text-brand-muted leading-relaxed">
                  Enter your academic records, upload your standardized PDF resume, and list your technical competencies.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-brand-ivory border border-brand-border flex flex-col justify-between">
              <div>
                <span className="w-10 h-10 rounded-2xl bg-brand-dark text-brand-emerald text-sm font-black flex items-center justify-center mb-4 shadow-sm">
                  02
                </span>
                <h3 className="font-bold text-base text-brand-dark mb-2">Discover Eligible Jobs</h3>
                <p className="text-xs text-brand-muted leading-relaxed">
                  Filter verified campus openings by compensation packages, job role types, and allowed branches.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-brand-ivory border border-brand-border flex flex-col justify-between">
              <div>
                <span className="w-10 h-10 rounded-2xl bg-brand-dark text-brand-emerald text-sm font-black flex items-center justify-center mb-4 shadow-sm">
                  03
                </span>
                <h3 className="font-bold text-base text-brand-dark mb-2">Apply with 1-Click</h3>
                <p className="text-xs text-brand-muted leading-relaxed">
                  The automated rule engine verifies your CGPA and backlogs, preventing disqualified submissions.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-brand-ivory border border-brand-border flex flex-col justify-between">
              <div>
                <span className="w-10 h-10 rounded-2xl bg-brand-dark text-brand-emerald text-sm font-black flex items-center justify-center mb-4 shadow-sm">
                  04
                </span>
                <h3 className="font-bold text-base text-brand-dark mb-2">Track Your Journey</h3>
                <p className="text-xs text-brand-muted leading-relaxed">
                  Follow application status timelines, interview invitations, coding challenges, and offer letters.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. STUDENT VS ADMIN SECTION */}
      <section className="py-20 bg-brand-ivory border-t border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold text-brand-dark uppercase tracking-wider bg-brand-mint px-3 py-1 rounded-full border border-brand-emerald/30">
              Role Separation
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark tracking-tight mt-3">
              Tailored capabilities for every user.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Student Side */}
            <div className="p-8 rounded-3xl bg-white border border-brand-border shadow-subtle space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-brand-dark text-brand-emerald flex items-center justify-center shadow-md">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-bold text-brand-emerald uppercase tracking-wider">For College Students</span>
                  <h3 className="text-2xl font-bold text-brand-dark">Student Portal</h3>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-start gap-3 bg-brand-ivory p-3.5 rounded-2xl border border-brand-border">
                  <CheckCircle2 className="w-5 h-5 text-brand-emerald shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-brand-dark">Smart Opportunity Discovery</h4>
                    <p className="text-xs text-brand-muted">Search verified jobs matching your exact engineering branch and salary goals.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-brand-ivory p-3.5 rounded-2xl border border-brand-border">
                  <CheckCircle2 className="w-5 h-5 text-brand-emerald shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-brand-dark">Algorithmic Eligibility</h4>
                    <p className="text-xs text-brand-muted">Transparent pass/fail criteria evaluation before you submit candidacy.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-brand-ivory p-3.5 rounded-2xl border border-brand-border">
                  <CheckCircle2 className="w-5 h-5 text-brand-emerald shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-brand-dark">Unified Candidate Dossier</h4>
                    <p className="text-xs text-brand-muted">Maintain verified semester grades, technical projects, and resumes in one place.</p>
                  </div>
                </div>
              </div>

              <button
                onClick={() => {
                  setRole('student');
                  navigateTo('/student/dashboard');
                }}
                className="w-full py-3 bg-brand-dark hover:bg-slate-900 text-brand-emerald font-extrabold rounded-2xl text-xs shadow-sm flex items-center justify-center gap-2 transition-all border border-brand-emerald/30"
              >
                <span>Launch Student Portal</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Admin Side */}
            <div className="p-8 rounded-3xl bg-brand-dark text-white border border-brand-midnight shadow-subtle space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-amber-500 text-brand-dark flex items-center justify-center shadow-md">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">For Placement Directorate</span>
                  <h3 className="text-2xl font-bold text-white">Administrator Portal</h3>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-start gap-3 bg-brand-midnight p-3.5 rounded-2xl border border-brand-dark">
                  <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-white">Publish & Manage Job Drives</h4>
                    <p className="text-xs text-slate-300">Set minimum CGPA cutoffs, allowed engineering branches, and deadlines.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-brand-midnight p-3.5 rounded-2xl border border-brand-dark">
                  <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-white">Recruiter Manifest & Export</h4>
                    <p className="text-xs text-slate-300">Export verified candidate rosters directly to recruiter-ready Excel/CSV formats.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-brand-midnight p-3.5 rounded-2xl border border-brand-dark">
                  <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-white">Executive Intelligence</h4>
                    <p className="text-xs text-slate-300">Live analytics on offers released, median package trends, and branch performance.</p>
                  </div>
                </div>
              </div>

              <button
                onClick={() => {
                  setRole('admin');
                  navigateTo('/admin/dashboard');
                }}
                className="w-full py-3 bg-amber-500 hover:bg-amber-400 text-brand-dark font-extrabold rounded-2xl text-xs shadow-sm flex items-center justify-center gap-2 transition-all"
              >
                <span>Launch Placement Admin Portal</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 9. CTA SECTION */}
      <section className="py-20 bg-brand-dark text-white relative overflow-hidden border-t border-brand-midnight">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-brand-emerald/20 text-brand-emerald text-xs font-bold tracking-wider uppercase border border-brand-emerald/30">
            <Sparkles className="w-3.5 h-3.5" />
            Empowering Campus Recruitment
          </span>

          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Your next opportunity starts here.
          </h2>

          <p className="text-slate-300 text-sm max-w-xl mx-auto leading-relaxed">
            Experience the complete campus recruitment ecosystem. Test opportunity discovery, check eligibility, and switch roles seamlessly.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button
              onClick={() => navigateTo('/register')}
              className="px-7 py-3.5 rounded-2xl bg-brand-emerald hover:bg-emerald-400 text-brand-dark font-black text-xs shadow-lg transition-all flex items-center gap-2"
            >
              <span>Create Student Account</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => {
                setRole('student');
                navigateTo('/student/jobs');
              }}
              className="px-7 py-3.5 rounded-2xl bg-brand-midnight hover:bg-slate-800 text-white font-bold text-xs border border-brand-border/40 transition-all"
            >
              Explore Platform
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
