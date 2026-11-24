import React from 'react';
import { useApp } from '../../context/AppContext';
import { Compass, Sparkles, ExternalLink, ShieldAlert, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  const { navigateTo, setRole } = useApp();

  return (
    <footer className="bg-surface-alt text-text-muted border-t border-border transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 pb-12 border-b border-border">
          {/* Brand Column */}
          <div className="md:col-span-2 space-y-4">
            <div
              onClick={() => navigateTo('/')}
              className="flex items-center gap-2.5 cursor-pointer group"
            >
              <div className="w-9 h-9 rounded-xl bg-surface border border-border flex items-center justify-center text-primary shadow-xs">
                <Compass className="w-5 h-5 text-primary" />
              </div>
              <span className="font-extrabold text-xl text-text tracking-tight">Career Connect</span>
            </div>
            <p className="text-sm text-text-muted max-w-sm leading-relaxed">
              Centralized university placement portal connecting undergraduate and postgraduate candidates, departmental coordinators, placement deans, and corporate recruiters.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface border border-border text-xs text-primary font-medium">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              <span>Light &amp; Dark Theme Design System</span>
            </div>
          </div>

          {/* Platform Navigation */}
          <div>
            <h4 className="text-xs font-bold text-text uppercase tracking-wider mb-4">Platform</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  onClick={() => navigateTo('/')}
                  className="text-text-muted hover:text-text transition-colors"
                >
                  Home Overview
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('/features')}
                  className="text-text-muted hover:text-text transition-colors"
                >
                  Platform Features
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('/how-it-works')}
                  className="text-text-muted hover:text-text transition-colors"
                >
                  How It Works
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('/about')}
                  className="text-text-muted hover:text-text transition-colors"
                >
                  About the System
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('/contact')}
                  className="text-text-muted hover:text-text transition-colors"
                >
                  Contact Placement Cell
                </button>
              </li>
            </ul>
          </div>

          {/* Student & Admin Shortcuts */}
          <div>
            <h4 className="text-xs font-bold text-text uppercase tracking-wider mb-4">Portals</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  onClick={() => { setRole('student'); navigateTo('/student/dashboard'); }}
                  className="text-text-muted hover:text-primary transition-colors flex items-center gap-1.5"
                >
                  <span>Student Portal</span>
                  <span className="text-[10px] bg-primary/10 text-primary px-1.5 py-0.5 rounded border border-primary/20">Student</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => { setRole('admin'); navigateTo('/admin/dashboard'); }}
                  className="text-text-muted hover:text-warning transition-colors flex items-center gap-1.5"
                >
                  <span>Placement Officer Portal</span>
                  <span className="text-[10px] bg-warning/10 text-warning px-1.5 py-0.5 rounded border border-warning/20">Admin</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => { setRole('student'); navigateTo('/student/jobs'); }}
                  className="text-text-muted hover:text-text transition-colors"
                >
                  Job Discovery
                </button>
              </li>
              <li>
                <button
                  onClick={() => { setRole('student'); navigateTo('/student/applications'); }}
                  className="text-text-muted hover:text-text transition-colors"
                >
                  Application Tracking
                </button>
              </li>
              <li>
                <button
                  onClick={() => { setRole('admin'); navigateTo('/admin/analytics'); }}
                  className="text-text-muted hover:text-text transition-colors"
                >
                  Placement Analytics
                </button>
              </li>
            </ul>
          </div>

          {/* Tech Stack Meta */}
          <div>
            <h4 className="text-xs font-bold text-text uppercase tracking-wider mb-4">System Architecture</h4>
            <div className="space-y-2 text-xs text-text-muted">
              <p>
                <strong className="text-text">Framework:</strong> React 18, TypeScript, Vite
              </p>
              <p>
                <strong className="text-text">Styling:</strong> Centralized CSS Variables &amp; Tailwind Tokens
              </p>
              <p>
                <strong className="text-text">Theming:</strong> Light / Dark Mode with System Preference Sync
              </p>
              <p>
                <strong className="text-text">Database:</strong> Persistent Relational SQLite
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-text-muted">
          <p>© 2024–2026 Apex Institute of Technology &amp; Management • Training &amp; Placement Directorate.</p>
          <div className="flex items-center gap-4">
            <span className="hover:text-text cursor-pointer">Security Policy</span>
            <span>•</span>
            <span className="hover:text-text cursor-pointer">Student Data Confidentiality</span>
            <span>•</span>
            <span className="hover:text-text cursor-pointer">WCAG AA Accessibility</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
