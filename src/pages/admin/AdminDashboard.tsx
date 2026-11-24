import React from 'react';
import { useApp } from '../../context/AppContext';
import { mockAdminStats, mockStudentRoster } from '../../mockData';
import {
  ShieldCheck,
  TrendingUp,
  Building2,
  Users,
  FilePlus2,
  Download,
  Calendar,
  Award,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  PieChart,
  Briefcase,
  Layers,
  ChevronRight,
  Clock
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { jobs, companies, applications, navigateTo, addToast } = useApp();

  return (
    <div className="space-y-8">
      {/* Top Banner */}
      <div className="bg-brand-dark rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden shadow-elevated border border-brand-midnight">
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="bg-amber-400/20 text-amber-300 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-amber-400/30 uppercase tracking-wide">
                Directorate Command Center
              </span>
              <span className="text-xs text-slate-300">University Placement Cell</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Dr. Priya Mehta — Placement Operations
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
              Managing 2026 Batch campus recruitment across 6 engineering departments with {companies.length} corporate hiring partners.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => navigateTo('/admin/jobs/create')}
              className="px-4 py-2.5 bg-brand-emerald hover:bg-emerald-400 text-brand-dark rounded-xl text-xs font-black shadow-sm transition-all flex items-center gap-1.5"
            >
              <FilePlus2 className="w-4 h-4" />
              <span>Publish Job Drive</span>
            </button>

            <button
              onClick={() => navigateTo('/admin/companies')}
              className="px-4 py-2.5 bg-brand-midnight hover:bg-slate-800 text-slate-200 rounded-xl text-xs font-bold border border-brand-border/30 transition-all flex items-center gap-1.5"
            >
              <Building2 className="w-4 h-4" />
              <span>Manage Partners</span>
            </button>
          </div>
        </div>
      </div>

      {/* 6 KPI Cards: Registered Students, Companies, Active Job Postings, Total Applications, Students Placed, Placement Rate */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        <div className="bg-white p-4 rounded-2xl border border-brand-border shadow-subtle">
          <span className="text-[10px] font-bold text-brand-muted uppercase tracking-wider block">Registered</span>
          <div className="text-2xl font-extrabold text-brand-dark mt-1">{mockAdminStats.totalStudents}</div>
          <span className="text-[10px] text-slate-400">Class of 2026</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-brand-border shadow-subtle">
          <span className="text-[10px] font-bold text-brand-muted uppercase tracking-wider block">Companies</span>
          <div className="text-2xl font-extrabold text-brand-dark mt-1">{companies.length}</div>
          <span className="text-[10px] text-brand-emerald font-semibold">Tier 1 & Dream</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-brand-border shadow-subtle">
          <span className="text-[10px] font-bold text-brand-muted uppercase tracking-wider block">Active Drives</span>
          <div className="text-2xl font-extrabold text-brand-dark mt-1">{jobs.length}</div>
          <span className="text-[10px] text-amber-600 font-semibold">Open for apply</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-brand-border shadow-subtle">
          <span className="text-[10px] font-bold text-brand-muted uppercase tracking-wider block">Applications</span>
          <div className="text-2xl font-extrabold text-brand-dark mt-1">{mockAdminStats.totalApplications}</div>
          <span className="text-[10px] text-slate-400">In assessment</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-brand-border shadow-subtle">
          <span className="text-[10px] font-bold text-brand-muted uppercase tracking-wider block">Placed</span>
          <div className="text-2xl font-extrabold text-brand-success mt-1">{mockAdminStats.placedStudents}</div>
          <span className="text-[10px] text-brand-success font-semibold">Verified offers</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-brand-border shadow-subtle">
          <span className="text-[10px] font-bold text-brand-muted uppercase tracking-wider block">Placed Rate</span>
          <div className="text-2xl font-extrabold text-brand-emerald mt-1">{mockAdminStats.placementRate}%</div>
          <span className="text-[10px] text-brand-emerald font-semibold">Target: 85%</span>
        </div>
      </div>

      {/* Visual Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Chart 1: Application Status Distribution */}
        <div className="bg-white p-6 rounded-3xl border border-brand-border shadow-subtle space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-sm text-brand-dark">1. Application Status Distribution</h3>
              <p className="text-xs text-brand-muted">Proportion of candidate candidacies across stages</p>
            </div>
            <span className="text-xs font-bold text-brand-emerald">2,480 Total</span>
          </div>

          <div className="space-y-2.5 pt-2">
            {mockAdminStats.applicationDistribution.map((item) => (
              <div key={item.status} className="space-y-1">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-700">{item.status}</span>
                  <span className="text-brand-dark font-mono font-bold">{item.count} ({item.percentage}%)</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${item.percentage}%`, backgroundColor: item.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chart 2: Applications Trend Over Time */}
        <div className="bg-white p-6 rounded-3xl border border-brand-border shadow-subtle space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-sm text-brand-dark">2. Applications Trend Over Time</h3>
              <p className="text-xs text-brand-muted">Cumulative application growth across semester</p>
            </div>
            <span className="text-xs font-bold text-brand-success">+71% this month</span>
          </div>

          <div className="h-44 flex items-end gap-6 pt-4 px-4 justify-between border-b border-slate-200">
            {mockAdminStats.applicationsOverTime.map((item) => {
              const heightPct = Math.round((item.count / 2500) * 100);
              return (
                <div key={item.month} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                  <span className="text-[10px] font-mono text-slate-500">{item.count}</span>
                  <div
                    className="w-full bg-brand-emerald/80 hover:bg-brand-emerald rounded-t-lg transition-all"
                    style={{ height: `${heightPct}%` }}
                  />
                  <span className="text-xs font-bold text-brand-dark">{item.month}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Live Drives & Candidate Cohort Snapshot */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Active Drives Table (2 Cols) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-base text-brand-dark">Active Campus Recruitment Drives</h3>
            <button
              onClick={() => navigateTo('/admin/jobs')}
              className="text-xs text-brand-emerald hover:underline font-bold"
            >
              Manage All Drives →
            </button>
          </div>

          <div className="bg-white rounded-3xl border border-brand-border shadow-subtle overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-brand-ivory border-b border-brand-border text-slate-500 uppercase tracking-wider font-bold">
                  <tr>
                    <th className="px-5 py-3.5">Company & Role</th>
                    <th className="px-4 py-3.5">Package</th>
                    <th className="px-4 py-3.5">Cutoff</th>
                    <th className="px-4 py-3.5">Applicants</th>
                    <th className="px-4 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                  {jobs.slice(0, 4).map((job) => (
                    <tr key={job.id} className="hover:bg-brand-ivory/60 transition-colors">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2.5">
                          <img
                            src={job.companyLogo}
                            alt={job.companyName}
                            className="w-8 h-8 rounded-lg object-cover border border-slate-200 bg-white shrink-0"
                          />
                          <div>
                            <span className="font-bold text-brand-dark block">{job.companyName}</span>
                            <span className="text-[11px] text-brand-muted line-clamp-1">{job.roleTitle}</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 font-extrabold text-brand-success text-xs">
                        {job.ctc}
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="bg-brand-mint text-brand-dark font-bold px-2 py-0.5 rounded text-[10px]">
                          ≥ {job.eligibility.minCgpa} CGPA
                        </span>
                      </td>
                      <td className="px-4 py-3.5 font-bold text-brand-dark">
                        {job.applicantsCount} Candidates
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        <button
                          onClick={() => navigateTo(`/admin/jobs/${job.id}/applicants`)}
                          className="px-2.5 py-1 bg-brand-dark text-brand-emerald rounded-lg font-bold text-[11px]"
                        >
                          View Cohort
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Quick Actions (1 Col) */}
        <div className="space-y-4">
          <h3 className="font-bold text-base text-brand-dark">Executive Actions</h3>
          <div className="bg-white p-6 rounded-3xl border border-brand-border shadow-subtle space-y-3 text-xs font-semibold">
            <button
              onClick={() => navigateTo('/admin/jobs/create')}
              className="w-full p-3 rounded-2xl bg-brand-ivory hover:bg-slate-100 border border-brand-border flex items-center justify-between text-brand-dark transition-colors"
            >
              <span className="flex items-center gap-2">
                <FilePlus2 className="w-4 h-4 text-brand-emerald" />
                Publish New Campus Drive
              </span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>

            <button
              onClick={() => navigateTo('/admin/companies')}
              className="w-full p-3 rounded-2xl bg-brand-ivory hover:bg-slate-100 border border-brand-border flex items-center justify-between text-brand-dark transition-colors"
            >
              <span className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-brand-emerald" />
                Onboard Recruiter Partner
              </span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>

            <button
              onClick={() => navigateTo('/admin/reports')}
              className="w-full p-3 rounded-2xl bg-brand-ivory hover:bg-slate-100 border border-brand-border flex items-center justify-between text-brand-dark transition-colors"
            >
              <span className="flex items-center gap-2">
                <Download className="w-4 h-4 text-brand-emerald" />
                Generate Executive Reports
              </span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
