import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { ApplicationStatus, ApplicationRecord } from '../../types';
import {
  Clock,
  CheckCircle2,
  Calendar,
  ExternalLink,
  Building2,
  AlertCircle,
  FileText,
  Search,
  ArrowRight,
  Eye,
  Filter
} from 'lucide-react';
import { StatusBadge } from '../../components/common/StatusBadge';

export const StudentApplications: React.FC = () => {
  const { applications, navigateTo } = useApp();
  const [activeTab, setActiveTab] = useState<string>('all');
  const [search, setSearch] = useState('');

  // Summary counts
  const totalCount = applications.length;
  const underReviewCount = applications.filter((a) => a.status === 'Under Review' || a.status === 'Applied').length;
  const shortlistedCount = applications.filter((a) => a.status === 'Shortlisted').length;
  const interviewCount = applications.filter((a) => a.status === 'Interview').length;
  const selectedCount = applications.filter((a) => a.status === 'Selected').length;

  const tabs: { label: string; value: string; count: number }[] = [
    { label: 'All Candidacies', value: 'all', count: totalCount },
    { label: 'Applied', value: 'Applied', count: applications.filter((a) => a.status === 'Applied').length },
    { label: 'Assessment', value: 'Assessment', count: applications.filter((a) => a.status === 'Assessment').length },
    { label: 'Interview', value: 'Interview', count: interviewCount },
    { label: 'Shortlisted', value: 'Shortlisted', count: shortlistedCount },
    { label: 'Selected / Offered', value: 'Selected', count: selectedCount },
    { label: 'Rejected', value: 'Rejected', count: applications.filter((a) => a.status === 'Rejected').length }
  ];

  const filteredApps = useMemo(() => {
    return applications.filter((app) => {
      if (activeTab !== 'all' && app.status !== activeTab) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return app.companyName.toLowerCase().includes(q) || app.roleTitle.toLowerCase().includes(q);
      }
      return true;
    });
  }, [applications, activeTab, search]);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-border">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-text tracking-tight">
            Application Pipeline
          </h1>
          <p className="text-xs sm:text-sm text-text-muted mt-1">
            Track round-by-round selection progress, interview timings, and status updates for all registered drives.
          </p>
        </div>

        <button
          onClick={() => navigateTo('/student/jobs')}
          className="btn-primary text-xs py-2.5 px-4"
        >
          <span>Find More Jobs</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* 5 Summary KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        <div className="card-themed p-4">
          <span className="text-[11px] font-bold text-text-muted uppercase tracking-wider block">Total Applied</span>
          <div className="text-2xl font-extrabold text-text mt-1">{totalCount}</div>
        </div>

        <div className="card-themed p-4">
          <span className="text-[11px] font-bold text-text-muted uppercase tracking-wider block">Under Review</span>
          <div className="text-2xl font-extrabold text-text mt-1">{underReviewCount}</div>
        </div>

        <div className="card-themed p-4">
          <span className="text-[11px] font-bold text-info uppercase tracking-wider block">Shortlisted</span>
          <div className="text-2xl font-extrabold text-info mt-1">{shortlistedCount}</div>
        </div>

        <div className="card-themed p-4">
          <span className="text-[11px] font-bold text-warning uppercase tracking-wider block">Interview</span>
          <div className="text-2xl font-extrabold text-warning mt-1">{interviewCount}</div>
        </div>

        <div className="card-themed p-4">
          <span className="text-[11px] font-bold text-success uppercase tracking-wider block">Selected</span>
          <div className="text-2xl font-extrabold text-success mt-1">{selectedCount}</div>
        </div>
      </div>

      {/* Tabs and Search Bar */}
      <div className="card-themed p-3 space-y-3">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="flex items-center gap-1 overflow-x-auto pb-1 sm:pb-0">
            {tabs.map((tab) => (
              <button
                key={tab.value}
                onClick={() => setActiveTab(tab.value)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 ${
                  activeTab === tab.value
                    ? 'bg-primary text-white shadow-xs'
                    : 'text-text-muted hover:text-text hover:bg-surface-alt'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    activeTab === tab.value ? 'bg-white/20 text-white' : 'bg-surface-alt text-text-muted'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            ))}
          </div>

          <div className="relative shrink-0">
            <Search className="w-3.5 h-3.5 text-text-muted absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search applications..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input-themed pl-8 pr-3 py-1.5 text-xs text-text w-full sm:w-56"
            />
          </div>
        </div>
      </div>

      {/* Applications Table / Cards */}
      {filteredApps.length === 0 ? (
        <div className="card-themed p-12 text-center space-y-3">
          <FileText className="w-12 h-12 text-text-muted mx-auto opacity-50" />
          <h3 className="text-base font-bold text-text">No applications in this stage</h3>
          <p className="text-xs text-text-muted max-w-sm mx-auto">
            You don't have any application records matching the selected status.
          </p>
          <button
            onClick={() => setActiveTab('all')}
            className="btn-primary text-xs py-2 px-4"
          >
            Show All Candidacies
          </button>
        </div>
      ) : (
        <div className="card-themed overflow-hidden">
          <div className="overflow-x-auto">
            <table className="table-themed text-left text-xs">
              <thead>
                <tr>
                  <th className="px-5 py-4">Company &amp; Position</th>
                  <th className="px-4 py-4">Applied Date</th>
                  <th className="px-4 py-4">Package</th>
                  <th className="px-4 py-4">Current Status</th>
                  <th className="px-4 py-4">Next Action / Milestone</th>
                  <th className="px-4 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border font-medium text-text">
                {filteredApps.map((app) => (
                  <tr key={app.id} className="hover:bg-surface-alt/70 transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={app.companyLogo}
                          alt={app.companyName}
                          className="w-10 h-10 rounded-xl object-cover border border-border bg-surface p-0.5 shrink-0"
                        />
                        <div>
                          <span className="font-bold text-sm text-text block">{app.companyName}</span>
                          <span className="text-xs text-text-muted">{app.roleTitle}</span>
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-4 font-mono text-[11px] text-text-muted">
                      {app.appliedDate}
                    </td>

                    <td className="px-4 py-4 font-extrabold text-success text-xs">
                      {app.ctc}
                    </td>

                    <td className="px-4 py-4">
                      <StatusBadge status={app.status} size="sm" />
                    </td>

                    <td className="px-4 py-4">
                      <div className="text-xs font-semibold text-text">
                        {app.nextStepTitle || 'Review Pending'}
                      </div>
                      {app.nextStepDate && (
                        <div className="text-[10px] text-primary font-medium">
                          {app.nextStepDate}
                        </div>
                      )}
                    </td>

                    <td className="px-4 py-4 text-right">
                      <button
                        onClick={() => navigateTo(`/student/applications/${app.id}`)}
                        className="btn-secondary text-xs py-1.5 px-3"
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentApplications;
