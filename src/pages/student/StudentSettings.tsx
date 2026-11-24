import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Settings,
  Bell,
  Lock,
  User,
  Shield,
  Save,
  RotateCcw,
  Sparkles,
  CheckCircle2
} from 'lucide-react';

export const StudentSettings: React.FC = () => {
  const { student, updateStudent, addToast, setRole } = useApp();

  const [emailAlerts, setEmailAlerts] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(true);
  const [deadlineReminders, setDeadlineReminders] = useState(true);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');

  const handleSavePreferences = (e: React.FormEvent) => {
    e.preventDefault();
    addToast('Preferences Saved', 'Notification thresholds and alert preferences updated.', 'success');
  };

  const handlePasswordUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPassword.trim()) return;
    setCurrentPassword('');
    setNewPassword('');
    addToast('Password Changed (Demo)', 'Institutional login credentials updated successfully.', 'success');
  };

  const handleResetData = () => {
    localStorage.clear();
    window.location.reload();
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 text-xs">
      {/* Header */}
      <div className="pb-4 border-b border-border">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-text tracking-tight">
          Account & Portal Settings
        </h1>
        <p className="text-xs sm:text-sm text-text-muted mt-1">
          Manage your communication preferences, institutional credentials, and local session cache.
        </p>
      </div>

      {/* Notifications Preferences */}
      <form onSubmit={handleSavePreferences} className="card-themed p-6 sm:p-8 space-y-6">
        <div>
          <h3 className="font-bold text-sm text-text flex items-center gap-2">
            <Bell className="w-4 h-4 text-accent" />
            Communication & Alert Preferences
          </h3>
          <p className="text-text-muted mt-0.5">Choose how and when the university placement cell contacts you</p>
        </div>

        <div className="space-y-3">
          <label className="flex items-center justify-between p-3.5 rounded-2xl bg-surface-alt border border-border cursor-pointer">
            <div>
              <span className="font-bold text-text block">New Job Drive Email Notifications</span>
              <span className="text-[11px] text-text-muted">Receive alerts whenever a new drive matching your branch is published</span>
            </div>
            <input
              type="checkbox"
              checked={emailAlerts}
              onChange={(e) => setEmailAlerts(e.target.checked)}
              className="rounded border-border text-accent focus:ring-accent w-4 h-4"
            />
          </label>

          <label className="flex items-center justify-between p-3.5 rounded-2xl bg-surface-alt border border-border cursor-pointer">
            <div>
              <span className="font-bold text-text block">Urgent Interview SMS Notifications</span>
              <span className="text-[11px] text-text-muted">Direct SMS reminders 2 hours before scheduled technical rounds</span>
            </div>
            <input
              type="checkbox"
              checked={smsAlerts}
              onChange={(e) => setSmsAlerts(e.target.checked)}
              className="rounded border-border text-accent focus:ring-accent w-4 h-4"
            />
          </label>

          <label className="flex items-center justify-between p-3.5 rounded-2xl bg-surface-alt border border-border cursor-pointer">
            <div>
              <span className="font-bold text-text block">24-Hour Drive Deadline Warnings</span>
              <span className="text-[11px] text-text-muted">Alerts when registration windows are closing soon</span>
            </div>
            <input
              type="checkbox"
              checked={deadlineReminders}
              onChange={(e) => setDeadlineReminders(e.target.checked)}
              className="rounded border-border text-accent focus:ring-accent w-4 h-4"
            />
          </label>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="btn-primary"
          >
            Save Alert Preferences
          </button>
        </div>
      </form>

      {/* Password & Security */}
      <form onSubmit={handlePasswordUpdate} className="card-themed p-6 sm:p-8 space-y-4">
        <div>
          <h3 className="font-bold text-sm text-text flex items-center gap-2">
            <Lock className="w-4 h-4 text-accent" />
            Security & Password Management
          </h3>
          <p className="text-text-muted mt-0.5">Update your institutional placement account password</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-semibold text-text mb-1">Current Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="w-full input-themed"
            />
          </div>

          <div>
            <label className="block font-semibold text-text mb-1">New Password</label>
            <input
              type="password"
              placeholder="Enter at least 8 characters..."
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full input-themed"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="btn-primary"
          >
            Update Password
          </button>
        </div>
      </form>

      {/* Local Storage & Cache Management */}
      <div className="card-themed p-6 sm:p-8 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-bold text-sm text-text flex items-center gap-2">
              <RotateCcw className="w-4 h-4 text-danger" />
              Reset Local Prototype Storage
            </h3>
            <p className="text-text-muted mt-0.5">Restore all demo student data, jobs, and companies to default values</p>
          </div>

          <button
            onClick={handleResetData}
            className="px-4 py-2 bg-danger/10 hover:bg-danger/20 text-danger border border-danger/30 font-bold rounded-xl transition-colors"
          >
            Reset Session State
          </button>
        </div>
      </div>
    </div>
  );
};
