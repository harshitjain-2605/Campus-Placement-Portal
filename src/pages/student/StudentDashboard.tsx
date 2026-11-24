import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  GraduationCap,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Briefcase,
  TrendingUp,
  Clock,
  ArrowRight,
  Calendar,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  Bookmark,
  Bell,
  Upload,
  UserCheck,
  Search,
  FileText
} from 'lucide-react';
import { StatusBadge } from '../../components/common/StatusBadge';

export const StudentDashboard: React.FC = () => {
  const {
    student,
    jobs,
    applications,
    setSelectedJob,
    navigateTo,
    notifications,
    profileCompletionPercentage
  } = useApp();

  const activeApps = applications.filter((a) => a.status !== 'Rejected');
  const shortlistedCount = applications.filter((a) => a.status === 'Shortlisted' || a.status === 'Interview' || a.status === 'Selected').length;
  const interviewCount = applications.filter((a) => a.status === 'Interview').length;
  const eligibleJobsCount = jobs.length;

  return (
    <div className="space-y-8">
      {/* Top Welcome Banner */}
      <div className="card-themed p-6 sm:p-8 bg-surface-alt border border-border relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="bg-primary/10 text-primary text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-primary/20 uppercase tracking-wide">
                Campus Placement Cycle 2026
              </span>
              <span className="text-xs text-text-muted">
                {student.department}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-text">
              Good morning, {student.name.split(' ')[0]} 👋
            </h1>
            <p className="text-xs sm:text-sm text-text-muted max-w-xl leading-relaxed">
              Your candidate profile is active. You qualify for <strong className="text-primary font-bold">{eligibleJobsCount} campus drives</strong>. Keep your resume up to date to maximize recruiter shortlisting.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => navigateTo('/student/jobs')}
              className="btn-primary text-xs py-2.5 px-5"
            >
              <Search className="w-3.5 h-3.5" />
              <span>Find Jobs</span>
            </button>
            <button
              onClick={() => navigateTo('/student/profile')}
              className="btn-secondary text-xs py-2.5 px-4"
            >
              Update Profile
            </button>
          </div>
        </div>
      </div>

      {/* Profile Completion Bar & Missing Status */}
      <div className="card-themed p-5 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex-1 w-full space-y-2">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-primary" />
              <span className="font-bold text-text">Profile Completion Level</span>
            </div>
            <span className="font-extrabold text-primary text-sm">{profileCompletionPercentage}%</span>
          </div>

          <div className="w-full bg-surface-alt h-2.5 rounded-full overflow-hidden border border-border">
            <div
              className="bg-primary h-full rounded-full transition-all duration-500"
              style={{ width: `${profileCompletionPercentage}%` }}
            />
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-text-muted">
            <span className="flex items-center gap-1 text-text">
              <CheckCircle2 className="w-3 h-3 text-success" /> Academic Record Verified
            </span>
            <span className="flex items-center gap-1 text-text">
              <CheckCircle2 className="w-3 h-3 text-success" /> Primary Resume Uploaded
            </span>
            <span className="flex items-center gap-1 text-text">
              <CheckCircle2 className="w-3 h-3 text-success" /> 11 Skills Tagged
            </span>
          </div>
        </div>

        <button
          onClick={() => navigateTo('/student/profile')}
          className="btn-secondary shrink-0 text-xs py-2 px-4"
        >
          Complete Missing Fields
        </button>
      </div>

      {/* KPI Cards: Active Applications, Shortlisted, Interviews, Eligible Jobs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        <div className="card-themed p-5">
          <div className="flex items-center justify-between text-xs text-text-muted font-medium mb-1">
            <span>Active Applications</span>
            <span className="bg-primary/10 text-primary text-[10px] font-bold px-1.5 py-0.5 rounded">In Pipeline</span>
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-text">{activeApps.length}</div>
          <div className="text-[11px] text-text-muted mt-1">Submitted to Placement Cell</div>
        </div>

        <div className="card-themed p-5">
          <div className="flex items-center justify-between text-xs text-text-muted font-medium mb-1">
            <span>Shortlisted</span>
            <span className="bg-info/10 text-info text-[10px] font-bold px-1.5 py-0.5 rounded">Screened</span>
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-info">{shortlistedCount}</div>
          <div className="text-[11px] text-text-muted mt-1">Passed Preliminary Rounds</div>
        </div>

        <div className="card-themed p-5">
          <div className="flex items-center justify-between text-xs text-text-muted font-medium mb-1">
            <span>Interviews Scheduled</span>
            <span className="bg-warning/10 text-warning text-[10px] font-bold px-1.5 py-0.5 rounded">Upcoming</span>
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-warning">{interviewCount}</div>
          <div className="text-[11px] text-text-muted mt-1">Technical Rounds Scheduled</div>
        </div>

        <div className="card-themed p-5">
          <div className="flex items-center justify-between text-xs text-text-muted font-medium mb-1">
            <span>Eligible Jobs</span>
            <span className="bg-primary/10 text-primary text-[10px] font-bold px-1.5 py-0.5 rounded">{student.cgpa} CGPA</span>
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-primary">{eligibleJobsCount}</div>
          <div className="text-[11px] text-text-muted mt-1">Super Dream &amp; Dream Tiers</div>
        </div>
      </div>

      {/* Main Grid: Application Activity & Recommended Opportunities */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Cols: Urgent Deadlines, Upcoming Interviews, Recommended Drives */}
        <div className="lg:col-span-2 space-y-8">
          {/* Upcoming Interview & Assessment Activity */}
          <div className="card-themed p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary" />
                <h3 className="font-bold text-base text-text">Active Candidate Milestones</h3>
              </div>
              <button
                onClick={() => navigateTo('/student/applications')}
                className="link-themed text-xs font-bold"
              >
                View Pipeline →
              </button>
            </div>

            <div className="space-y-3">
              {applications.slice(0, 2).map((app) => (
                <div
                  key={app.id}
                  className="p-4 rounded-2xl border border-border bg-surface-alt flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={app.companyLogo}
                      alt={app.companyName}
                      className="w-11 h-11 rounded-xl object-cover border border-border bg-surface shrink-0"
                    />
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-bold text-sm text-text">{app.companyName}</span>
                        <StatusBadge status={app.status} size="sm" />
                      </div>
                      <p className="text-xs text-text-muted">{app.roleTitle}</p>
                      <p className="text-xs font-semibold text-text mt-1">
                        👉 {app.nextStepTitle}: <span className="text-primary font-bold">{app.nextStepDate}</span>
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0 flex items-center gap-2">
                    <button
                      onClick={() => navigateTo(`/student/applications/${app.id}`)}
                      className="btn-secondary text-xs py-1.5 px-3"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recommended Opportunities */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-base text-text">Recommended For Your Profile</h3>
                <p className="text-xs text-text-muted">Based on your {student.branch.split(' ')[0]} major and {student.cgpa} CGPA</p>
              </div>
              <button
                onClick={() => navigateTo('/student/jobs')}
                className="link-themed text-xs font-bold"
              >
                Browse All {jobs.length} Jobs →
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {jobs.slice(0, 4).map((job) => (
                <div
                  key={job.id}
                  className="card-themed p-5 hover:border-primary/50 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={job.companyLogo}
                          alt={job.companyName}
                          className="w-10 h-10 rounded-xl object-cover border border-border bg-surface shrink-0"
                        />
                        <div>
                          <h4 className="font-bold text-sm text-text">{job.companyName}</h4>
                          <span className="text-[11px] text-text-muted">{job.location}</span>
                        </div>
                      </div>
                      <span className="text-[10px] font-bold bg-primary/10 text-primary border border-primary/20 px-2 py-0.5 rounded-full">
                        {job.tier}
                      </span>
                    </div>

                    <h5 className="font-bold text-xs text-text line-clamp-1 mt-1">{job.roleTitle}</h5>
                    <div className="text-xs font-extrabold text-success mt-2">{job.ctc}</div>
                  </div>

                  <div className="pt-4 mt-3 border-t border-border flex items-center justify-between">
                    <span className="text-[11px] text-danger font-medium">Closes {job.deadline}</span>
                    <button
                      onClick={() => navigateTo(`/student/jobs/${job.id}`)}
                      className="btn-primary text-xs py-1.5 px-3"
                    >
                      Inspect &amp; Apply
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right 1 Col: Quick Actions, Candidate Profile Snapshot, Notifications */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="card-themed p-6 space-y-3">
            <h4 className="font-bold text-xs text-text-muted uppercase tracking-wider">Quick Actions</h4>
            
            <button
              onClick={() => navigateTo('/student/profile')}
              className="w-full py-2.5 px-3 bg-surface-alt hover:bg-surface border border-border rounded-xl text-xs font-bold text-text flex items-center justify-between transition-colors"
            >
              <span className="flex items-center gap-2">
                <UserCheck className="w-4 h-4 text-primary" />
                Complete Profile
              </span>
              <ChevronRight className="w-3.5 h-3.5 text-text-muted" />
            </button>

            <button
              onClick={() => navigateTo('/student/resume')}
              className="w-full py-2.5 px-3 bg-surface-alt hover:bg-surface border border-border rounded-xl text-xs font-bold text-text flex items-center justify-between transition-colors"
            >
              <span className="flex items-center gap-2">
                <Upload className="w-4 h-4 text-primary" />
                Upload Resume
              </span>
              <ChevronRight className="w-3.5 h-3.5 text-text-muted" />
            </button>

            <button
              onClick={() => navigateTo('/student/jobs')}
              className="w-full py-2.5 px-3 bg-surface-alt hover:bg-surface border border-border rounded-xl text-xs font-bold text-text flex items-center justify-between transition-colors"
            >
              <span className="flex items-center gap-2">
                <Search className="w-4 h-4 text-primary" />
                Explore Active Jobs
              </span>
              <ChevronRight className="w-3.5 h-3.5 text-text-muted" />
            </button>

            <button
              onClick={() => navigateTo('/student/applications')}
              className="w-full py-2.5 px-3 bg-surface-alt hover:bg-surface border border-border rounded-xl text-xs font-bold text-text flex items-center justify-between transition-colors"
            >
              <span className="flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-primary" />
                View Applications
              </span>
              <ChevronRight className="w-3.5 h-3.5 text-text-muted" />
            </button>
          </div>

          {/* Placement Notifications Card */}
          <div className="card-themed p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Bell className="w-4 h-4 text-primary" />
                <h4 className="font-bold text-sm text-text">Placement Bulletins</h4>
              </div>
              <button
                onClick={() => navigateTo('/student/notifications')}
                className="link-themed text-[11px] font-bold"
              >
                All Alerts
              </button>
            </div>

            <div className="space-y-3">
              {notifications.slice(0, 3).map((notif) => (
                <div key={notif.id} className="p-3.5 rounded-2xl bg-surface-alt border border-border space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-text line-clamp-1">{notif.title}</span>
                    <span className="text-[10px] text-text-muted shrink-0">{notif.timestamp}</span>
                  </div>
                  <p className="text-[11px] text-text-muted line-clamp-2 leading-relaxed">{notif.message}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
