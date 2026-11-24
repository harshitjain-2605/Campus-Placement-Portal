import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { JobTier, JobType } from '../../types';
import {
  ArrowLeft,
  Briefcase,
  CheckCircle2,
  Calendar,
  AlertCircle
} from 'lucide-react';

interface AdminEditJobProps {
  jobId: string;
}

export const AdminEditJob: React.FC<AdminEditJobProps> = ({ jobId }) => {
  const { jobs, editJobDrive, navigateTo, addToast } = useApp();

  const job = jobs.find((j) => j.id === jobId) || jobs[0];

  const [roleTitle, setRoleTitle] = useState(job ? job.roleTitle : '');
  const [jobType, setJobType] = useState<JobType>(job ? job.jobType : 'Full-Time');
  const [tier, setTier] = useState<JobTier>(job ? job.tier : 'Dream');
  const [ctc, setCtc] = useState(job ? job.ctc : '₹18 LPA');
  const [location, setLocation] = useState(job ? job.location : 'Bengaluru');
  const [deadline, setDeadline] = useState(job ? job.deadline : '2026-12-15');
  const [driveDate, setDriveDate] = useState(job ? job.driveDate : '2026-12-22');
  const [openingsCount, setOpeningsCount] = useState(job ? String(job.openingsCount) : '15');
  const [minCgpa, setMinCgpa] = useState(job ? String(job.eligibility.minCgpa) : '7.5');
  const [maxBacklogs, setMaxBacklogs] = useState(job ? String(job.eligibility.maxBacklogs) : '0');
  const [status, setStatus] = useState<any>(job ? job.status : 'Active');
  const [description, setDescription] = useState(job ? job.description : '');

  const [selectedBranches, setSelectedBranches] = useState<string[]>(
    job ? job.eligibility.allowedBranches : ['Computer Science and Engineering', 'Information Technology']
  );

  const allBranches = [
    'Computer Science and Engineering',
    'Information Technology',
    'Electronics and Communication',
    'Electrical and Electronics',
    'Mechanical Engineering',
    'Civil Engineering'
  ];

  const handleToggleBranch = (branch: string) => {
    if (selectedBranches.includes(branch)) {
      if (selectedBranches.length > 1) {
        setSelectedBranches(selectedBranches.filter((b) => b !== branch));
      }
    } else {
      setSelectedBranches([...selectedBranches, branch]);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!job) return;

    editJobDrive(job.id, {
      roleTitle,
      jobType,
      tier,
      ctc,
      location,
      deadline,
      driveDate,
      openingsCount: parseInt(openingsCount) || 10,
      description,
      status,
      eligibility: {
        ...job.eligibility,
        minCgpa: parseFloat(minCgpa) || 7.0,
        maxBacklogs: parseInt(maxBacklogs) || 0,
        allowedBranches: selectedBranches
      }
    });

    addToast('Drive Updated', `Successfully saved changes for ${job.companyName} (${roleTitle}).`, 'success');
    navigateTo('/admin/jobs');
  };

  if (!job) {
    return (
      <div className="max-w-4xl mx-auto py-12 text-center text-xs text-brand-muted">
        Job drive not found.
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <button
          onClick={() => navigateTo('/admin/jobs')}
          className="text-xs font-bold text-slate-500 hover:text-brand-dark flex items-center gap-1.5 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Job Drives</span>
        </button>
      </div>

      <div className="bg-white rounded-3xl border border-brand-border p-6 sm:p-8 shadow-subtle space-y-6">
        <div className="flex items-center justify-between border-b border-brand-border pb-5">
          <div className="flex items-center gap-3">
            <img src={job.companyLogo} alt={job.companyName} className="w-12 h-12 rounded-xl object-contain bg-brand-ivory p-1 border border-brand-border" />
            <div>
              <h1 className="text-2xl font-extrabold text-brand-dark">Edit Drive: {job.companyName}</h1>
              <p className="text-xs text-brand-muted mt-0.5">
                Update drive specifications, CGPA requirements, or drive lifecycle status.
              </p>
            </div>
          </div>
          <span className="px-3 py-1 bg-brand-mint text-brand-dark text-xs font-bold rounded-full">
            Drive ID: {job.id}
          </span>
        </div>

        <form onSubmit={handleSave} className="space-y-6 text-xs">
          {/* Section 1: Role and Engagement */}
          <div className="space-y-4">
            <h2 className="text-sm font-bold text-brand-dark uppercase tracking-wider text-[11px] text-brand-muted">
              1. Position Details &amp; Lifecycle
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-brand-dark mb-1">Role Title</label>
                <input
                  type="text"
                  required
                  value={roleTitle}
                  onChange={(e) => setRoleTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-brand-ivory border border-brand-border rounded-xl focus:bg-white text-xs font-medium"
                />
              </div>

              <div>
                <label className="block font-bold text-brand-dark mb-1">Drive Status</label>
                <select
                  value={status}
                  onChange={(e: any) => setStatus(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-brand-ivory border border-brand-border rounded-xl focus:bg-white text-xs font-medium"
                >
                  <option value="Active">Active (Accepting Registrations)</option>
                  <option value="Upcoming">Upcoming (Announced)</option>
                  <option value="Closed">Closed (Registration Ended)</option>
                  <option value="Completed">Completed (Final Results Published)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block font-bold text-brand-dark mb-1">Engagement Type</label>
                <select
                  value={jobType}
                  onChange={(e: any) => setJobType(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-brand-ivory border border-brand-border rounded-xl text-xs font-medium"
                >
                  <option value="Full-Time">Full-Time</option>
                  <option value="Internship">Internship</option>
                  <option value="Internship + Full-Time">Internship + Full-Time</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-brand-dark mb-1">Tier</label>
                <select
                  value={tier}
                  onChange={(e: any) => setTier(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-brand-ivory border border-brand-border rounded-xl text-xs font-medium"
                >
                  <option value="Super Dream">Super Dream (≥ 18 LPA)</option>
                  <option value="Dream">Dream (10 - 18 LPA)</option>
                  <option value="Standard">Standard (&lt; 10 LPA)</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-brand-dark mb-1">Offered CTC</label>
                <input
                  type="text"
                  required
                  value={ctc}
                  onChange={(e) => setCtc(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-brand-ivory border border-brand-border rounded-xl text-xs font-medium"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-brand-dark mb-1">Location</label>
                <input
                  type="text"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-brand-ivory border border-brand-border rounded-xl text-xs font-medium"
                />
              </div>

              <div>
                <label className="block font-bold text-brand-dark mb-1">Total Openings Quota</label>
                <input
                  type="number"
                  min="1"
                  required
                  value={openingsCount}
                  onChange={(e) => setOpeningsCount(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-brand-ivory border border-brand-border rounded-xl text-xs font-medium"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Eligibility Rules */}
          <div className="space-y-4 pt-4 border-t border-brand-border">
            <h2 className="text-sm font-bold text-brand-dark uppercase tracking-wider text-[11px] text-brand-muted">
              2. Eligibility Rules
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-brand-dark mb-1">Minimum CGPA</label>
                <input
                  type="number"
                  step="0.1"
                  required
                  value={minCgpa}
                  onChange={(e) => setMinCgpa(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-brand-ivory border border-brand-border rounded-xl text-xs font-medium"
                />
              </div>

              <div>
                <label className="block font-bold text-brand-dark mb-1">Max Backlogs Permitted</label>
                <select
                  value={maxBacklogs}
                  onChange={(e) => setMaxBacklogs(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-brand-ivory border border-brand-border rounded-xl text-xs font-medium"
                >
                  <option value="0">0 (Strictly No Backlogs)</option>
                  <option value="1">1 Backlog</option>
                  <option value="2">2 Backlogs</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block font-bold text-brand-dark mb-2">Allowed Engineering Streams</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {allBranches.map((branch) => {
                  const isChecked = selectedBranches.includes(branch);
                  return (
                    <button
                      key={branch}
                      type="button"
                      onClick={() => handleToggleBranch(branch)}
                      className={`flex items-center justify-between p-3 rounded-xl border text-xs font-semibold text-left transition-all ${
                        isChecked
                          ? 'bg-brand-mint text-brand-dark border-brand-emerald'
                          : 'bg-brand-ivory text-brand-muted border-brand-border'
                      }`}
                    >
                      <span>{branch}</span>
                      <CheckCircle2
                        className={`w-4 h-4 ${isChecked ? 'text-brand-dark' : 'text-slate-300'}`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Section 3: Dates */}
          <div className="space-y-4 pt-4 border-t border-brand-border">
            <h2 className="text-sm font-bold text-brand-dark uppercase tracking-wider text-[11px] text-brand-muted">
              3. Critical Deadlines
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-brand-dark mb-1">Application Deadline</label>
                <input
                  type="date"
                  required
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-brand-ivory border border-brand-border rounded-xl text-xs font-medium"
                />
              </div>

              <div>
                <label className="block font-bold text-brand-dark mb-1">Drive Date</label>
                <input
                  type="date"
                  required
                  value={driveDate}
                  onChange={(e) => setDriveDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-brand-ivory border border-brand-border rounded-xl text-xs font-medium"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold text-brand-dark mb-1">Job Description &amp; Scope</label>
              <textarea
                rows={4}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-brand-ivory border border-brand-border rounded-xl text-xs font-medium"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-brand-border flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => navigateTo('/admin/jobs')}
              className="px-5 py-2.5 rounded-xl border border-brand-border bg-white text-xs font-bold text-brand-dark hover:bg-slate-50 transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-brand-emerald hover:bg-emerald-400 text-brand-dark font-black text-xs shadow-md transition-all flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Save &amp; Update Drive</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
