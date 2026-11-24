import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { JobTier, JobType } from '../../types';
import {
  ArrowLeft,
  Briefcase,
  Building2,
  Calendar,
  Clock,
  Sparkles,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

export const AdminCreateJob: React.FC = () => {
  const { companies, addJobDrive, navigateTo, addToast } = useApp();

  const [companyName, setCompanyName] = useState(companies[0]?.name || 'Google');
  const [roleTitle, setRoleTitle] = useState('');
  const [jobType, setJobType] = useState<JobType>('Full-Time');
  const [tier, setTier] = useState<JobTier>('Dream');
  const [ctc, setCtc] = useState('₹18 LPA');
  const [location, setLocation] = useState('Bengaluru / Hyderabad');
  const [deadline, setDeadline] = useState('2026-12-15');
  const [driveDate, setDriveDate] = useState('2026-12-22');
  const [openingsCount, setOpeningsCount] = useState('15');
  const [minCgpa, setMinCgpa] = useState('7.5');
  const [maxBacklogs, setMaxBacklogs] = useState('0');
  const [min10th, setMin10th] = useState('70');
  const [min12th, setMin12th] = useState('70');
  const [description, setDescription] = useState(
    'Responsible for architecting scalable cloud services, distributed pipelines, and collaborative software engineering workflows with engineering mentors.'
  );

  const [selectedBranches, setSelectedBranches] = useState<string[]>([
    'Computer Science and Engineering',
    'Information Technology',
    'Electronics and Communication'
  ]);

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName.trim() || !roleTitle.trim()) {
      addToast('Missing Required Fields', 'Please specify role title and company.', 'danger');
      return;
    }

    addJobDrive({
      companyName,
      roleTitle,
      jobType,
      tier,
      ctc,
      location,
      deadline,
      driveDate,
      openingsCount: parseInt(openingsCount) || 10,
      description,
      eligibility: {
        minCgpa: parseFloat(minCgpa) || 7.0,
        allowedBranches: selectedBranches,
        maxBacklogs: parseInt(maxBacklogs) || 0,
        batchYear: 2026,
        min10thPercentage: parseFloat(min10th) || 60,
        min12thPercentage: parseFloat(min12th) || 60
      }
    });

    addToast('Recruitment Drive Published', `${companyName} (${roleTitle}) is now active for eligible cohorts.`, 'success');
    navigateTo('/admin/jobs');
  };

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
        <div className="border-b border-brand-border pb-5">
          <div className="flex items-center gap-2">
            <span className="p-2 bg-brand-mint text-brand-dark rounded-xl">
              <Briefcase className="w-5 h-5 text-brand-emerald" />
            </span>
            <h1 className="text-2xl font-extrabold text-brand-dark">Publish New Recruitment Drive</h1>
          </div>
          <p className="text-xs text-brand-muted mt-1.5">
            Define corporate eligibility parameters, compensation tiering, evaluation timelines, and department quotas.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 text-xs">
          {/* Section 1: Basic Role Information */}
          <div className="space-y-4">
            <h2 className="text-sm font-bold text-brand-dark uppercase tracking-wider text-[11px] text-brand-muted">
              1. Corporate Entity &amp; Position Details
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-brand-dark mb-1">Company / Partner</label>
                <select
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-brand-ivory border border-brand-border rounded-xl focus:bg-white text-xs font-medium"
                >
                  {companies.map((c) => (
                    <option key={c.id} value={c.name}>
                      {c.name} ({c.category || c.industry})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-bold text-brand-dark mb-1">Role / Job Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Graduate Software Engineer"
                  value={roleTitle}
                  onChange={(e) => setRoleTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-brand-ivory border border-brand-border rounded-xl focus:bg-white text-xs font-medium"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block font-bold text-brand-dark mb-1">Engagement Type</label>
                <select
                  value={jobType}
                  onChange={(e: any) => setJobType(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-brand-ivory border border-brand-border rounded-xl focus:bg-white text-xs font-medium"
                >
                  <option value="Full-Time">Full-Time</option>
                  <option value="Internship">Internship</option>
                  <option value="Internship + Full-Time">Internship + Full-Time</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-brand-dark mb-1">Compensation Tier</label>
                <select
                  value={tier}
                  onChange={(e: any) => setTier(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-brand-ivory border border-brand-border rounded-xl focus:bg-white text-xs font-medium"
                >
                  <option value="Super Dream">Super Dream (≥ 18 LPA)</option>
                  <option value="Dream">Dream (10 - 18 LPA)</option>
                  <option value="Standard">Standard Tier (&lt; 10 LPA)</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-brand-dark mb-1">CTC Package Offered</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. ₹20 LPA"
                  value={ctc}
                  onChange={(e) => setCtc(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-brand-ivory border border-brand-border rounded-xl focus:bg-white text-xs font-medium"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-brand-dark mb-1">Work Location</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Bengaluru / Pune / Remote"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-brand-ivory border border-brand-border rounded-xl focus:bg-white text-xs font-medium"
                />
              </div>

              <div>
                <label className="block font-bold text-brand-dark mb-1">Target Total Openings</label>
                <input
                  type="number"
                  min="1"
                  required
                  value={openingsCount}
                  onChange={(e) => setOpeningsCount(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-brand-ivory border border-brand-border rounded-xl focus:bg-white text-xs font-medium"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Algorithmic Eligibility Criteria Builder */}
          <div className="space-y-4 pt-4 border-t border-brand-border">
            <h2 className="text-sm font-bold text-brand-dark uppercase tracking-wider text-[11px] text-brand-muted">
              2. Algorithmic Eligibility Parameters
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block font-bold text-brand-dark mb-1">Minimum CGPA Cutoff</label>
                <input
                  type="number"
                  step="0.1"
                  min="5.0"
                  max="10.0"
                  required
                  value={minCgpa}
                  onChange={(e) => setMinCgpa(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-brand-ivory border border-brand-border rounded-xl focus:bg-white text-xs font-medium"
                />
              </div>

              <div>
                <label className="block font-bold text-brand-dark mb-1">Maximum Allowed Backlogs</label>
                <select
                  value={maxBacklogs}
                  onChange={(e) => setMaxBacklogs(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-brand-ivory border border-brand-border rounded-xl focus:bg-white text-xs font-medium"
                >
                  <option value="0">0 (Strictly No Active Backlogs)</option>
                  <option value="1">At most 1 Active Backlog</option>
                  <option value="2">At most 2 Active Backlogs</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-brand-dark mb-1">Class 10th / 12th Cutoff (%)</label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="number"
                    placeholder="10th %"
                    value={min10th}
                    onChange={(e) => setMin10th(e.target.value)}
                    className="w-full px-2.5 py-2 bg-brand-ivory border border-brand-border rounded-xl text-xs font-medium"
                  />
                  <input
                    type="number"
                    placeholder="12th %"
                    value={min12th}
                    onChange={(e) => setMin12th(e.target.value)}
                    className="w-full px-2.5 py-2 bg-brand-ivory border border-brand-border rounded-xl text-xs font-medium"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block font-bold text-brand-dark mb-2">Eligible Engineering Disciplines</label>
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
                          : 'bg-brand-ivory text-brand-muted border-brand-border hover:border-slate-300'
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

          {/* Section 3: Timelines and Drive Schedule */}
          <div className="space-y-4 pt-4 border-t border-brand-border">
            <h2 className="text-sm font-bold text-brand-dark uppercase tracking-wider text-[11px] text-brand-muted">
              3. Deadlines &amp; Evaluation Milestones
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-brand-dark mb-1">Student Application Deadline</label>
                <input
                  type="date"
                  required
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-brand-ivory border border-brand-border rounded-xl focus:bg-white text-xs font-medium"
                />
              </div>

              <div>
                <label className="block font-bold text-brand-dark mb-1">Campus Assessment / Drive Date</label>
                <input
                  type="date"
                  required
                  value={driveDate}
                  onChange={(e) => setDriveDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-brand-ivory border border-brand-border rounded-xl focus:bg-white text-xs font-medium"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold text-brand-dark mb-1">Role Description &amp; Candidate Expectations</label>
              <textarea
                rows={4}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-brand-ivory border border-brand-border rounded-xl focus:bg-white text-xs font-medium"
              />
            </div>
          </div>

          {/* Form Actions */}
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
              <span>Authorize &amp; Publish Drive</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
