import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  ArrowLeft,
  Building2,
  Mail,
  Phone,
  Globe,
  MapPin,
  Briefcase,
  Users,
  Award,
  ExternalLink,
  Calendar,
  CheckCircle2,
  Plus
} from 'lucide-react';

interface AdminCompanyDetailsProps {
  companyId: string;
}

export const AdminCompanyDetails: React.FC<AdminCompanyDetailsProps> = ({ companyId }) => {
  const { companies, jobs, navigateTo, addToast } = useApp();

  const company = companies.find((c) => c.id === companyId) || companies[0];
  const companyJobs = jobs.filter((j) => j.companyId === company.id || j.companyName.toLowerCase() === company.name.toLowerCase());

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Back button */}
      <div>
        <button
          onClick={() => navigateTo('/admin/companies')}
          className="text-xs font-bold text-slate-500 hover:text-brand-dark flex items-center gap-1.5 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Corporate Partners</span>
        </button>
      </div>

      {/* Header Profile Card */}
      <div className="bg-white rounded-3xl border border-brand-border p-6 sm:p-8 shadow-subtle space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-6 border-b border-brand-border">
          <div className="flex items-center gap-5">
            <div className="w-20 h-20 rounded-2xl bg-brand-ivory border border-brand-border flex items-center justify-center p-3 shadow-inner">
              <img
                src={company.logo}
                alt={company.name}
                className="max-h-full max-w-full object-contain"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
            </div>
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-dark tracking-tight">
                  {company.name}
                </h1>
                <span className="bg-brand-mint text-brand-dark text-xs font-extrabold px-3 py-1 rounded-full border border-brand-emerald/30">
                  {company.tier} Tier
                </span>
                <span className="bg-brand-ivory text-brand-muted text-xs font-semibold px-2.5 py-1 rounded-full border border-brand-border">
                  {company.category || company.industry}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-xs text-brand-muted mt-2">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-brand-emerald" />
                  {company.location}
                </span>
                <span className="flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-brand-emerald" />
                  {company.website}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => navigateTo('/admin/jobs/create')}
              className="px-4 py-2 bg-brand-emerald hover:bg-emerald-400 text-brand-dark font-extrabold text-xs rounded-xl shadow-sm flex items-center gap-1.5 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Schedule Drive for {company.name}</span>
            </button>
          </div>
        </div>

        {/* Corporate Metrics Overview */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs bg-brand-ivory p-4 rounded-2xl border border-brand-border">
          <div>
            <span className="text-brand-muted block text-[11px] font-semibold uppercase tracking-wider">
              Total Offers Made
            </span>
            <strong className="text-brand-dark text-xl font-extrabold">{company.totalHired} Students</strong>
          </div>
          <div>
            <span className="text-brand-muted block text-[11px] font-semibold uppercase tracking-wider">
              Active Drives
            </span>
            <strong className="text-brand-emerald text-xl font-extrabold">{company.activeOpenings} Active</strong>
          </div>
          <div>
            <span className="text-brand-muted block text-[11px] font-semibold uppercase tracking-wider">
              Relationship Status
            </span>
            <strong className="text-brand-dark text-xl font-extrabold">Premier Partner</strong>
          </div>
          <div>
            <span className="text-brand-muted block text-[11px] font-semibold uppercase tracking-wider">
              Average Offered CTC
            </span>
            <strong className="text-brand-dark text-xl font-extrabold">₹18.5 LPA</strong>
          </div>
        </div>

        {/* Recruiter POC Dossier */}
        <div className="bg-brand-ivory/60 rounded-2xl p-5 border border-brand-border space-y-3">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-brand-muted">
            Campus Recruiting Team Point of Contact
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div className="p-3 bg-white rounded-xl border border-brand-border">
              <span className="text-[11px] text-brand-muted block">Lead Recruiter</span>
              <strong className="text-brand-dark font-bold text-sm">{company.pocName}</strong>
            </div>
            <div className="p-3 bg-white rounded-xl border border-brand-border">
              <span className="text-[11px] text-brand-muted block">Direct Contact Email</span>
              <div className="flex items-center gap-1.5 font-semibold text-brand-dark">
                <Mail className="w-3.5 h-3.5 text-brand-emerald" />
                <span>{company.pocEmail}</span>
              </div>
            </div>
            <div className="p-3 bg-white rounded-xl border border-brand-border">
              <span className="text-[11px] text-brand-muted block">Corporate Headquarters</span>
              <div className="flex items-center gap-1.5 font-semibold text-brand-dark">
                <Building2 className="w-3.5 h-3.5 text-brand-emerald" />
                <span>{company.location}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Active and Historical Recruitment Drives */}
      <div className="bg-white rounded-3xl border border-brand-border p-6 sm:p-8 shadow-subtle space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-brand-border">
          <div>
            <h2 className="text-lg font-extrabold text-brand-dark">Campus Placement Drives</h2>
            <p className="text-xs text-brand-muted mt-0.5">
              Current and upcoming hiring drives scheduled with {company.name}.
            </p>
          </div>
          <span className="text-xs font-bold text-brand-muted">
            {companyJobs.length} Drives Listed
          </span>
        </div>

        {companyJobs.length === 0 ? (
          <div className="text-center py-12 bg-brand-ivory rounded-2xl border border-dashed border-brand-border">
            <Briefcase className="w-10 h-10 text-brand-muted mx-auto mb-2 opacity-50" />
            <h4 className="font-bold text-sm text-brand-dark">No Active Drives Currently</h4>
            <p className="text-xs text-brand-muted max-w-sm mx-auto mt-1">
              Click &quot;Schedule Drive&quot; to publish a new job drive and set candidate eligibility.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {companyJobs.map((job) => (
              <div
                key={job.id}
                className="p-5 rounded-2xl bg-brand-ivory border border-brand-border hover:border-brand-emerald/40 transition-all space-y-4"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-extrabold text-brand-dark text-base">{job.roleTitle}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="px-2 py-0.5 bg-brand-mint text-brand-dark text-[11px] font-bold rounded-md">
                        {job.tier}
                      </span>
                      <span className="px-2 py-0.5 bg-white text-brand-muted text-[11px] font-semibold rounded-md border border-brand-border">
                        {job.jobType}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-base font-black text-brand-dark">{job.ctc}</span>
                    <span className="block text-[10px] text-brand-muted">CTC Package</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs text-brand-muted pt-2 border-t border-brand-border/60">
                  <div>
                    <span className="text-[10px] block">Min CGPA:</span>
                    <strong className="text-brand-dark">{job.eligibility.minCgpa} / 10.0</strong>
                  </div>
                  <div>
                    <span className="text-[10px] block">Drive Date:</span>
                    <strong className="text-brand-dark">{job.driveDate}</strong>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-brand-border/60">
                  <span className="text-xs text-brand-muted font-medium flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-brand-emerald" />
                    <strong>{job.applicantsCount}</strong> Applicants Registered
                  </span>
                  <button
                    onClick={() => navigateTo(`/admin/jobs/${job.id}/applicants`)}
                    className="px-3 py-1.5 bg-brand-dark hover:bg-brand-midnight text-white text-xs font-bold rounded-xl transition-all"
                  >
                    View Cohort
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
