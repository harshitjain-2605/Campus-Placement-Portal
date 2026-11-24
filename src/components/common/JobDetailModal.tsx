import React from 'react';
import { useApp } from '../../context/AppContext';
import { JobOpportunity } from '../../types';
import {
  X,
  Building2,
  MapPin,
  Calendar,
  Clock,
  CheckCircle2,
  XCircle,
  Briefcase,
  AlertCircle,
  Send,
  Bookmark,
  Share2,
  Sparkles
} from 'lucide-react';

interface JobDetailModalProps {
  job: JobOpportunity | null;
  onClose: () => void;
}

export const JobDetailModal: React.FC<JobDetailModalProps> = ({ job, onClose }) => {
  const { currentRole, student, applyToJob, toggleBookmark, applications, checkEligibility, navigateTo, setRole } = useApp();

  if (!job) return null;

  const { isEligible, reasons } = checkEligibility(job);
  const alreadyApplied = applications.some((app) => app.jobId === job.id);

  const handleApply = () => {
    if (currentRole === 'guest') {
      setRole('student');
    }
    applyToJob(job);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-surface rounded-2xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-elevated border border-border animate-in fade-in zoom-in-95 duration-200 text-text">
        {/* Header */}
        <div className="p-6 border-b border-border flex items-start justify-between gap-4 bg-surface-alt rounded-t-2xl">
          <div className="flex items-start gap-4">
            <img
              src={job.companyLogo}
              alt={job.companyName}
              className="w-14 h-14 rounded-2xl object-cover border border-border bg-surface p-1 shadow-xs shrink-0"
            />
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="font-bold text-lg text-text">{job.companyName}</span>
                <span
                  className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${
                    job.tier === 'Super Dream'
                      ? 'bg-primary/10 text-primary border-primary/30'
                      : job.tier === 'Dream'
                      ? 'bg-accent/10 text-accent border-accent/30'
                      : 'bg-surface text-text-muted border-border'
                  }`}
                >
                  {job.tier}
                </span>
                <span className="text-xs bg-surface text-text-muted px-2 py-0.5 rounded-full font-medium border border-border">
                  {job.jobType}
                </span>
              </div>
              <h2 className="text-xl font-bold text-text leading-tight">{job.roleTitle}</h2>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-text-muted mt-2 font-medium">
                <span className="flex items-center gap-1 text-success font-semibold bg-success/10 px-2 py-0.5 rounded border border-success/20">
                  {job.ctc}
                </span>
                {job.stipend && (
                  <span className="flex items-center gap-1 text-primary bg-primary/10 px-2 py-0.5 rounded border border-primary/20">
                    Stipend: {job.stipend}
                  </span>
                )}
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-text-muted" />
                  {job.location}
                </span>
                <span className="flex items-center gap-1 text-danger font-medium">
                  <Clock className="w-3.5 h-3.5" />
                  Deadline: {job.deadline}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => toggleBookmark(job.id)}
              className={`p-2 rounded-xl border transition-colors ${
                job.isBookmarked
                  ? 'bg-primary/10 border-primary text-primary'
                  : 'bg-surface border-border text-text-muted hover:text-text'
              }`}
              title="Bookmark Opportunity"
              aria-label="Bookmark Opportunity"
            >
              <Bookmark className={`w-4 h-4 ${job.isBookmarked ? 'fill-primary' : ''}`} />
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-text-muted hover:text-text hover:bg-surface-alt transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 text-sm">
          {/* Real-time Eligibility Card */}
          <div
            className={`p-4 rounded-xl border ${
              isEligible
                ? 'bg-success/10 border-success/30'
                : 'bg-danger/10 border-danger/30'
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                {isEligible ? (
                  <CheckCircle2 className="w-5 h-5 text-success shrink-0" />
                ) : (
                  <XCircle className="w-5 h-5 text-danger shrink-0" />
                )}
                <div>
                  <h4 className="font-bold text-sm text-text">
                    {isEligible
                      ? 'You are Eligible for this Drive'
                      : 'You do not meet one or more criteria'}
                  </h4>
                  <p className="text-xs text-text-muted">
                    Evaluated against {currentRole === 'student' ? student.name : 'Sample Student Profile'} ({student.cgpa} CGPA, {student.branch})
                  </p>
                </div>
              </div>
              <span
                className={`text-xs font-bold px-2.5 py-1 rounded-full border ${
                  isEligible ? 'bg-success text-white border-success' : 'bg-danger text-white border-danger'
                }`}
              >
                {isEligible ? 'ELIGIBLE' : 'NOT ELIGIBLE'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs pt-2 border-t border-border">
              {reasons.map((r, idx) => (
                <div key={idx} className="flex items-start gap-2 bg-surface p-2 rounded-lg border border-border">
                  {r.passed ? (
                    <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-4 h-4 text-danger shrink-0 mt-0.5" />
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-text">{r.label}</div>
                    <div className="text-[11px] text-text-muted">
                      Yours: <span className="font-semibold text-text">{r.studentVal}</span> | Required: {r.requiredVal}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* About the Role */}
          <div>
            <h3 className="font-bold text-text text-sm mb-2 flex items-center gap-1.5">
              <Briefcase className="w-4 h-4 text-primary" />
              Role Description
            </h3>
            <p className="text-text-muted leading-relaxed text-xs sm:text-sm">{job.description}</p>
          </div>

          {/* Key Responsibilities */}
          <div>
            <h3 className="font-bold text-text text-sm mb-2">Key Responsibilities</h3>
            <ul className="space-y-1.5 list-disc list-inside text-text-muted text-xs sm:text-sm">
              {job.responsibilities.map((resp, i) => (
                <li key={i} className="leading-relaxed">
                  {resp}
                </li>
              ))}
            </ul>
          </div>

          {/* Requirements */}
          <div>
            <h3 className="font-bold text-text text-sm mb-2">Requirements &amp; Technical Skills</h3>
            <ul className="space-y-1.5 list-disc list-inside text-text-muted text-xs sm:text-sm">
              {job.requirements.map((req, i) => (
                <li key={i} className="leading-relaxed">
                  {req}
                </li>
              ))}
            </ul>
          </div>

          {/* Selection Process / Rounds */}
          <div>
            <h3 className="font-bold text-text text-sm mb-2">Selection Stages</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {job.rounds.map((round, i) => (
                <div key={i} className="flex items-center gap-2 p-2.5 rounded-xl bg-surface-alt border border-border text-xs">
                  <span className="w-5 h-5 rounded-full bg-primary text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                    {i + 1}
                  </span>
                  <span className="font-medium text-text">{round}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Drive Schedule Info */}
          <div className="bg-surface-alt p-4 rounded-xl border border-border flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <div>
              <span className="text-text-muted font-medium">Drive Date: </span>
              <span className="font-bold text-text">{job.driveDate}</span>
              <span className="text-border mx-2">|</span>
              <span className="text-text-muted font-medium">Openings: </span>
              <span className="font-bold text-text">{job.openingsCount} Positions</span>
              <span className="text-border mx-2">|</span>
              <span className="text-text-muted font-medium">Applied: </span>
              <span className="font-bold text-text">{job.applicantsCount} Students</span>
            </div>
            <div className="flex items-center gap-1 text-[11px] text-primary bg-primary/10 px-2.5 py-1 rounded-full border border-primary/20">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Placement Portal</span>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 sm:p-6 border-t border-border bg-surface-alt flex flex-col sm:flex-row items-center justify-between gap-3 rounded-b-2xl">
          <p className="text-xs text-text-muted text-center sm:text-left">
            Applying confirms your consent to share academic records with {job.companyName} recruitment team.
          </p>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="btn-secondary flex-1 sm:flex-none text-xs py-2 px-4"
            >
              Close
            </button>

            {alreadyApplied ? (
              <button
                disabled
                className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl bg-success/10 text-success border border-success/30 text-xs font-bold flex items-center justify-center gap-1.5 cursor-not-allowed"
              >
                <CheckCircle2 className="w-4 h-4 text-success" />
                Already Registered
              </button>
            ) : (
              <button
                onClick={handleApply}
                disabled={!isEligible}
                className={`flex-1 sm:flex-none text-xs font-bold flex items-center justify-center gap-1.5 shadow-xs transition-all ${
                  isEligible
                    ? 'btn-primary py-2.5 px-6'
                    : 'bg-surface-alt text-text-muted border border-border py-2.5 px-6 rounded-xl cursor-not-allowed'
                }`}
              >
                <Send className="w-3.5 h-3.5" />
                {isEligible ? 'Register Candidacy' : 'Not Eligible to Apply'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetailModal;
