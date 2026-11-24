import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Bookmark,
  Search,
  CheckCircle2,
  XCircle,
  MapPin,
  Clock,
  Trash2,
  ArrowRight,
  Building2,
  Send
} from 'lucide-react';

export const StudentSavedJobs: React.FC = () => {
  const { jobs, toggleBookmark, checkEligibility, applyToJob, navigateTo, applications } = useApp();
  const [search, setSearch] = useState('');

  const savedJobs = jobs.filter((j) => j.isBookmarked);

  const filteredSaved = savedJobs.filter((job) => {
    if (search.trim()) {
      const q = search.toLowerCase();
      return job.companyName.toLowerCase().includes(q) || job.roleTitle.toLowerCase().includes(q);
    }
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-border">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-text tracking-tight">
            Saved Opportunities
          </h1>
          <p className="text-xs sm:text-sm text-text-muted mt-1">
            Bookmarked campus drives for quick review and direct application registration.
          </p>
        </div>

        <span className="bg-accent/10 text-accent border border-accent/20 text-xs font-bold px-3 py-1.5 rounded-full">
          {savedJobs.length} Bookmarked
        </span>
      </div>

      {/* Search Input */}
      {savedJobs.length > 0 && (
        <div className="card-themed p-3 flex items-center gap-2">
          <Search className="w-4 h-4 text-text-muted ml-2" />
          <input
            type="text"
            placeholder="Search within your saved jobs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full text-xs bg-transparent text-text placeholder-text-muted focus:outline-none py-1"
          />
        </div>
      )}

      {/* Saved Jobs List */}
      {filteredSaved.length === 0 ? (
        <div className="card-themed p-12 text-center space-y-4">
          <Bookmark className="w-12 h-12 text-text-muted/50 mx-auto" />
          <h3 className="text-base font-bold text-text">No saved jobs found</h3>
          <p className="text-xs text-text-muted max-w-sm mx-auto">
            You haven't bookmarked any opportunities yet. Browse active recruitment drives and click the bookmark icon to save them here.
          </p>
          <button
            onClick={() => navigateTo('/student/jobs')}
            className="btn-primary text-xs"
          >
            Explore Active Drives
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredSaved.map((job) => {
            const { isEligible } = checkEligibility(job);
            const alreadyApplied = applications.some((app) => app.jobId === job.id);

            return (
              <div
                key={job.id}
                className="card-themed p-6 hover:shadow-card transition-all flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div className="flex items-center gap-3">
                      <img
                        src={job.companyLogo}
                        alt={job.companyName}
                        className="w-11 h-11 rounded-xl object-cover border border-border bg-surface p-0.5"
                      />
                      <div>
                        <h3 className="font-bold text-base text-text">{job.companyName}</h3>
                        <span className="text-[11px] text-text-muted block">{job.location}</span>
                      </div>
                    </div>

                    <button
                      onClick={() => toggleBookmark(job.id)}
                      className="p-1.5 text-danger hover:bg-danger/10 rounded-lg transition-colors"
                      title="Remove from saved"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <h4
                    onClick={() => navigateTo(`/student/jobs/${job.id}`)}
                    className="font-bold text-xs text-text hover:text-primary cursor-pointer transition-colors"
                  >
                    {job.roleTitle}
                  </h4>

                  <div className="flex items-center justify-between text-xs pt-3 mt-3 border-t border-border">
                    <span className="font-extrabold text-success text-sm">{job.ctc}</span>
                    <span className="text-danger font-semibold text-[11px]">Deadline: {job.deadline}</span>
                  </div>

                  <div className="mt-2 text-[11px]">
                    {isEligible ? (
                      <span className="text-success font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-success" />
                        You meet all eligibility criteria
                      </span>
                    ) : (
                      <span className="text-danger font-bold flex items-center gap-1">
                        <XCircle className="w-3.5 h-3.5 text-danger" />
                        Criteria not satisfied
                      </span>
                    )}
                  </div>
                </div>

                <div className="pt-3 border-t border-border flex items-center justify-between gap-2">
                  <button
                    onClick={() => navigateTo(`/student/jobs/${job.id}`)}
                    className="btn-secondary text-xs py-2 px-3.5"
                  >
                    View Details
                  </button>

                  {alreadyApplied ? (
                    <span className="text-xs text-accent font-bold bg-accent/15 px-3 py-1.5 rounded-xl border border-accent/20">
                      Already Applied
                    </span>
                  ) : (
                    <button
                      onClick={() => applyToJob(job)}
                      disabled={!isEligible}
                      className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                        isEligible
                          ? 'btn-primary'
                          : 'bg-surface-alt text-text-muted border border-border cursor-not-allowed opacity-60'
                      }`}
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Apply Now</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
