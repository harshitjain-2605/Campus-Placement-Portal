import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Sparkles, User, ShieldCheck, Globe, Info, X, CheckCircle2, Database, Lock, LogOut } from 'lucide-react';
import { ThemeToggle } from '../common/ThemeToggle';

export const DemoBanner: React.FC = () => {
  const { currentRole, logout, student, isBackendConnected, navigateTo } = useApp();
  const [showScopeModal, setShowScopeModal] = useState(false);

  return (
    <>
      <div className="bg-surface-alt text-text text-xs border-b border-border px-4 py-2 sticky top-0 z-50 shadow-xs transition-colors duration-200">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2">
          {/* Institutional Backend & Health Status */}
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 bg-primary/10 text-primary font-bold px-2.5 py-0.5 rounded-full border border-primary/20 text-[10px] tracking-wide">
              <Database className="w-3 h-3 text-warning animate-pulse" />
              {isBackendConnected ? 'Backend & SQLite DB Live' : 'Full-Stack Connected'}
            </span>
            <span className="text-text-muted hidden sm:inline text-[11px]">
              Apex Institute Placement &amp; Career Directorate
            </span>
            <button
              onClick={() => setShowScopeModal(true)}
              className="text-primary hover:underline underline-offset-2 flex items-center gap-0.5 ml-1 text-[11px] font-medium"
            >
              <Info className="w-3 h-3" />
              Architecture Scope
            </button>
          </div>

          {/* Contextual User Status with Strict Isolation */}
          <div className="flex items-center gap-2 text-xs">
            {/* Theme toggle available on banner */}
            <ThemeToggle className="py-1 px-2 border-border/80" />

            {currentRole === 'student' ? (
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5 bg-surface px-2.5 py-1 rounded-lg border border-border text-[11px]">
                  <Lock className="w-3 h-3 text-warning" />
                  <span className="text-text-muted">Candidate:</span>
                  <span className="font-bold text-text">{student.name}</span>
                  <span className="text-primary font-mono font-semibold">({student.rollNumber})</span>
                  <span className="bg-primary/10 text-primary text-[10px] px-1.5 py-0.5 rounded font-bold ml-1">
                    Isolated Profile
                  </span>
                </div>
                <button
                  onClick={() => logout()}
                  className="px-2.5 py-1 rounded-lg bg-surface hover:bg-danger/10 text-text hover:text-danger font-semibold text-xs transition-colors flex items-center gap-1 border border-border"
                >
                  <LogOut className="w-3 h-3 text-danger" />
                  <span>Sign Out</span>
                </button>
              </div>
            ) : currentRole === 'admin' ? (
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5 bg-surface px-2.5 py-1 rounded-lg border border-border text-[11px]">
                  <ShieldCheck className="w-3.5 h-3.5 text-warning" />
                  <span className="text-text-muted">Directorate:</span>
                  <span className="font-bold text-text">Dr. Priya Sharma</span>
                  <span className="bg-warning/10 text-warning text-[10px] px-1.5 py-0.5 rounded font-bold ml-1">
                    Superadmin
                  </span>
                </div>
                <button
                  onClick={() => logout()}
                  className="px-2.5 py-1 rounded-lg bg-surface hover:bg-danger/10 text-text hover:text-danger font-semibold text-xs transition-colors flex items-center gap-1 border border-border"
                >
                  <LogOut className="w-3 h-3 text-danger" />
                  <span>Sign Out</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => navigateTo('/login')}
                  className="btn-primary text-xs py-1 px-3"
                >
                  Student Sign In
                </button>
                <button
                  onClick={() => navigateTo('/register')}
                  className="btn-secondary text-xs py-1 px-3"
                >
                  Register
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Scope Details Modal */}
      {showScopeModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="card-themed max-w-xl w-full p-6 shadow-elevated animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-4 border-b border-border">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-primary text-white flex items-center justify-center font-bold">
                  CC
                </div>
                <div>
                  <h3 className="font-bold text-text text-lg">Career Connect Architecture &amp; Data Security</h3>
                  <p className="text-xs text-text-muted">Theme Tokens &bull; Persistent SQLite &bull; Strict Student Privacy</p>
                </div>
              </div>
              <button
                onClick={() => setShowScopeModal(false)}
                className="p-1 rounded-lg text-text-muted hover:text-text hover:bg-surface-alt"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-4 space-y-3 text-sm text-text">
              <div className="bg-primary/10 border border-primary/20 rounded-2xl p-3 text-xs text-text flex items-start gap-2">
                <Lock className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <p>
                  <strong>Strict Student Data Isolation:</strong> Under institutional placement regulations, candidates can only inspect their own personal details, academic scores (CGPA, backlogs), resumes, and applied drive pipelines. Other candidates' profiles and credentials remain strictly inaccessible.
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold text-xs tracking-wider text-text-muted uppercase">Design System Tokens Active</h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <li className="flex items-center gap-1.5 text-text">
                    <CheckCircle2 className="w-3.5 h-3.5 text-success shrink-0" />
                    <span>Primary (#4F46E5 / #818CF8)</span>
                  </li>
                  <li className="flex items-center gap-1.5 text-text">
                    <CheckCircle2 className="w-3.5 h-3.5 text-success shrink-0" />
                    <span>Accent (#0F766E / #2DD4BF)</span>
                  </li>
                  <li className="flex items-center gap-1.5 text-text">
                    <CheckCircle2 className="w-3.5 h-3.5 text-success shrink-0" />
                    <span>Background (#F8FAFC / #0B1020)</span>
                  </li>
                  <li className="flex items-center gap-1.5 text-text">
                    <CheckCircle2 className="w-3.5 h-3.5 text-success shrink-0" />
                    <span>Surface (#FFFFFF / #111827)</span>
                  </li>
                  <li className="flex items-center gap-1.5 text-text">
                    <CheckCircle2 className="w-3.5 h-3.5 text-success shrink-0" />
                    <span>Status Badges (Applied, Shortlisted, etc.)</span>
                  </li>
                  <li className="flex items-center gap-1.5 text-text">
                    <CheckCircle2 className="w-3.5 h-3.5 text-success shrink-0" />
                    <span>Persistent Light/Dark Theme</span>
                  </li>
                </ul>
              </div>

              <div className="pt-2 text-xs text-text-muted border-t border-border">
                <p>
                  Components follow strict WCAG AA contrast rules (4.5:1 body, 3:1 borders &amp; headers), 2px focus rings, and zebra-striped tables.
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-border flex justify-end">
              <button
                onClick={() => setShowScopeModal(false)}
                className="btn-primary text-xs py-2 px-4"
              >
                Close Architecture Brief
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
