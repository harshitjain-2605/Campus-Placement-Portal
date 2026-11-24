import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  ArrowLeft,
  Building2,
  Calendar,
  Clock,
  CheckCircle2,
  ExternalLink,
  Video,
  FileText,
  User,
  ShieldCheck,
  ShieldAlert,
  Sparkles,
  MapPin,
  Lock
} from 'lucide-react';
import { StatusBadge } from '../../components/common/StatusBadge';

interface StudentApplicationDetailsProps {
  appId: string;
}

export const StudentApplicationDetails: React.FC<StudentApplicationDetailsProps> = ({ appId }) => {
  const { applications, student, navigateTo } = useApp();

  // Strict ownership check: Must match ID and must belong to this authenticated student
  const application = applications.find(
    (a) => a.id === appId && ((student.id && a.studentId === student.id) || (student.rollNumber && a.studentRoll === student.rollNumber))
  );

  if (!application) {
    return (
      <div className="max-w-2xl mx-auto py-12 px-4">
        <div className="card-themed p-8 text-center space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-warning/10 text-warning mx-auto flex items-center justify-center border border-warning/20">
            <Lock className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <span className="text-[11px] font-black uppercase tracking-wider text-warning bg-warning/10 px-3 py-1 rounded-full border border-warning/20">
              Confidentiality Guard
            </span>
            <h2 className="text-2xl font-black text-text">
              Application Not Accessible
            </h2>
            <p className="text-xs text-text-muted max-w-md mx-auto leading-relaxed">
              This application record either does not exist or belongs to another candidate.
              Under university placement data privacy regulations, candidates are strictly restricted to inspecting their own application dossiers.
            </p>
          </div>

          <div className="pt-2">
            <button
              onClick={() => navigateTo('/student/applications')}
              className="btn-primary text-xs py-2.5 px-6 inline-flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Return to My Applications</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Back button */}
      <div>
        <button
          onClick={() => navigateTo('/student/applications')}
          className="text-xs font-bold text-text-muted hover:text-text flex items-center gap-1.5 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Applications</span>
        </button>
      </div>

      {/* Main App Header */}
      <div className="card-themed p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-border">
          <div className="flex items-center gap-4">
            <img
              src={application.companyLogo}
              alt={application.companyName}
              className="w-16 h-16 rounded-2xl object-cover border border-border bg-surface p-1 shadow-xs"
            />
            <div>
              <div className="flex items-center gap-2.5 mb-1.5">
                <h1 className="text-xl sm:text-2xl font-extrabold text-text">{application.companyName}</h1>
                <StatusBadge status={application.status} />
              </div>
              <p className="text-xs sm:text-sm text-text-muted font-medium">{application.roleTitle}</p>
            </div>
          </div>

          <div className="text-right">
            <span className="text-xs text-text-muted block font-medium">Offered Compensation</span>
            <span className="text-xl font-extrabold text-success">{application.ctc}</span>
          </div>
        </div>

        {/* Scheduled Interview / Assessment Box if available */}
        {application.interviewDetails && (
          <div className="p-5 rounded-2xl bg-warning/10 border border-warning/20 text-xs text-text space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-bold text-sm text-warning">
                <Video className="w-4 h-4" />
                <span>{application.interviewDetails.roundName}</span>
              </div>
              <span className="bg-warning/20 text-warning text-[10px] font-bold px-2 py-0.5 rounded-full border border-warning/30">
                Confirmed Appointment
              </span>
            </div>

            <div className="space-y-1 text-xs text-text-muted">
              <div>Scheduled Time: <strong className="text-text">{application.interviewDetails.scheduledAt}</strong></div>
              <div>Interviewer: <strong className="text-text">{application.interviewDetails.interviewer}</strong></div>
              <div className="text-[11px] italic pt-1 text-text-muted">
                "{application.interviewDetails.instructions}"
              </div>
            </div>

            <div className="pt-2 flex items-center gap-3">
              <a
                href={application.interviewDetails.locationOrLink}
                target="_blank"
                rel="noreferrer"
                className="btn-primary text-xs py-2 px-4 inline-flex items-center gap-1.5"
              >
                <Video className="w-3.5 h-3.5" />
                <span>Join Virtual Interview Room</span>
              </a>
            </div>
          </div>
        )}

        {/* Application Metadata Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs bg-surface-alt p-4 rounded-2xl border border-border">
          <div>
            <span className="text-text-muted block text-[11px]">Application ID:</span>
            <strong className="text-text font-mono">{application.id}</strong>
          </div>
          <div>
            <span className="text-text-muted block text-[11px]">Submitted On:</span>
            <strong className="text-text">{application.appliedDate}</strong>
          </div>
          <div>
            <span className="text-text-muted block text-[11px]">Last Updated:</span>
            <strong className="text-text">{application.lastUpdated}</strong>
          </div>
          <div>
            <span className="text-text-muted block text-[11px]">Next Milestone:</span>
            <strong className="text-primary">{application.nextStepTitle || 'In Review'}</strong>
          </div>
        </div>
      </div>

      {/* Application Status Timeline */}
      <div className="card-themed p-6 sm:p-8 space-y-6">
        <div>
          <h3 className="font-bold text-base text-text">Selection Status Timeline</h3>
          <p className="text-xs text-text-muted">Real-time candidate log recorded by the placement cell</p>
        </div>

        <div className="relative pl-6 space-y-8 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-border">
          {application.timeline.map((step, idx) => (
            <div key={idx} className="relative flex items-start gap-4">
              <div
                className={`absolute -left-6 top-1 w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                  step.completed
                    ? 'bg-primary border-primary text-white'
                    : step.current
                    ? 'bg-surface border-primary text-primary animate-pulse'
                    : 'bg-surface border-border text-text-muted'
                }`}
              >
                {step.completed && <CheckCircle2 className="w-3.5 h-3.5" />}
              </div>

              <div className="space-y-1 text-xs">
                <div className="flex items-center gap-2">
                  <h4 className={`font-bold ${step.completed || step.current ? 'text-text' : 'text-text-muted'}`}>
                    {step.title}
                  </h4>
                  <span className="text-[10px] text-text-muted font-mono">{step.date}</span>
                </div>
                <p className="text-text-muted leading-relaxed text-[11px]">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StudentApplicationDetails;
