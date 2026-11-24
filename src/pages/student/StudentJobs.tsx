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
  X,
  LayoutGrid,
  List,
  Calendar,
  Send,
  Eye,
  Award
} from 'lucide-react';

export const StudentJobs: React.FC = () => {
  const { jobs, student, checkEligibility, toggleBookmark, applyToJob, navigateTo, setSelectedJob } = useApp();

  // Search & Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBranch, setSelectedBranch] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedTier, setSelectedTier] = useState<string>('all');
  const [selectedLocation, setSelectedLocation] = useState<string>('all');
  const [selectedCompany, setSelectedCompany] = useState<string>('all');
  const [eligibleOnly, setEligibleOnly] = useState(false);
  const [bookmarkedOnly, setBookmarkedOnly] = useState(false);
  const [sortBy, setSortBy] = useState<'deadline' | 'latest' | 'ctc'>('deadline');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [visibleCount, setVisibleCount] = useState(6);

  // Derive unique companies & locations for filter dropdowns
  const companyOptions = useMemo(() => Array.from(new Set(jobs.map((j) => j.companyName))), [jobs]);
  const locationOptions = useMemo(() => ['Bengaluru', 'Hyderabad', 'Pune', 'Chennai', 'Pan-India', 'Remote'], []);

  // Filter and sort logic
  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      // Search
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = job.companyName.toLowerCase().includes(q);
        const matchesRole = job.roleTitle.toLowerCase().includes(q);
        const matchesLoc = job.location.toLowerCase().includes(q);
        const matchesSkill = job.skillsRequired?.some((s) => s.toLowerCase().includes(q));
        if (!matchesName && !matchesRole && !matchesLoc && !matchesSkill) return false;
      }

      // Branch filter
      if (selectedBranch !== 'all') {
        const isAllowed = job.eligibility.allowedBranches.includes('All Engineering Branches') ||
          job.eligibility.allowedBranches.some((b) => b.toLowerCase().includes(selectedBranch.toLowerCase()));
        if (!isAllowed) return false;
      }

      // Job Type
      if (selectedType !== 'all' && job.jobType !== selectedType) return false;

      // Tier
      if (selectedTier !== 'all' && job.tier !== selectedTier) return false;

      // Location
      if (selectedLocation !== 'all' && !job.location.toLowerCase().includes(selectedLocation.toLowerCase())) return false;

      // Company
      if (selectedCompany !== 'all' && job.companyName !== selectedCompany) return false;

      // Bookmarked
      if (bookmarkedOnly && !job.isBookmarked) return false;

      // Eligible Only
      if (eligibleOnly) {
        const { isEligible } = checkEligibility(job);
        if (!isEligible) return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'deadline') {
        return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
      }
      if (sortBy === 'latest') {
        return new Date(b.postedDate).getTime() - new Date(a.postedDate).getTime();
      }
      return b.openingsCount - a.openingsCount;
    });
  }, [
    jobs,
    searchQuery,
    selectedBranch,
    selectedType,
    selectedTier,
    selectedLocation,
    selectedCompany,
    bookmarkedOnly,
    eligibleOnly,
    sortBy,
    checkEligibility
  ]);

  const activeFilterChips = useMemo(() => {
    const chips: { label: string; onRemove: () => void }[] = [];
    if (searchQuery) chips.push({ label: `"${searchQuery}"`, onRemove: () => setSearchQuery('') });
    if (selectedBranch !== 'all') chips.push({ label: `Branch: ${selectedBranch}`, onRemove: () => setSelectedBranch('all') });
    if (selectedType !== 'all') chips.push({ label: `Type: ${selectedType}`, onRemove: () => setSelectedType('all') });
    if (selectedTier !== 'all') chips.push({ label: `Tier: ${selectedTier}`, onRemove: () => setSelectedTier('all') });
    if (selectedLocation !== 'all') chips.push({ label: `Loc: ${selectedLocation}`, onRemove: () => setSelectedLocation('all') });
    if (selectedCompany !== 'all') chips.push({ label: `Company: ${selectedCompany}`, onRemove: () => setSelectedCompany('all') });
    if (eligibleOnly) chips.push({ label: 'Eligible Only', onRemove: () => setEligibleOnly(false) });
    if (bookmarkedOnly) chips.push({ label: 'Saved Bookmarks', onRemove: () => setBookmarkedOnly(false) });
    return chips;
  }, [searchQuery, selectedBranch, selectedType, selectedTier, selectedLocation, selectedCompany, eligibleOnly, bookmarkedOnly]);

  const clearAllFilters = () => {
    setSearchQuery('');
    setSelectedBranch('all');
    setSelectedType('all');
    setSelectedTier('all');
    setSelectedLocation('all');
    setSelectedCompany('all');
    setEligibleOnly(false);
    setBookmarkedOnly(false);
  };

  const paginatedJobs = filteredJobs.slice(0, visibleCount);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-border">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-text tracking-tight">
            Job & Internship Discovery
          </h1>
          <p className="text-xs sm:text-sm text-text-muted mt-1">
            Explore verified corporate placement drives, examine criteria, and register your candidacy.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="bg-accent/10 text-accent border border-accent/20 text-xs font-bold px-3 py-1.5 rounded-full">
            {filteredJobs.length} Drives Available
          </span>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="card-themed p-5 space-y-4">
        {/* Top Search Line */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-text-muted absolute left-3.5 top-3.5" />
            <input
              type="text"
              placeholder="Search by job title, company name, required skill (e.g. Python, React), or location..."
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
              className="px-3 py-2.5 bg-surface-alt border border-border rounded-xl text-xs font-semibold text-text focus:bg-surface focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="all">All Employment Types</option>
              <option value="Full-Time">Full-Time</option>
              <option value="Internship + PPO">Internship + PPO</option>
              <option value="Internship">Internship Only</option>
            </select>

            <select
              value={selectedTier}
              onChange={(e) => setSelectedTier(e.target.value)}
              className="px-3 py-2.5 bg-surface-alt border border-border rounded-xl text-xs font-semibold text-text focus:bg-surface focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="all">All Salary Tiers</option>
              <option value="Super Dream">Super Dream (≥ 18 LPA)</option>
              <option value="Dream">Dream (10 – 18 LPA)</option>
              <option value="Standard">Standard (&lt; 10 LPA)</option>
            </select>
          </div>
        </div>

        {/* Secondary Filter Line: Branch, Company, Location */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div>
            <label className="block text-[11px] font-bold text-text-muted mb-1">Eligible Branch</label>
            <select
              value={selectedBranch}
              onChange={(e) => setSelectedBranch(e.target.value)}
              className="w-full px-3 py-2 bg-surface-alt border border-border rounded-xl text-text focus:bg-surface focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="all">All Engineering Branches</option>
              <option value="Computer Science">Computer Science & Engg</option>
              <option value="Information Technology">Information Technology</option>
              <option value="Electronics">Electronics & Communication</option>
              <option value="Electrical">Electrical & Electronics</option>
              <option value="Mechanical">Mechanical Engineering</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-text-muted mb-1">Recruiting Company</label>
            <select
              value={selectedCompany}
              onChange={(e) => setSelectedCompany(e.target.value)}
              className="w-full px-3 py-2 bg-surface-alt border border-border rounded-xl text-text focus:bg-surface focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="all">All Recruiting Partners</option>
              {companyOptions.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-text-muted mb-1">Work Location</label>
            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="w-full px-3 py-2 bg-surface-alt border border-border rounded-xl text-text focus:bg-surface focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="all">All Locations</option>
              {locationOptions.map((l) => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Bottom Toggles, Sort, & Active Chips */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-border text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setEligibleOnly(!eligibleOnly)}
              className={`px-3 py-1.5 rounded-xl font-bold transition-all flex items-center gap-1.5 ${
                eligibleOnly
                  ? 'bg-accent text-white shadow-sm'
                  : 'bg-surface-alt text-text-muted hover:bg-surface border border-border'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Eligible Only ({student.cgpa} CGPA)</span>
            </button>

            <button
              onClick={() => setBookmarkedOnly(!bookmarkedOnly)}
              className={`px-3 py-1.5 rounded-xl font-bold transition-all flex items-center gap-1.5 ${
                bookmarkedOnly
                  ? 'bg-primary text-primary-text shadow-sm'
                  : 'bg-surface-alt text-text-muted hover:bg-surface border border-border'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span>Saved Bookmarks</span>
            </button>

            {activeFilterChips.length > 0 && (
              <button
                onClick={clearAllFilters}
                className="text-[11px] text-danger font-bold hover:underline ml-2"
              >
                Clear all filters
              </button>
            )}
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1 text-text-muted">
              <span className="font-semibold">Sort:</span>
              <select
                value={sortBy}
                onChange={(e: any) => setSortBy(e.target.value)}
                className="bg-transparent font-bold text-text focus:outline-none cursor-pointer"
              >
                <option value="deadline" className="bg-surface text-text">Deadline (Soonest)</option>
                <option value="latest" className="bg-surface text-text">Recently Posted</option>
                <option value="ctc" className="bg-surface text-text">Highest Openings</option>
              </select>
            </div>

            <div className="flex items-center bg-surface-alt p-0.5 rounded-xl border border-border">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-surface text-primary shadow-subtle' : 'text-text-muted hover:text-text'}`}
                title="Grid View"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-1.5 rounded-lg transition-colors ${viewMode === 'list' ? 'bg-surface text-primary shadow-subtle' : 'text-text-muted hover:text-text'}`}
                title="List View"
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Active Filter Chips */}
        {activeFilterChips.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            <span className="text-[11px] text-text-muted font-semibold mr-1">Active:</span>
            {activeFilterChips.map((chip, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-1 bg-accent/10 text-accent text-[11px] font-bold px-2 py-0.5 rounded-lg border border-accent/20"
              >
                <span>{chip.label}</span>
                <button onClick={chip.onRemove} className="hover:text-danger font-bold">×</button>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Jobs Results Display */}
      {filteredJobs.length === 0 ? (
        <div className="card-themed p-12 text-center space-y-3">
          <Building2 className="w-12 h-12 text-text-muted/50 mx-auto" />
          <h3 className="text-base font-bold text-text">No matching opportunities found</h3>
          <p className="text-xs text-text-muted max-w-sm mx-auto">
            Try adjusting your search keywords, role filters, or clearing the "Eligible Only" toggle.
          </p>
          <button
            onClick={clearAllFilters}
            className="btn-primary text-xs"
          >
            Reset All Filters
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        /* Grid View */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {paginatedJobs.map((job) => {
            const { isEligible } = checkEligibility(job);

            return (
              <div
                key={job.id}
                className="card-themed p-6 hover:shadow-card transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Top Bar */}
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={job.companyLogo}
                        alt={job.companyName}
                        className="w-12 h-12 rounded-2xl object-cover border border-border bg-surface p-0.5 shrink-0"
                      />
                      <div>
                        <h3 className="font-bold text-base text-text leading-none">{job.companyName}</h3>
                        <span className="text-[11px] text-text-muted mt-1 flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-text-muted" />
                          {job.location}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => toggleBookmark(job.id)}
                      className={`p-2 rounded-xl border transition-colors ${
                        job.isBookmarked
                          ? 'bg-accent/15 border-accent text-accent'
                          : 'bg-surface border-border text-text-muted hover:text-text'
                      }`}
                      title="Bookmark"
                    >
                      <Bookmark className={`w-3.5 h-3.5 ${job.isBookmarked ? 'fill-accent text-accent' : ''}`} />
                    </button>
                  </div>

                  {/* Title & Tier */}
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
                      <span className="text-[10px] bg-surface-alt text-text-muted px-2 py-0.5 rounded-full font-medium border border-border">
                        {job.jobType}
                      </span>
                    </div>

                    <h4
                      onClick={() => navigateTo(`/student/jobs/${job.id}`)}
                      className="font-bold text-sm text-text line-clamp-1 hover:text-primary cursor-pointer transition-colors"
                    >
                      {job.roleTitle}
                    </h4>

                    <p className="text-xs text-text-muted line-clamp-2 leading-relaxed">
                      {job.description}
                    </p>
                  </div>

                  {/* Required Skills Chips */}
                  {job.skillsRequired && job.skillsRequired.length > 0 && (
                    <div className="flex flex-wrap gap-1 mb-3">
                      {job.skillsRequired.slice(0, 3).map((skill) => (
                        <span key={skill} className="text-[10px] bg-surface-alt text-text border border-border px-2 py-0.5 rounded-md font-medium">
                          {skill}
                        </span>
                      ))}
                      {job.skillsRequired.length > 3 && (
                        <span className="text-[10px] text-text-muted font-semibold">+{job.skillsRequired.length - 3}</span>
                      )}
                    </div>
                  )}

                  {/* Package & Eligibility */}
                  <div className="p-3.5 rounded-2xl bg-surface-alt border border-border space-y-1.5 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-text-muted font-medium">Package:</span>
                      <span className="font-extrabold text-success text-sm">{job.ctc}</span>
                    </div>

                    <div className="flex items-center justify-between text-[11px] pt-1 border-t border-border">
                      <span className="text-text-muted">Eligibility Criteria:</span>
                      {isEligible ? (
                        <span className="inline-flex items-center gap-1 text-success font-bold">
                          <CheckCircle2 className="w-3.5 h-3.5 text-success" />
                          Eligible (≥ {job.eligibility.minCgpa} CGPA)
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

                {/* Footer Actions */}
                <div className="pt-4 mt-3 border-t border-border flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1 text-[11px] text-danger font-medium">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Closes {job.deadline}</span>
                  </div>

                  <button
                    onClick={() => navigateTo(`/student/jobs/${job.id}`)}
                    className="btn-primary text-xs py-2 px-4"
                  >
                    View Details
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* List View */
        <div className="card-themed divide-y divide-border overflow-hidden">
          {paginatedJobs.map((job) => {
            const { isEligible } = checkEligibility(job);

            return (
              <div
                key={job.id}
                className="p-5 hover:bg-surface-alt/50 transition-colors flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={job.companyLogo}
                    alt={job.companyName}
                    className="w-12 h-12 rounded-2xl object-cover border border-border bg-surface p-0.5 shrink-0"
                  />
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-bold text-base text-text">{job.companyName}</h3>
                      <span className="text-[10px] font-bold bg-primary text-primary-text px-2 py-0.5 rounded-full">
                        {job.tier}
                      </span>
                      <span className="text-[10px] bg-surface-alt text-text-muted border border-border px-2 py-0.5 rounded-full">
                        {job.jobType}
                      </span>
                    </div>

                    <h4
                      onClick={() => navigateTo(`/student/jobs/${job.id}`)}
                      className="font-bold text-xs text-text hover:text-primary cursor-pointer mt-0.5 transition-colors"
                    >
                      {job.roleTitle}
                    </h4>

                    <div className="flex items-center gap-3 text-xs text-text-muted mt-1 font-medium">
                      <span className="text-success font-extrabold">{job.ctc}</span>
                      <span>•</span>
                      <span>{job.location}</span>
                      <span>•</span>
                      <span className="text-danger">Deadline: {job.deadline}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
                  {isEligible ? (
                    <span className="text-xs text-success font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4 text-success" />
                      Eligible
                    </span>
                  ) : (
                    <span className="text-xs text-danger font-bold flex items-center gap-1">
                      <XCircle className="w-4 h-4 text-danger" />
                      Ineligible
                    </span>
                  )}

                  <button
                    onClick={() => navigateTo(`/student/jobs/${job.id}`)}
                    className="btn-primary text-xs py-2 px-4"
                  >
                    Details & Apply
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Pagination / Load More */}
      {visibleCount < filteredJobs.length && (
        <div className="text-center pt-4">
          <button
            onClick={() => setVisibleCount((prev) => prev + 6)}
            className="btn-secondary text-xs py-2.5 px-6"
          >
            Load More Opportunities ({filteredJobs.length - visibleCount} remaining)
          </button>
        </div>
      )}
    </div>
  );
};
