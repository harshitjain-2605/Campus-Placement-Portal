import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { JobOpportunity, JobType, JobTier } from '../../types';
import {
  Search,
  Filter,
  Bookmark,
  CheckCircle2,
  XCircle,
  MapPin,
  Clock,
  Sparkles,
  ArrowUpDown,
  Building2,
  SlidersHorizontal,
  X
} from 'lucide-react';

export const StudentOpportunities: React.FC = () => {
  const { jobs, setSelectedJob, toggleBookmark, checkEligibility, student } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedTier, setSelectedTier] = useState<string>('all');
  const [eligibleOnly, setEligibleOnly] = useState(false);
  const [bookmarkedOnly, setBookmarkedOnly] = useState(false);
  const [sortBy, setSortBy] = useState<'deadline' | 'ctc'>('deadline');

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = job.companyName.toLowerCase().includes(q);
        const matchesRole = job.roleTitle.toLowerCase().includes(q);
        const matchesLoc = job.location.toLowerCase().includes(q);
        if (!matchesName && !matchesRole && !matchesLoc) return false;
      }

      // Job Type filter
      if (selectedType !== 'all' && job.jobType !== selectedType) {
        return false;
      }

      // Tier filter
      if (selectedTier !== 'all' && job.tier !== selectedTier) {
        return false;
      }

      // Bookmarked filter
      if (bookmarkedOnly && !job.isBookmarked) {
        return false;
      }

      // Eligibility filter
      if (eligibleOnly) {
        const { isEligible } = checkEligibility(job);
        if (!isEligible) return false;
      }

      return true;
    });
  }, [jobs, searchQuery, selectedType, selectedTier, bookmarkedOnly, eligibleOnly, checkEligibility]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-border">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-text tracking-tight">
            Job & Internship Opportunities
          </h1>
          <p className="text-xs sm:text-sm text-text-muted mt-1">
            Discover active campus placement drives, review eligibility criteria, and register your candidacy.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="bg-accent/10 text-accent border border-accent/20 text-xs font-bold px-3 py-1.5 rounded-full">
            {filteredJobs.length} Opportunities Found
          </span>
        </div>
      </div>

      {/* Search and Filters Bar */}
      <div className="card-themed p-4 sm:p-5 space-y-4">
        {/* Top Search Input */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-text-muted absolute left-3.5 top-3.5" />
            <input
              type="text"
              placeholder="Search by company name, role (e.g. Software Engineer, SDE), or location..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm bg-surface-alt border border-border rounded-xl text-text placeholder-text-muted focus:bg-surface focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-3 text-text-muted hover:text-text"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="px-3 py-2.5 bg-surface-alt border border-border rounded-xl text-xs font-medium text-text focus:bg-surface focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="all">All Role Types</option>
              <option value="Full-Time">Full-Time</option>
              <option value="Internship + PPO">Internship + PPO</option>
              <option value="Internship">Internship</option>
            </select>

            <select
              value={selectedTier}
              onChange={(e) => setSelectedTier(e.target.value)}
              className="px-3 py-2.5 bg-surface-alt border border-border rounded-xl text-xs font-medium text-text focus:bg-surface focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="all">All Tiers</option>
              <option value="Super Dream">Super Dream (≥ 18 LPA)</option>
              <option value="Dream">Dream (≥ 10 LPA)</option>
              <option value="Standard">Standard Tier</option>
            </select>
          </div>
        </div>

        {/* Bottom Toggle Pills */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-border text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setEligibleOnly(!eligibleOnly)}
              className={`px-3 py-1.5 rounded-xl font-semibold transition-all flex items-center gap-1.5 ${
                eligibleOnly
                  ? 'bg-accent text-white shadow-sm'
                  : 'bg-surface-alt text-text-muted border border-border hover:bg-surface'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Eligible Only ({student.cgpa} CGPA)</span>
            </button>

            <button
              onClick={() => setBookmarkedOnly(!bookmarkedOnly)}
              className={`px-3 py-1.5 rounded-xl font-semibold transition-all flex items-center gap-1.5 ${
                bookmarkedOnly
                  ? 'bg-primary text-primary-text shadow-sm'
                  : 'bg-surface-alt text-text-muted border border-border hover:bg-surface'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span>Saved Bookmarks</span>
            </button>
          </div>

          <div className="flex items-center gap-2 text-text-muted font-medium">
            <span>Sort by:</span>
            <button
              onClick={() => setSortBy(sortBy === 'deadline' ? 'ctc' : 'deadline')}
              className="text-text font-bold hover:underline flex items-center gap-1"
            >
              {sortBy === 'deadline' ? 'Deadline (Soonest)' : 'Compensation (Highest)'}
              <ArrowUpDown className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Opportunities Grid */}
      {filteredJobs.length === 0 ? (
        <div className="card-themed p-12 text-center space-y-3">
          <Building2 className="w-12 h-12 text-text-muted/50 mx-auto" />
          <h3 className="text-base font-bold text-text">No matching opportunities found</h3>
          <p className="text-xs text-text-muted max-w-sm mx-auto">
            Try adjusting your search keywords, role filters, or disabling the "Eligible Only" switch.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedType('all');
              setSelectedTier('all');
              setEligibleOnly(false);
              setBookmarkedOnly(false);
            }}
            className="btn-secondary text-xs"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredJobs.map((job) => {
            const { isEligible } = checkEligibility(job);

            return (
              <div
                key={job.id}
                className="card-themed p-5 hover:shadow-card transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Top Bar */}
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={job.companyLogo}
                        alt={job.companyName}
                        className="w-11 h-11 rounded-xl object-cover border border-border bg-surface p-0.5 shrink-0"
                      />
                      <div>
                        <h3 className="font-bold text-base text-text leading-none">{job.companyName}</h3>
                        <span className="text-[11px] text-text-muted mt-1 block">{job.location}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => toggleBookmark(job.id)}
                        className={`p-1.5 rounded-lg border transition-colors ${
                          job.isBookmarked
                            ? 'bg-accent/15 border-accent text-accent'
                            : 'bg-surface border-border text-text-muted hover:text-text'
                        }`}
                        title="Bookmark"
                      >
                        <Bookmark className={`w-3.5 h-3.5 ${job.isBookmarked ? 'fill-accent text-accent' : ''}`} />
                      </button>
                    </div>
                  </div>

                  {/* Role Title & Tier */}
                  <div className="space-y-1.5 mb-3">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          job.tier === 'Super Dream'
                            ? 'bg-purple-500/15 text-purple-700 dark:text-purple-300 border border-purple-500/30'
                            : job.tier === 'Dream'
                            ? 'bg-accent/15 text-accent border border-accent/30'
                            : 'bg-surface-alt text-text-muted border border-border'
                        }`}
                      >
                        {job.tier}
                      </span>
                      <span className="text-[10px] bg-surface-alt text-text-muted border border-border px-2 py-0.5 rounded-full font-medium">
                        {job.jobType}
                      </span>
                    </div>

                    <h4 className="font-bold text-sm text-text line-clamp-1 hover:text-primary transition-colors">
                      {job.roleTitle}
                    </h4>

                    <p className="text-xs text-text-muted line-clamp-2 leading-relaxed">
                      {job.description}
                    </p>
                  </div>

                  {/* CTC & Eligibility Status */}
                  <div className="p-3 rounded-xl bg-surface-alt border border-border space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-text-muted font-medium">Package CTC:</span>
                      <span className="font-extrabold text-success text-sm">{job.ctc}</span>
                    </div>

                    <div className="flex items-center justify-between text-[11px] pt-1 border-t border-border">
                      <span className="text-text-muted">Eligibility Status:</span>
                      {isEligible ? (
                        <span className="inline-flex items-center gap-1 text-success font-bold">
                          <CheckCircle2 className="w-3.5 h-3.5 text-success" />
                          Eligible
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-danger font-bold">
                          <XCircle className="w-3.5 h-3.5 text-danger" />
                          Ineligible
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Bottom Actions */}
                <div className="pt-4 mt-3 border-t border-border flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1 text-[11px] text-danger font-medium">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Closes {job.deadline}</span>
                  </div>

                  <button
                    onClick={() => setSelectedJob(job)}
                    className="btn-primary text-xs py-1.5 px-3.5"
                  >
                    View Details
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
