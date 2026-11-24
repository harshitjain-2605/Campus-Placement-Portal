import React from 'react';
import { useApp } from '../../context/AppContext';
import { mockStudentRoster } from '../../mockData';
import {
  ArrowLeft,
  User,
  GraduationCap,
  Award,
  FileText,
  Briefcase,
  CheckCircle2,
  Download,
  Mail,
  Phone,
  Building2,
  Calendar
} from 'lucide-react';

interface AdminStudentDetailsProps {
  studentId: string;
}

export const AdminStudentDetails: React.FC<AdminStudentDetailsProps> = ({ studentId }) => {
  const { navigateTo, applications, addToast } = useApp();

  const student = mockStudentRoster.find((s) => s.id === studentId) || mockStudentRoster[0];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <button
          onClick={() => navigateTo('/admin/students')}
          className="text-xs font-bold text-slate-500 hover:text-brand-dark flex items-center gap-1.5 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Students Roster</span>
        </button>
      </div>

      {/* Header Profile Card */}
      <div className="bg-white rounded-3xl border border-brand-border p-6 sm:p-8 shadow-subtle space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-6 border-b border-brand-border">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-brand-dark text-brand-emerald flex items-center justify-center font-black text-xl shadow-md border border-brand-midnight">
              {student.name.split(' ').map((n) => n[0]).join('')}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-extrabold text-brand-dark">{student.name}</h1>
                <span className="bg-brand-mint text-brand-dark text-xs font-bold px-2.5 py-0.5 rounded-full border border-brand-emerald/30">
                  {student.status}
                </span>
              </div>
              <p className="text-xs text-brand-muted mt-1">
                Roll No: {student.roll} • {student.branch} Department • Class of {student.year}
              </p>
            </div>
          </div>

          <button
            onClick={() => addToast('Dossier Exported', `Generated certified academic transcript for ${student.name}.`, 'info')}
            className="px-4 py-2 bg-brand-emerald hover:bg-emerald-400 text-brand-dark font-black text-xs rounded-xl shadow-sm flex items-center gap-1.5"
          >
            <Download className="w-4 h-4" />
            <span>Export Official Transcript</span>
          </button>
        </div>

        {/* Academic Highlights */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs bg-brand-ivory p-4 rounded-2xl border border-brand-border">
          <div>
            <span className="text-brand-muted block text-[11px]">Cumulative CGPA:</span>
            <strong className="text-brand-dark text-base">{student.cgpa} / 10.0</strong>
          </div>
          <div>
            <span className="text-brand-muted block text-[11px]">Active Backlogs:</span>
            <strong className={student.backlogs === 0 ? 'text-brand-success text-base' : 'text-amber-700 text-base'}>
              {student.backlogs} Backlogs
            </strong>
          </div>
          <div>
            <span className="text-brand-muted block text-[11px]">Profile Readiness:</span>
            <strong className="text-brand-emerald text-base">{student.profileCompletion}%</strong>
          </div>
          <div>
            <span className="text-brand-muted block text-[11px]">Dream Eligible:</span>
            <strong className="text-brand-dark text-base">{student.dreamEligible ? 'Yes (Tier 1)' : 'Standard'}</strong>
          </div>
        </div>
      </div>

      {/* Applied Drives History for this student */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-brand-border shadow-subtle space-y-4">
        <h3 className="font-bold text-base text-brand-dark">Candidacy & Assessment History</h3>
        <div className="space-y-3">
          {applications.map((app) => (
            <div key={app.id} className="p-4 rounded-2xl bg-brand-ivory border border-brand-border flex items-center justify-between text-xs">
              <div className="flex items-center gap-3">
                <img src={app.companyLogo} alt={app.companyName} className="w-9 h-9 rounded-xl object-cover bg-white p-0.5" />
                <div>
                  <h4 className="font-bold text-brand-dark">{app.companyName}</h4>
                  <span className="text-[11px] text-brand-muted">{app.roleTitle} • {app.ctc}</span>
                </div>
              </div>

              <div className="text-right">
                <span className="inline-block bg-brand-mint text-brand-dark px-2.5 py-0.5 rounded-full font-bold text-[10px] border border-brand-emerald/30">
                  {app.status}
                </span>
                <span className="block text-[10px] text-slate-400 mt-0.5 font-mono">Applied: {app.appliedDate}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
