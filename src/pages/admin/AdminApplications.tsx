import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ApplicationStatus, JobTier } from '../../types';
import {
  FileCheck,
  Search,
  Filter,
  Download,
  CheckCircle2,
  XCircle,
  Eye,
  Building2,
  Calendar,
  Briefcase,
  Users,
  Clock,
  Sparkles,
  ArrowRight,
  X
} from 'lucide-react';

export const AdminApplications: React.FC = () => {
  const { applications, updateApplicationStatus, addToast, navigateTo } = useApp();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [tierFilter, setTierFilter] = useState<string>('all');
  const [selectedApp, setSelectedApp] = useState<any | null>(null);

  const filteredApps = applications.filter((app) => {
    if (statusFilter !== 'all' && app.status !== statusFilter) return false;
    if (tierFilter !== 'all' && (app.tier || 'Dream') !== tierFilter) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      const sName = (app.studentName || '').toLowerCase();
      const sRoll = (app.studentRoll || '').toLowerCase();
      const sBranch = (app.studentBranch || '').toLowerCase();
      const cName = app.companyName.toLowerCase();
      const rTitle = app.roleTitle.toLowerCase();
      const match =
        sName.includes(q) ||
        sRoll.includes(q) ||
        cName.includes(q) ||
        rTitle.includes(q) ||
        sBranch.includes(q);
      if (!match) return false;
    }
    return true;
  });

  const totalApplications = applications.length;
  const inPipeline = applications.filter(
    (a) => a.status !== 'Selected' && a.status !== 'Rejected'
  ).length;
  const offersMade = applications.filter((a) => a.status === 'Selected').length;
  const conversionRate = totalApplications > 0 ? Math.round((offersMade / totalApplications) * 100) : 0;

  const handleStatusChange = (appId: string, studentName: string, newStatus: ApplicationStatus) => {
    updateApplicationStatus(appId, newStatus, `Stage updated to ${newStatus} from Placement Directorate Master Console.`);
    addToast('Candidate Stage Updated', `${studentName} transitioned to ${newStatus}.`, 'success');
  };

  const handleExportApplications = () => {
    addToast('Applications Exported', `Generated full campus application log (${filteredApps.length} records).`, 'info');
  };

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
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-brand-border">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-dark tracking-tight">
            Master Applications Oversight
          </h1>
          <p className="text-xs sm:text-sm text-brand-muted mt-1">
            Centralized pipeline tracking, stage transitions, and recruitment milestones across all departments.
          </p>
        </div>

        <button
          onClick={handleExportApplications}
          className="px-4 py-2 bg-brand-dark hover:bg-brand-midnight text-white rounded-xl text-xs font-bold shadow-sm flex items-center gap-1.5 transition-all"
        >
          <Download className="w-4 h-4" />
          <span>Export Master Applications (CSV)</span>
        </button>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 bg-white rounded-2xl border border-brand-border shadow-subtle">
          <span className="text-[11px] font-bold text-brand-muted uppercase tracking-wider block">
            Total Submissions
          </span>
          <div className="text-2xl font-black text-brand-dark mt-1">{totalApplications}</div>
          <span className="text-[11px] text-brand-muted mt-0.5 block">Across all active drives</span>
        </div>

        <div className="p-5 bg-white rounded-2xl border border-brand-border shadow-subtle">
          <span className="text-[11px] font-bold text-brand-muted uppercase tracking-wider block">
            Active in Assessment
          </span>
          <div className="text-2xl font-black text-blue-700 mt-1">{inPipeline}</div>
          <span className="text-[11px] text-brand-muted mt-0.5 block">Tests &amp; interviews underway</span>
        </div>

        <div className="p-5 bg-white rounded-2xl border border-brand-border shadow-subtle">
          <span className="text-[11px] font-bold text-brand-muted uppercase tracking-wider block">
            Offers Extended
          </span>
          <div className="text-2xl font-black text-brand-success mt-1">{offersMade}</div>
          <span className="text-[11px] text-brand-muted mt-0.5 block">Candidates placed</span>
        </div>

        <div className="p-5 bg-white rounded-2xl border border-brand-border shadow-subtle">
          <span className="text-[11px] font-bold text-brand-muted uppercase tracking-wider block">
            Conversion Success
          </span>
          <div className="text-2xl font-black text-brand-dark mt-1">{conversionRate}%</div>
          <span className="text-[11px] text-brand-muted mt-0.5 block">Application to offer ratio</span>
        </div>
      </div>

      {/* Filter and Table Container */}
      <div className="bg-white rounded-3xl border border-brand-border shadow-subtle p-6 space-y-4">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
          <div className="relative flex-1">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="Search by student, roll number, company, or job title..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs bg-brand-ivory border border-brand-border rounded-xl focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 text-xs bg-brand-ivory border border-brand-border rounded-xl font-medium focus:bg-white"
            >
              <option value="all">All Statuses ({applications.length})</option>
              <option value="Applied">Applied</option>
              <option value="Shortlisted">Shortlisted</option>
              <option value="Technical Assessment">Technical Assessment</option>
              <option value="Technical Interview">Technical Interview</option>
              <option value="HR Round">HR Round</option>
              <option value="Selected">Selected (Offer)</option>
              <option value="Rejected">Rejected</option>
            </select>

            <select
              value={tierFilter}
              onChange={(e) => setTierFilter(e.target.value)}
              className="px-3 py-2 text-xs bg-brand-ivory border border-brand-border rounded-xl font-medium focus:bg-white"
            >
              <option value="all">All Tiers</option>
              <option value="Super Dream">Super Dream (&ge; 18 LPA)</option>
              <option value="Dream">Dream (10 - 18 LPA)</option>
              <option value="Standard">Standard (&lt; 10 LPA)</option>
            </select>
          </div>
        </div>

        {/* Master Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-brand-border text-brand-muted uppercase text-[10px] tracking-wider bg-brand-ivory/60">
                <th className="py-3 px-4 rounded-l-xl">Student Dossier</th>
                <th className="py-3 px-4">Opportunity &amp; Company</th>
                <th className="py-3 px-4">Package &amp; Tier</th>
                <th className="py-3 px-4">Applied On</th>
                <th className="py-3 px-4">Stage Status</th>
                <th className="py-3 px-4 rounded-r-xl text-right">Quick Transition</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-border">
              {filteredApps.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-brand-muted">
                    <FileCheck className="w-8 h-8 text-brand-muted mx-auto mb-2 opacity-40" />
                    <p className="font-semibold">No applications found matching the current filters.</p>
                  </td>
                </tr>
              ) : (
                filteredApps.map((app) => (
                  <tr key={app.id} className="hover:bg-brand-ivory/40 transition-colors">
                    {/* Student */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-brand-dark text-brand-emerald font-black text-xs flex items-center justify-center">
                          {(app.studentName || 'Candidate').split(' ').map((n) => n[0]).join('')}
                        </div>
                        <div>
                          <span className="font-bold text-brand-dark block text-xs">{app.studentName || 'Candidate'}</span>
                          <span className="text-[11px] text-brand-muted">
                            {app.studentRoll || 'N/A'} • {app.studentBranch || 'Engineering'} ({app.studentCgpa || '8.0'} CGPA)
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Company & Role */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={app.companyLogo}
                          alt={app.companyName}
                          className="w-7 h-7 rounded-lg object-contain bg-brand-ivory p-0.5 border border-brand-border"
                        />
                        <div>
                          <span className="font-bold text-brand-dark block text-xs">{app.roleTitle}</span>
                          <span className="text-[11px] text-brand-muted">{app.companyName}</span>
                        </div>
                      </div>
                    </td>

                    {/* Tier */}
                    <td className="py-3.5 px-4">
                      <span className="font-bold text-brand-dark block text-xs">{app.ctc}</span>
                      <span className="text-[10px] font-semibold text-brand-emerald">{app.tier || 'Dream'}</span>
                    </td>

                    {/* Date */}
                    <td className="py-3.5 px-4 text-brand-muted text-[11px]">
                      {app.appliedDate}
                    </td>

                    {/* Status Badge */}
                    <td className="py-3.5 px-4">
                      <button
                        onClick={() => setSelectedApp(app)}
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold border flex items-center gap-1.5 hover:shadow-xs transition-all ${statusBadges[app.status] || 'bg-slate-100 text-slate-700'}`}
                      >
                        <span>{app.status}</span>
                        <Eye className="w-3 h-3 opacity-60" />
                      </button>
                    </td>

                    {/* Actions */}
                    <td className="py-3.5 px-4 text-right">
                      <select
                        value={app.status}
                        onChange={(e) => handleStatusChange(app.id, app.studentName || 'Candidate', e.target.value as ApplicationStatus)}
                        className="px-2 py-1 text-[11px] bg-white border border-brand-border rounded-lg font-bold text-brand-dark focus:outline-none"
                      >
                        <option value="Applied">Applied</option>
                        <option value="Under Review">Under Review</option>
                        <option value="Shortlisted">Shortlisted</option>
                        <option value="Technical Assessment">Assessment</option>
                        <option value="Technical Interview">Interview</option>
                        <option value="HR Round">HR Round</option>
                        <option value="Selected">Select / Offer</option>
                        <option value="Rejected">Reject</option>
                      </select>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Candidacy Timeline Modal */}
      {selectedApp && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-brand-border space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-brand-border">
              <div className="flex items-center gap-3">
                <img
                  src={selectedApp.companyLogo}
                  alt={selectedApp.companyName}
                  className="w-10 h-10 rounded-xl object-contain bg-brand-ivory p-1 border border-brand-border"
                />
                <div>
                  <h3 className="font-extrabold text-brand-dark text-base">
                    {selectedApp.studentName} — {selectedApp.companyName}
                  </h3>
                  <p className="text-xs text-brand-muted">
                    {selectedApp.roleTitle} ({selectedApp.tier} Tier)
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSelectedApp(null)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Assessment Timeline */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-brand-dark uppercase tracking-wider text-[11px] text-brand-muted">
                Recruitment Timeline &amp; Directorate Notes
              </h4>
              <div className="space-y-2">
                {selectedApp.timeline && selectedApp.timeline.length > 0 ? (
                  selectedApp.timeline.map((event: any, idx: number) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-brand-ivory border border-brand-border text-xs flex items-start gap-3"
                    >
                      <CheckCircle2 className="w-4 h-4 text-brand-emerald shrink-0 mt-0.5" />
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <strong className="text-brand-dark font-bold">{event.status}</strong>
                          <span className="text-[10px] text-brand-muted">{event.date}</span>
                        </div>
                        <p className="text-brand-muted text-[11px]">{event.description}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-3 bg-brand-ivory rounded-xl text-xs text-brand-muted">
                    Initial application registered on {selectedApp.appliedDate}.
                  </div>
                )}
              </div>
            </div>

            <div className="flex justify-end pt-3 border-t border-brand-border">
              <button
                onClick={() => setSelectedApp(null)}
                className="px-5 py-2 bg-brand-dark text-white rounded-xl text-xs font-bold hover:bg-brand-midnight"
              >
                Close Dossier
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
