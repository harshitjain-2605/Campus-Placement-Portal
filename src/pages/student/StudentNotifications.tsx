import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Bell,
  CheckCheck,
  Clock,
  ArrowRight,
  AlertCircle,
  Info,
  Sparkles,
  Filter,
  CheckCircle2,
  Calendar,
  Briefcase
} from 'lucide-react';
import { NotificationType } from '../../types';

export const StudentNotifications: React.FC = () => {
  const { notifications, markNotifsAsRead, navigateTo, unreadNotifsCount } = useApp();
  const [filterType, setFilterType] = useState<string>('all');

  const filteredNotifs = notifications.filter((n) => {
    if (filterType === 'all') return true;
    if (filterType === 'unread') return !n.read;
    return n.type === filterType;
  });

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-border">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-text tracking-tight">
              Placement Alerts & Notifications
            </h1>
            {unreadNotifsCount > 0 && (
              <span className="bg-accent/15 text-accent text-xs font-extrabold px-2 py-0.5 rounded-full border border-accent/20">
                {unreadNotifsCount} New
              </span>
            )}
          </div>
          <p className="text-xs sm:text-sm text-text-muted mt-1">
            Real-time notifications regarding coding challenges, scheduled interviews, and drive deadlines.
          </p>
        </div>

        <button
          onClick={markNotifsAsRead}
          className="btn-secondary text-xs"
        >
          <CheckCheck className="w-4 h-4 text-accent" />
          <span>Mark All as Read</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs font-semibold">
        {[
          { label: 'All Alerts', val: 'all' },
          { label: 'Unread Only', val: 'unread' },
          { label: 'Interviews', val: 'interview_scheduled' },
          { label: 'New Jobs', val: 'job_posted' },
          { label: 'Announcements', val: 'announcement' }
        ].map((tab) => (
          <button
            key={tab.val}
            onClick={() => setFilterType(tab.val)}
            className={`px-3 py-1.5 rounded-xl transition-all whitespace-nowrap ${
              filterType === tab.val
                ? 'bg-primary text-primary-text font-bold shadow-sm'
                : 'bg-surface text-text-muted border border-border hover:bg-surface-alt'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Notifications List */}
      <div className="space-y-3">
        {filteredNotifs.length === 0 ? (
          <div className="card-themed p-12 text-center space-y-3">
            <Bell className="w-12 h-12 text-text-muted/50 mx-auto" />
            <h3 className="text-base font-bold text-text">No notifications found</h3>
            <p className="text-xs text-text-muted">You are completely up to date with placement notices.</p>
          </div>
        ) : (
          filteredNotifs.map((notif) => {
            let bgClass = 'bg-surface border-border';
            let icon = <Info className="w-5 h-5 text-accent" />;

            if (notif.type === 'interview_scheduled') {
              bgClass = 'bg-warning/10 border-warning/30';
              icon = <Calendar className="w-5 h-5 text-warning" />;
            } else if (notif.type === 'job_posted') {
              bgClass = 'bg-surface border-border';
              icon = <Briefcase className="w-5 h-5 text-accent" />;
            } else if (notif.type === 'status_changed') {
              bgClass = 'bg-accent/10 border-accent/30';
              icon = <CheckCircle2 className="w-5 h-5 text-accent" />;
            }

            return (
              <div
                key={notif.id}
                className={`p-5 rounded-3xl border ${bgClass} shadow-subtle flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all`}
              >
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-2xl bg-surface border border-border shadow-xs shrink-0">
                    {icon}
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-sm text-text">{notif.title}</h3>
                      {!notif.read && (
                        <span className="w-2 h-2 rounded-full bg-accent" />
                      )}
                    </div>
                    <p className="text-xs text-text-muted leading-relaxed">{notif.message}</p>
                    <span className="text-[10px] text-text-muted/70 block pt-0.5">{notif.timestamp}</span>
                  </div>
                </div>

                {notif.linkRoute && (
                  <button
                    onClick={() => navigateTo(notif.linkRoute!)}
                    className="btn-primary text-xs py-2 px-4 shrink-0"
                  >
                    <span>View Target</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
