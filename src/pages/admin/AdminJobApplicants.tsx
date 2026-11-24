import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ApplicationStatus } from '../../types';
import {
  ArrowLeft,
  Users,
  Search,
  Filter,
  Download,
  CheckCircle2,
  XCircle,
  Clock,
  Briefcase,
  ChevronRight,
  Sparkles,
  Award
} from 'lucide-react';

interface AdminJobApplicantsProps {
  jobId: string;
}

export const AdminJobApplicants: React.FC<AdminJobApplicantsProps> = ({ jobId }) => {
  const { jobs, applications, updateApplicationStatus, navigateTo, addToast } = useApp();

  const job = jobs.find((j) => j.id === jobId) || jobs[0];

  const [search, setSearch] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');

  // Filter applications that belong to this drive
  // If in mock data some applications don't match, we match either by jobId or show cohort
  const jobApplications = applications.filter((a) => a.jobId === job?.id || a.companyName.toLowerCase() === job?.companyName.toLowerCase());

  const filteredApplicants = jobApplications.filter((app) => {
    if (selectedStatus !== 'all' && app.status !== selectedStatus) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      const sName = (app.studentName || '').toLowerCase();
      const sRoll = (app.studentRoll || '').toLowerCase();
      if (!sName.includes(q) && !sRoll.includes(q)) {
        return false;
      }
    }
    return true;
  });

  const handleStatusChange = (appId: string, studentName: string, newStatus: ApplicationStatus) => {
    updateApplicationStatus(appId, newStatus, `Advanced stage to ${newStatus} by Placement Directorate.`);
    addToast('Candidate Stage Updated', `${studentName} moved to ${newStatus}.`, 'success');
  };

  const handleExportCohort = () => {
    addToast('Cohort Exported', `Generated candidate CSV for ${job?.companyName} (${filteredApplicants.length} applicants).`, 'info');
  };

  if (!job) {
    return (
      <div className="max-w-6xl mx-auto py-12 text-center text-xs text-brand-muted">
        Job drive not found.
      </div>
    );
  }

  const statusBadges: Record<string, string> = {
    'Applied': 'bg-slate-100 text-slate-700 border-slate-200',
    'Under Review': 'bg-amber-50 text-amber-800 border-amber-200',
    'Shortlisted': 'bg-blue-50 text-blue-700 border-blue-200',
    'Technical Assessment': 'bg-indigo-50 text-indigo-700 border-indigo-200',
    'Technical Interview': 'bg-purple-50 text-purple-700 border-purple-200',
    'HR Round': 'bg-emerald-50 text-emerald-800 border-emerald-200',
    'Selected': 'bg-brand-mint text-brand-dark font-extrabold border-brand-emerald',
    'Rejected': 'bg-red-50 text-red-700 border-red-200'
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Back button */}
      <div>
        <button
          onClick={() => navigateTo('/admin/jobs')}
          className="text-xs font-bold text-slate-500 hover:text-brand-dark flex items-center gap-1.5 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Job Drives</span>
        </button>
      </div>

      {/* Header Profile */}
      <div className="bg-white rounded-3xl border border-brand-border p-6 sm:p-8 shadow-subtle space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-6 border-b border-brand-border">
          <div className="flex items-center gap-4">
            <img
              src={job.companyLogo}
              alt={job.companyName}
              className="w-14 h-14 rounded-2xl object-contain bg-brand-ivory p-2 border border-brand-border"
            />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-extrabold text-brand-dark">
                  {job.companyName} — {job.roleTitle}
                </h1>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-brand-mint text-brand-dark border border-brand-emerald/30">
                  {job.tier}
                </span>
              </div>
              <p className="text-xs text-brand-muted mt-1">
                Drive Date: {job.driveDate} • Package: {job.ctc} • Target Openings: {job.openingsCount}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleExportCohort}
              className="px-4 py-2 bg-brand-ivory hover:bg-slate-100 text-brand-dark border border-brand-border rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all"
            >
              <Download className="w-4 h-4" />
              <span>Export Cohort CSV</span>
            </button>
          </div>
        </div>

        {/* Cohort Stats Ribbon */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs bg-brand-ivory p-4 rounded-2xl border border-brand-border">
          <div>
            <span className="text-brand-muted block text-[11px] font-semibold uppercase">Total Applications</span>
            <strong className="text-brand-dark text-lg font-black">{jobApplications.length} Candidates</strong>
          </div>
          <div>
            <span className="text-brand-muted block text-[11px] font-semibold uppercase">Shortlisted</span>
            <strong className="text-blue-700 text-lg font-black">
              {jobApplications.filter((a) => a.status === 'Shortlisted' || a.status.includes('Interview') || a.status.includes('Assessment')).length} Candidates
            </strong>
          </div>
          <div>
            <span className="text-brand-muted block text-[11px] font-semibold uppercase">Final Offers</span>
            <strong className="text-brand-success text-lg font-black">
              {jobApplications.filter((a) => a.status === 'Selected').length} Selected
            </strong>
          </div>
          <div>
            <span className="text-brand-muted block text-[11px] font-semibold uppercase">Min CGPA Filter</span>
            <strong className="text-brand-dark text-lg font-black">{job.eligibility.minCgpa} / 10.0</strong>
          </div>
        </div>
      </div>

      {/* Filter and Table Card */}
      <div className="bg-white rounded-3xl border border-brand-border shadow-subtle p-6 space-y-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="relative flex-1">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="Search candidate name, roll number, or department..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs bg-brand-ivory border border-brand-border rounded-xl focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 text-xs bg-brand-ivory border border-brand-border rounded-xl font-medium focus:bg-white"
            >
              <option value="all">All Stages ({jobApplications.length})</option>
              <option value="Applied">Applied</option>
              <option value="Shortlisted">Shortlisted</option>
              <option value="Technical Assessment">Technical Assessment</option>
              <option value="Technical Interview">Technical Interview</option>
              <option value="HR Round">HR Round</option>
              <option value="Selected">Selected (Offer)</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        </div>

        {/* Candidate Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-brand-border text-brand-muted uppercase text-[10px] tracking-wider bg-brand-ivory/60">
                <th className="py-3 px-4 rounded-l-xl">Student Details</th>
                <th className="py-3 px-4">Academic CGPA</th>
                <th className="py-3 px-4">Applied Date</th>
                <th className="py-3 px-4">Stage Status</th>
                <th className="py-3 px-4 rounded-r-xl text-right">Directorate Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-border">
              {filteredApplicants.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-brand-muted">
                    <Users className="w-8 h-8 text-brand-muted mx-auto mb-2 opacity-40" />
                    <p className="font-semibold">No candidate records match the active criteria.</p>
                  </td>
                </tr>
              ) : (
                filteredApplicants.map((app) => (
                  <tr key={app.id} className="hover:bg-brand-ivory/40 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-brand-dark text-brand-emerald font-black text-xs flex items-center justify-center">
                          {(app.studentName || 'Candidate').split(' ').map((n) => n[0]).join('')}
                        </div>
                        <div>
                          <span className="font-bold text-brand-dark block text-xs">{app.studentName || 'Candidate'}</span>
                          <span className="text-[11px] text-brand-muted">
                            {app.studentRoll || 'N/A'} • {app.studentBranch || 'Engineering'}
                          </span>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-4 font-bold text-brand-dark">
                      <span className="bg-brand-mint text-brand-dark px-2 py-0.5 rounded text-[11px] font-black">
                        {app.studentCgpa || 8.0} / 10.0
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-brand-muted text-[11px]">
                      {app.appliedDate}
                    </td>

                    <td className="py-3.5 px-4">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${statusBadges[app.status] || 'bg-slate-100 text-slate-700'}`}>
                        {app.status}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <select
                          value={app.status}
                          onChange={(e) => handleStatusChange(app.id, app.studentName || 'Candidate', e.target.value as ApplicationStatus)}
                          className="px-2 py-1 text-[11px] bg-white border border-brand-border rounded-lg font-bold text-brand-dark focus:outline-none"
                        >
                          <option value="Applied">Applied</option>
                          <option value="Shortlisted">Shortlist</option>
                          <option value="Technical Assessment">Assessment</option>
                          <option value="Technical Interview">Interview</option>
                          <option value="HR Round">HR Round</option>
                          <option value="Selected">Select / Offer</option>
                          <option value="Rejected">Reject</option>
                        </select>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
