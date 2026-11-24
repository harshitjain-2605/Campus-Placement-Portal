import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Bell,
  Send,
  Users,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Sparkles,
  Info,
  Calendar,
  Filter
} from 'lucide-react';

export const AdminBroadcasts: React.FC = () => {
  const { notifications, addToast } = useApp();

  const [title, setTitle] = useState('');
  const [audience, setAudience] = useState('All Registered Students');
  const [priority, setPriority] = useState<'Normal' | 'High' | 'Urgent'>('Normal');
  const [category, setCategory] = useState<'General' | 'Drive Update' | 'Deadline' | 'Shortlist'>('Drive Update');
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);

  // Local state for broadcast history
  const [broadcastLog, setBroadcastLog] = useState([
    {
      id: 'bc_1',
      title: 'Google Software Engineering OA Scheduled for Dec 18',
      audience: 'Eligible CSE & IT Students (CGPA >= 8.0)',
      priority: 'Urgent',
      sentAt: '2026-11-18 10:30 AM',
      deliveryRate: '100% (428 Delivered)',
      body: 'All shortlisted candidates must test HackerRank environment 30 minutes prior to drive commencement.'
    },
    {
      id: 'bc_2',
      title: 'Resume Freezing Notice — Placement Cycle 2026',
      audience: 'All Registered Students',
      priority: 'High',
      sentAt: '2026-11-15 04:00 PM',
      deliveryRate: '100% (850 Delivered)',
      body: 'Verified resumes will be locked for all Tier 1 companies starting Nov 25. Update your portfolio links.'
    },
    {
      id: 'bc_3',
      title: 'Goldman Sachs Mock Technical Interview Slot Allotment',
      audience: 'Shortlisted Finance & Quant Track',
      priority: 'Normal',
      sentAt: '2026-11-12 02:15 PM',
      deliveryRate: '98% (94 Delivered)',
      body: 'Alumni peer mock interviews are allocated in Block 4 seminar room. Check your specific time slot.'
    }
  ]);

  const handleBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !message.trim()) {
      addToast('Incomplete Broadcast', 'Please specify both title and message.', 'warning');
      return;
    }

    setIsSending(true);

    setTimeout(() => {
      const newBroadcast = {
        id: `bc_${Date.now()}`,
        title,
        audience,
        priority,
        sentAt: 'Just now',
        deliveryRate: '100% (850 Delivered)',
        body: message
      };

      setBroadcastLog([newBroadcast, ...broadcastLog]);
      setIsSending(false);
      setTitle('');
      setMessage('');
      addToast(
        'Campus Broadcast Dispatched',
        `Broadcast sent to ${audience} via mobile push & student portal notification.`,
        'success'
      );
    }, 500);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-brand-border">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-dark tracking-tight">
            Directorate Broadcasts &amp; Alerts
          </h1>
          <p className="text-xs sm:text-sm text-brand-muted mt-1">
            Dispatch urgent notices, interview slots, assessment reminders, and policy announcements to student cohorts.
          </p>
        </div>
      </div>

      {/* Broadcast Composer */}
      <div className="bg-white rounded-3xl border border-brand-border p-6 sm:p-8 shadow-subtle space-y-6">
        <div className="border-b border-brand-border pb-4">
          <div className="flex items-center gap-2">
            <span className="p-2 bg-brand-mint text-brand-dark rounded-xl">
              <Send className="w-5 h-5 text-brand-emerald" />
            </span>
            <h2 className="text-lg font-extrabold text-brand-dark">Compose Campus Announcement</h2>
          </div>
          <p className="text-xs text-brand-muted mt-1">
            Deliver multi-channel notification to student inboxes and mobile dashboard feeds.
          </p>
        </div>

        <form onSubmit={handleBroadcast} className="space-y-4 text-xs">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <label className="block font-bold text-brand-dark mb-1">Broadcast Headline</label>
              <input
                type="text"
                required
                placeholder="e.g. Mandatory Pre-Placement Talk: Microsoft IDC in Aud 2"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-brand-ivory border border-brand-border rounded-xl focus:bg-white text-xs font-medium"
              />
            </div>

            <div>
              <label className="block font-bold text-brand-dark mb-1">Target Audience</label>
              <select
                value={audience}
                onChange={(e) => setAudience(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-brand-ivory border border-brand-border rounded-xl focus:bg-white text-xs font-medium"
              >
                <option value="All Registered Students">All Registered Students (850)</option>
                <option value="Eligible CSE & IT Students">Eligible CSE &amp; IT Cohort</option>
                <option value="Unplaced Students Only">Unplaced Candidates Only</option>
                <option value="Dream & Super Dream Candidates">Dream &amp; Super Dream Track</option>
                <option value="Core Engineering Branches">Core Branches (ECE, EEE, Mech)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-brand-dark mb-1">Notification Category</label>
              <select
                value={category}
                onChange={(e: any) => setCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-brand-ivory border border-brand-border rounded-xl focus:bg-white text-xs font-medium"
              >
                <option value="Drive Update">Placement Drive Update</option>
                <option value="Shortlist">Shortlist &amp; Interview Call</option>
                <option value="Deadline">Urgent Deadline / Last Date</option>
                <option value="General">General Placement Policy Notice</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-brand-dark mb-1">Priority / Urgency Level</label>
              <div className="grid grid-cols-3 gap-2">
                {(['Normal', 'High', 'Urgent'] as const).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPriority(p)}
                    className={`py-2 rounded-xl font-bold border text-xs transition-all ${
                      priority === p
                        ? p === 'Urgent'
                          ? 'bg-red-50 text-red-700 border-red-300'
                          : p === 'High'
                          ? 'bg-amber-50 text-amber-800 border-amber-300'
                          : 'bg-brand-mint text-brand-dark border-brand-emerald'
                        : 'bg-brand-ivory text-brand-muted border-brand-border'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <label className="block font-bold text-brand-dark mb-1">Broadcast Details &amp; Instructions</label>
            <textarea
              rows={3}
              required
              placeholder="State test links, dress code requirements, reporting deadlines, and contact coordinates..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-brand-ivory border border-brand-border rounded-xl focus:bg-white text-xs font-medium"
            />
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={isSending}
              className="px-6 py-2.5 rounded-xl bg-brand-emerald hover:bg-emerald-400 text-brand-dark font-black text-xs shadow-md transition-all flex items-center gap-2 disabled:opacity-50"
            >
              {isSending ? (
                <span>Transmitting Broadcast...</span>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Dispatch Campus Broadcast</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Broadcast History Log */}
      <div className="bg-white rounded-3xl border border-brand-border shadow-subtle p-6 space-y-4">
        <div className="flex items-center justify-between pb-4 border-b border-brand-border">
          <div>
            <h3 className="font-extrabold text-base text-brand-dark">Broadcast Dispatch History</h3>
            <p className="text-xs text-brand-muted mt-0.5">
              Archive of all campus notices and audience delivery logs.
            </p>
          </div>
          <span className="text-xs font-bold text-brand-muted">
            {broadcastLog.length} Notices Recorded
          </span>
        </div>

        <div className="space-y-3">
          {broadcastLog.map((bc) => (
            <div
              key={bc.id}
              className="p-5 rounded-2xl bg-brand-ivory border border-brand-border space-y-2.5 hover:border-brand-emerald/40 transition-all"
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-black border ${
                      bc.priority === 'Urgent'
                        ? 'bg-red-50 text-red-700 border-red-300'
                        : bc.priority === 'High'
                        ? 'bg-amber-50 text-amber-800 border-amber-300'
                        : 'bg-brand-mint text-brand-dark border-brand-emerald/30'
                    }`}
                  >
                    {bc.priority} Priority
                  </span>
                  <h4 className="font-bold text-brand-dark text-sm">{bc.title}</h4>
                </div>

                <div className="flex items-center gap-3 text-xs text-brand-muted">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-brand-emerald" />
                    {bc.sentAt}
                  </span>
                  <span className="font-semibold text-brand-dark">{bc.deliveryRate}</span>
                </div>
              </div>

              <p className="text-xs text-brand-muted leading-relaxed">{bc.body}</p>

              <div className="pt-2 border-t border-brand-border/60 flex items-center justify-between text-[11px] text-brand-muted">
                <span className="flex items-center gap-1.5">
                  <Users className="w-3 h-3 text-brand-emerald" />
                  Audience: <strong className="text-brand-dark">{bc.audience}</strong>
                </span>
                <span className="text-brand-success font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Delivered to Portal Feeds
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
