import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Building2,
  MapPin,
  Clock,
  Calendar,
  CheckCircle2,
  XCircle,
  Briefcase,
  AlertCircle,
  Bookmark,
  Send,
  ArrowLeft,
  Share2,
  Sparkles,
  Award,
  Layers,
  Check,
  X
} from 'lucide-react';

interface StudentJobDetailsProps {
  jobId: string;
}

export const StudentJobDetails: React.FC<StudentJobDetailsProps> = ({ jobId }) => {
  const {
    jobs,
    student,
    checkEligibility,
    applyToJob,
    applications,
    toggleBookmark,
    navigateTo,
    addToast
  } = useApp();

  const [showConfirmModal, setShowConfirmModal] = useState(false);

  const job = jobs.find((j) => j.id === jobId) || jobs[0];
  const { isEligible, reasons } = checkEligibility(job);
  const alreadyApplied = applications.some((app) => app.jobId === job.id);

  const handleApplyConfirm = () => {
    setShowConfirmModal(false);
    applyToJob(job);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Back button */}
      <div>
        <button
          onClick={() => navigateTo('/student/jobs')}
          className="text-xs font-bold text-text-muted hover:text-text flex items-center gap-1.5 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Job Drives</span>
        </button>
      </div>

      {/* Main Job Header Hero Card */}
      <div className="card-themed p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row items-start justify-between gap-6 pb-6 border-b border-border">
          <div className="flex items-start gap-5">
            <img
              src={job.companyLogo}
              alt={job.companyName}
              className="w-16 h-16 rounded-2xl object-cover border border-border bg-surface p-1 shadow-xs shrink-0"
            />
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-extrabold text-lg text-text">{job.companyName}</span>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                    job.tier === 'Super Dream'
                      ? 'bg-primary/10 text-primary border-primary/30'
                      : job.tier === 'Dream'
                      ? 'bg-accent/10 text-accent border-accent/30'
                      : 'bg-surface-alt text-text-muted border-border'
                  }`}
                >
                  {job.tier} Tier
                </span>
                <span className="text-[10px] bg-surface-alt text-text px-2 py-0.5 rounded-full font-semibold border border-border">
                  {job.jobType}
                </span>
              </div>

              <h1 className="text-xl sm:text-2xl font-extrabold text-text leading-tight">{job.roleTitle}</h1>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-text-muted font-medium pt-1">
                <span className="flex items-center gap-1 font-extrabold text-success text-sm">
                  {job.ctc}
                </span>
                {job.stipend && (
                  <span className="bg-surface-alt text-text px-2 py-0.5 rounded font-semibold text-[11px] border border-border">
                    Stipend: {job.stipend}
                  </span>
                )}
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-text-muted" />
                  {job.location}
                </span>
                <span className="flex items-center gap-1 text-danger font-semibold">
                  <Clock className="w-3.5 h-3.5" />
                  Deadline: {job.deadline}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto justify-end">
            <button
              onClick={() => toggleBookmark(job.id)}
              className={`p-2.5 rounded-xl border transition-all ${
                job.isBookmarked
                  ? 'bg-primary/10 border-primary text-primary'
                  : 'bg-surface border-border text-text-muted hover:text-text'
              }`}
              title="Bookmark Drive"
              aria-label="Bookmark Drive"
            >
              <Bookmark className={`w-4 h-4 ${job.isBookmarked ? 'fill-primary text-primary' : ''}`} />
            </button>

            {alreadyApplied ? (
              <button
                disabled
                className="px-5 py-2.5 bg-success/10 text-success border border-success/30 text-xs font-bold rounded-xl flex items-center gap-1.5 cursor-not-allowed"
              >
                <CheckCircle2 className="w-4 h-4 text-success" />
                <span>Already Registered</span>
              </button>
            ) : (
              <button
                onClick={() => {
                  if (isEligible) setShowConfirmModal(true);
                  else {
                    addToast('Ineligible for this Drive', 'Your profile does not satisfy one or more hard requirements.', 'warning');
                  }
                }}
                disabled={!isEligible}
                className={`text-xs font-black flex items-center gap-2 shadow-xs transition-all ${
                  isEligible
                    ? 'btn-primary py-2.5 px-6 cursor-pointer'
                    : 'bg-surface-alt text-text-muted border border-border py-2.5 px-6 rounded-xl cursor-not-allowed'
                }`}
              >
                <Send className="w-3.5 h-3.5" />
                <span>{isEligible ? 'Apply for Drive' : 'Ineligible to Apply'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Detailed Real-Time Eligibility Card */}
        <div
          className={`p-5 rounded-2xl border ${
            isEligible
              ? 'bg-success/10 border-success/30'
              : 'bg-danger/10 border-danger/30'
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2.5">
              {isEligible ? (
                <CheckCircle2 className="w-5 h-5 text-success shrink-0" />
              ) : (
                <XCircle className="w-5 h-5 text-danger shrink-0" />
              )}
              <div>
                <h3 className="font-extrabold text-sm text-text">
                  {isEligible
                    ? 'You Meet All Criteria For This Placement Drive'
                    : 'Disqualification Warning: Criteria Not Met'}
                </h3>
                <p className="text-xs text-text-muted">
                  Evaluated against your verified record: {student.cgpa} CGPA, {student.branch}, {student.activeBacklogs} backlogs, Class of {student.batchYear}.
                </p>
              </div>
            </div>

            <span
              className={`text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider border ${
                isEligible ? 'bg-success text-white border-success' : 'bg-danger text-white border-danger'
              }`}
            >
              {isEligible ? 'ELIGIBLE' : 'NOT ELIGIBLE'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs pt-3 border-t border-border">
            {reasons.map((r, idx) => (
              <div key={idx} className="flex items-start gap-2 bg-surface p-2.5 rounded-xl border border-border">
                {r.passed ? (
                  <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-4 h-4 text-danger shrink-0 mt-0.5" />
                )}
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-text">{r.label}</div>
                  <div className="text-[11px] text-text-muted">
                    Your profile: <strong className="text-text">{r.studentVal}</strong> | Required: {r.requiredVal}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Two Column Layout: Detailed JD & Selection Stages */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Cols: Description, Responsibilities, Requirements */}
        <div className="lg:col-span-2 space-y-6">
          {/* About Role */}
          <div className="card-themed p-6 sm:p-8 space-y-3">
            <h3 className="font-bold text-base text-text flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-primary" />
              Role Description
            </h3>
            <p className="text-xs sm:text-sm text-text-muted leading-relaxed">{job.description}</p>
          </div>

          {/* Key Responsibilities */}
          <div className="card-themed p-6 sm:p-8 space-y-3">
            <h3 className="font-bold text-base text-text">Key Responsibilities</h3>
            <ul className="space-y-2 text-xs sm:text-sm text-text-muted list-disc list-inside">
              {job.responsibilities.map((resp, i) => (
                <li key={i} className="leading-relaxed">{resp}</li>
              ))}
            </ul>
          </div>

          {/* Required Qualifications & Skills */}
          <div className="card-themed p-6 sm:p-8 space-y-4">
            <h3 className="font-bold text-base text-text">Required Qualifications &amp; Skills</h3>
            <ul className="space-y-2 text-xs sm:text-sm text-text-muted list-disc list-inside">
              {job.requirements.map((req, i) => (
                <li key={i} className="leading-relaxed">{req}</li>
              ))}
            </ul>

            {job.skillsRequired && job.skillsRequired.length > 0 && (
              <div className="pt-3 border-t border-border space-y-2">
                <span className="text-xs font-bold text-text block">Targeted Competencies:</span>
                <div className="flex flex-wrap gap-1.5">
                  {job.skillsRequired.map((s) => (
                    <span key={s} className="bg-surface-alt text-text border border-border text-xs px-2.5 py-1 rounded-lg font-semibold">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right 1 Col: Selection Stages & Drive Metadata */}
        <div className="space-y-6">
          {/* Selection Stages */}
          <div className="card-themed p-6 space-y-4">
            <h3 className="font-bold text-xs text-text-muted uppercase tracking-wider">
              Selection Process Stages
            </h3>

            <div className="space-y-2.5">
              {job.rounds.map((round, i) => (
                <div key={i} className="p-3 rounded-2xl bg-surface-alt border border-border flex items-center gap-3 text-xs">
                  <span className="w-6 h-6 rounded-xl bg-primary text-white text-xs font-black flex items-center justify-center shrink-0">
                    {i + 1}
                  </span>
                  <span className="font-bold text-text">{round}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Drive Operational Specs */}
          <div className="card-themed p-6 space-y-3 text-xs">
            <h3 className="font-bold text-xs text-text-muted uppercase tracking-wider">
              Drive Operational Details
            </h3>

            <div className="space-y-2 divide-y divide-border">
              <div className="flex justify-between py-1.5">
                <span className="text-text-muted">Drive Assessment Date:</span>
                <strong className="text-text">{job.driveDate}</strong>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="text-text-muted">Registration Deadline:</span>
                <strong className="text-danger">{job.deadline}</strong>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="text-text-muted">Available Openings:</span>
                <strong className="text-text">{job.openingsCount} Positions</strong>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="text-text-muted">Students Registered:</span>
                <strong className="text-primary">{job.applicantsCount} Candidates</strong>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="card-themed max-w-lg w-full p-6 sm:p-8 shadow-elevated space-y-5 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-border">
              <div className="flex items-center gap-2">
                <Send className="w-5 h-5 text-primary" />
                <h3 className="font-bold text-base text-text">Confirm Drive Registration</h3>
              </div>
              <button onClick={() => setShowConfirmModal(false)} className="p-1 text-text-muted hover:text-text" aria-label="Close modal">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-text-muted">
              <p>
                You are about to register your candidacy for <strong className="text-text">{job.companyName}</strong> ({job.roleTitle}) offering <strong className="text-success">{job.ctc}</strong>.
              </p>

              <div className="p-3.5 rounded-2xl bg-surface-alt border border-border space-y-1">
                <span className="font-bold text-text block">Associated Dossier Details:</span>
                <div>Name: <strong className="text-text">{student.name}</strong> ({student.rollNumber})</div>
                <div>CGPA: <strong className="text-text">{student.cgpa}</strong> • Branch: {student.branch}</div>
                <div>Primary Resume: <strong className="text-text">{student.resumeFileName}</strong></div>
              </div>

              <p className="text-[11px] text-text-muted">
                By confirming, you consent to sharing your verified academic records with {job.companyName} recruitment coordinators.
              </p>
            </div>

            <div className="pt-3 border-t border-border flex items-center justify-end gap-2">
              <button
                onClick={() => setShowConfirmModal(false)}
                className="btn-secondary text-xs py-2 px-4"
              >
                Cancel
              </button>
              <button
                onClick={handleApplyConfirm}
                className="btn-primary text-xs py-2 px-5"
              >
                Confirm &amp; Submit Application
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentJobDetails;
