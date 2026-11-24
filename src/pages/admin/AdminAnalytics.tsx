import React from 'react';
import { useApp } from '../../context/AppContext';
import { mockAdminStats } from '../../mockData';
import {
  PieChart,
  TrendingUp,
  Award,
  DollarSign,
  Download,
  Building2,
  Users,
  CheckCircle2,
  Sparkles,
  ArrowUpRight
} from 'lucide-react';

export const AdminAnalytics: React.FC = () => {
  const { addToast } = useApp();

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-brand-border">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-brand-mint text-brand-dark text-xs font-black px-2.5 py-0.5 rounded-full border border-brand-emerald/30 uppercase tracking-wide">
              Executive Telemetry
            </span>
            <span className="text-xs text-brand-muted">Cohort 2026 Live Intelligence</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-dark tracking-tight">
            Placement Analytics &amp; Institutional Trends
          </h1>
          <p className="text-xs sm:text-sm text-brand-muted mt-1">
            Real-time statistical synthesis of corporate recruitment outcomes, compensation distributions, and departmental performance.
          </p>
        </div>

        <button
          onClick={() =>
            addToast(
              'Board Report Exported',
              'Compiled certified university placement executive summary for the Governing Council.',
              'info'
            )
          }
          className="px-4 py-2 bg-brand-emerald hover:bg-emerald-400 text-brand-dark rounded-xl text-xs font-black shadow-sm transition-all flex items-center gap-1.5"
        >
          <Download className="w-4 h-4" />
          <span>Export Board Report (PDF)</span>
        </button>
      </div>

      {/* 4 Core Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-white p-5 rounded-3xl border border-brand-border shadow-subtle">
          <span className="text-xs text-brand-muted font-bold block mb-1">Highest Signed Package</span>
          <div className="text-2xl sm:text-3xl font-black text-brand-success">
            {mockAdminStats.highestPackage}
          </div>
          <span className="text-[11px] text-brand-muted mt-1 block">Super Dream Tier (Google)</span>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-brand-border shadow-subtle">
          <span className="text-xs text-brand-muted font-bold block mb-1">Average Campus Package</span>
          <div className="text-2xl sm:text-3xl font-black text-brand-dark">
            {mockAdminStats.averagePackage}
          </div>
          <span className="text-[11px] text-brand-emerald font-bold mt-1 flex items-center gap-0.5">
            <ArrowUpRight className="w-3.5 h-3.5" /> +14.2% YoY Growth
          </span>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-brand-border shadow-subtle">
          <span className="text-xs text-brand-muted font-bold block mb-1">Median CTC Package</span>
          <div className="text-2xl sm:text-3xl font-black text-brand-dark">
            {mockAdminStats.medianPackage}
          </div>
          <span className="text-[11px] text-brand-muted mt-1 block">50th Percentile Benchmark</span>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-brand-border shadow-subtle">
          <span className="text-xs text-brand-muted font-bold block mb-1">Total Offers Released</span>
          <div className="text-2xl sm:text-3xl font-black text-brand-dark">
            {mockAdminStats.totalOffers}
          </div>
          <span className="text-[11px] text-brand-muted mt-1 block">Across 138 Recruiters</span>
        </div>
      </div>

      {/* Branch-wise Breakdown Table & Visual Bars */}
      <div className="bg-white rounded-3xl border border-brand-border p-6 sm:p-8 shadow-subtle space-y-6">
        <div>
          <h3 className="font-extrabold text-base text-brand-dark">Departmental Placement Performance</h3>
          <p className="text-xs text-brand-muted">Comparative breakdown across all engineering academic programs</p>
        </div>

        <div className="space-y-4">
          {mockAdminStats.branchStats.map((branch) => (
            <div key={branch.branch} className="p-4 rounded-2xl bg-brand-ivory border border-brand-border space-y-2">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs gap-1">
                <span className="font-bold text-sm text-brand-dark">{branch.branch}</span>
                <div className="flex items-center gap-3">
                  <span className="text-brand-muted font-medium">
                    Avg CTC: <strong className="text-brand-dark">{branch.avgCtc}</strong>
                  </span>
                  <span className="text-brand-dark font-black text-sm">{branch.percentage}% Placed</span>
                  <span className="text-[11px] text-brand-muted font-mono">({branch.placed} / {branch.total})</span>
                </div>
              </div>

              <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    branch.percentage >= 80
                      ? 'bg-brand-emerald'
                      : branch.percentage >= 70
                      ? 'bg-brand-dark'
                      : 'bg-amber-500'
                  }`}
                  style={{ width: `${branch.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sector Breakdown Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-brand-border shadow-subtle space-y-2">
          <span className="text-xs font-black text-brand-dark uppercase tracking-wider">Product &amp; Software</span>
          <div className="text-3xl font-black text-brand-dark">48%</div>
          <p className="text-xs text-brand-muted">Google, Microsoft, Amazon, Cisco, Oracle, Startups</p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-brand-border shadow-subtle space-y-2">
          <span className="text-xs font-black text-brand-dark uppercase tracking-wider">Fintech &amp; Quant</span>
          <div className="text-3xl font-black text-brand-dark">22%</div>
          <p className="text-xs text-brand-muted">Goldman Sachs, Morgan Stanley, DE Shaw, J.P. Morgan</p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-brand-border shadow-subtle space-y-2">
          <span className="text-xs font-black text-brand-dark uppercase tracking-wider">Consulting &amp; Advisory</span>
          <div className="text-3xl font-black text-brand-dark">18%</div>
          <p className="text-xs text-brand-muted">Deloitte USI, PwC, EY, McKinsey Digital</p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-brand-border shadow-subtle space-y-2">
          <span className="text-xs font-black text-brand-dark uppercase tracking-wider">Core Engineering</span>
          <div className="text-3xl font-black text-brand-dark">12%</div>
          <p className="text-xs text-brand-muted">Tata Motors, L&amp;T, Texas Instruments, Qualcomm</p>
        </div>
      </div>
    </div>
  );
};
