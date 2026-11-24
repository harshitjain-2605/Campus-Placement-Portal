import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { JobTier, JobType } from '../../types';
import {
  Briefcase,
  Calendar,
  Clock,
  CheckCircle2,
  Users,
  Search,
  Plus,
  X,
  Building2,
  Sparkles,
  ArrowRight,
  Edit3,
  Eye,
  Filter
} from 'lucide-react';

export const AdminJobDrives: React.FC = () => {
  const { jobs, setSelectedJob, navigateTo } = useApp();
  const [search, setSearch] = useState('');
  const [selectedTier, setSelectedTier] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');

  const filteredJobs = jobs.filter((j) => {
    if (selectedTier !== 'all' && j.tier !== selectedTier) return false;
    if (selectedStatus !== 'all' && (j.status || 'Active') !== selectedStatus) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return j.companyName.toLowerCase().includes(q) || j.roleTitle.toLowerCase().includes(q);
    }
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-brand-border">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-dark tracking-tight">
            Campus Recruitment Drives
          </h1>
          <p className="text-xs sm:text-sm text-brand-muted mt-1">
            Publish job openings, set algorithmic eligibility parameters, and track student application cohorts.
          </p>
        </div>

        <button
          onClick={() => navigateTo('/admin/jobs/create')}
          className="px-4 py-2 bg-brand-emerald hover:bg-emerald-400 text-brand-dark rounded-xl text-xs font-black shadow-sm transition-all flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" />
          <span>Publish New Job Drive</span>
        </button>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white p-3 rounded-2xl border border-brand-border shadow-subtle">
        <div className="relative flex-1">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Filter published drives by company or title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs bg-brand-ivory border border-brand-border rounded-xl focus:bg-white focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2">
          <select
            value={selectedTier}
            onChange={(e) => setSelectedTier(e.target.value)}
            className="px-3 py-1.5 text-xs bg-brand-ivory border border-brand-border rounded-xl focus:bg-white"
          >
            <option value="all">All Tiers ({jobs.length})</option>
            <option value="Super Dream">Super Dream (&ge; 18 LPA)</option>
            <option value="Dream">Dream (10 - 18 LPA)</option>
            <option value="Standard">Standard (&lt; 10 LPA)</option>
          </select>

          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-3 py-1.5 text-xs bg-brand-ivory border border-brand-border rounded-xl focus:bg-white"
          >
            <option value="all">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Upcoming">Upcoming</option>
            <option value="Closed">Closed</option>
            <option value="Completed">Completed</option>
          </select>
        </div>
      </div>

      {/* Drives Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredJobs.map((job) => (
          <div
            key={job.id}
            className="bg-white rounded-3xl border border-brand-border p-6 shadow-subtle hover:shadow-card hover:border-brand-emerald/40 transition-all space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <img
                    src={job.companyLogo}
                    alt={job.companyName}
                    className="w-12 h-12 rounded-xl object-contain border border-brand-border bg-brand-ivory p-1"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-extrabold text-base text-brand-dark">{job.companyName}</h3>
                      <span
                        className={`text-[10px] font-black px-2 py-0.5 rounded-full border ${
                          job.tier === 'Super Dream'
                            ? 'bg-purple-50 text-purple-800 border-purple-200'
                            : job.tier === 'Dream'
                            ? 'bg-brand-mint text-brand-dark border-brand-emerald/30'
                            : 'bg-slate-100 text-slate-700 border-slate-200'
                        }`}
                      >
                        {job.tier}
                      </span>
                    </div>
                    <h4 className="font-bold text-xs text-brand-dark mt-0.5">{job.roleTitle}</h4>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-base font-black text-brand-dark block">
                    {job.ctc}
                  </span>
                  <span className="text-[10px] text-brand-muted uppercase font-bold tracking-wider">
                    {job.jobType}
                  </span>
                </div>
              </div>

              <p className="text-xs text-brand-muted line-clamp-2 leading-relaxed">
                {job.description}
              </p>

              {/* Criteria & Schedule Matrix */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs bg-brand-ivory p-3 rounded-2xl border border-brand-border">
                <div>
                  <span className="text-[10px] text-brand-muted block font-semibold">Min CGPA</span>
                  <strong className="text-brand-dark font-black">&ge; {job.eligibility.minCgpa}</strong>
                </div>
                <div>
                  <span className="text-[10px] text-brand-muted block font-semibold">Backlogs</span>
                  <strong className="text-brand-dark font-black">{job.eligibility.maxBacklogs} allowed</strong>
                </div>
                <div>
                  <span className="text-[10px] text-brand-muted block font-semibold">Candidates</span>
                  <strong className="text-brand-emerald font-black">{job.applicantsCount} Applied</strong>
                </div>
                <div>
                  <span className="text-[10px] text-brand-muted block font-semibold">Drive Date</span>
                  <strong className="text-brand-dark font-black">{job.driveDate}</strong>
                </div>
              </div>
            </div>

            {/* Bottom Row Actions */}
            <div className="pt-3 border-t border-brand-border flex items-center justify-between text-xs">
              <span className="text-red-700 font-semibold flex items-center gap-1 text-[11px]">
                <Clock className="w-3.5 h-3.5" />
                Deadline {job.deadline}
              </span>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => navigateTo(`/admin/jobs/${job.id}/edit`)}
                  className="p-1.5 bg-brand-ivory hover:bg-slate-100 text-brand-muted hover:text-brand-dark rounded-xl border border-brand-border transition-all"
                  title="Edit Drive Settings"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => setSelectedJob(job)}
                  className="px-2.5 py-1.5 bg-brand-ivory hover:bg-slate-100 text-brand-dark rounded-xl text-xs font-bold border border-brand-border transition-all flex items-center gap-1"
                >
                  <Eye className="w-3 h-3" />
                  <span>Criteria</span>
                </button>

                <button
                  onClick={() => navigateTo(`/admin/jobs/${job.id}/applicants`)}
                  className="px-3 py-1.5 bg-brand-dark hover:bg-brand-midnight text-white rounded-xl text-xs font-black shadow-xs transition-all flex items-center gap-1"
                >
                  <span>Applicants</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
