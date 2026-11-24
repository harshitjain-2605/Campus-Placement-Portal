import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Compass,
  Briefcase,
  Layers,
  Info,
  LogIn,
  UserPlus,
  Bell,
  LogOut,
  ChevronDown,
  Menu,
  X,
  Shield,
  User,
  GraduationCap,
  Sparkles,
  HelpCircle,
  Mail
} from 'lucide-react';
import { ThemeToggle } from '../common/ThemeToggle';

export const Navbar: React.FC = () => {
  const { currentRole, currentRoute, navigateTo, unreadNotifsCount, student, logout } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const isPublicPage = ['/', '/about', '/features', '/how-it-works', '/contact', '/login', '/register'].includes(currentRoute);

  return (
    <header className="sticky top-0 z-40 bg-surface/95 backdrop-blur-md text-text border-b border-border shadow-subtle transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Wordmark */}
          <div
            onClick={() => navigateTo(currentRole === 'student' ? '/student/dashboard' : currentRole === 'admin' ? '/admin/dashboard' : '/')}
            className="flex items-center gap-2.5 cursor-pointer group select-none"
          >
            <div className="w-10 h-10 rounded-xl bg-surface-alt border border-border flex items-center justify-center text-primary shadow-xs group-hover:border-primary transition-colors">
              <Compass className="w-5 h-5 text-primary group-hover:rotate-45 transition-transform duration-300" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-lg tracking-tight text-text">Career Connect</span>
                <span className="bg-primary/10 text-primary text-[10px] font-bold px-1.5 py-0.5 rounded tracking-wide uppercase border border-primary/20">
                  T&amp;P Directorate
                </span>
              </div>
              <p className="text-[11px] text-text-muted font-medium hidden sm:block -mt-0.5">
                Centralized Campus Recruitment Portal
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1">
            {isPublicPage ? (
              <>
                <button
                  onClick={() => navigateTo('/')}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                    currentRoute === '/'
                      ? 'text-primary bg-primary/10 font-bold border border-primary/20'
                      : 'text-text-muted hover:text-text hover:bg-surface-alt'
                  }`}
                >
                  Home
                </button>
                <button
                  onClick={() => navigateTo('/features')}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                    currentRoute === '/features'
                      ? 'text-primary bg-primary/10 font-bold border border-primary/20'
                      : 'text-text-muted hover:text-text hover:bg-surface-alt'
                  }`}
                >
                  Features
                </button>
                <button
                  onClick={() => navigateTo('/about')}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                    currentRoute === '/about'
                      ? 'text-primary bg-primary/10 font-bold border border-primary/20'
                      : 'text-text-muted hover:text-text hover:bg-surface-alt'
                  }`}
                >
                  About T&amp;P
                </button>
                <button
                  onClick={() => navigateTo('/how-it-works')}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                    currentRoute === '/how-it-works'
                      ? 'text-primary bg-primary/10 font-bold border border-primary/20'
                      : 'text-text-muted hover:text-text hover:bg-surface-alt'
                  }`}
                >
                  Placement Process
                </button>
                <button
                  onClick={() => navigateTo('/contact')}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                    currentRoute === '/contact'
                      ? 'text-primary bg-primary/10 font-bold border border-primary/20'
                      : 'text-text-muted hover:text-text hover:bg-surface-alt'
                  }`}
                >
                  Helpdesk
                </button>
              </>
            ) : currentRole === 'student' ? (
              <>
                <button
                  onClick={() => navigateTo('/student/dashboard')}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold text-text-muted hover:text-text hover:bg-surface-alt transition-colors"
                >
                  Student Dashboard
                </button>
                <button
                  onClick={() => navigateTo('/student/jobs')}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold text-text-muted hover:text-text hover:bg-surface-alt transition-colors"
                >
                  Find Jobs
                </button>
                <button
                  onClick={() => navigateTo('/student/applications')}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold text-text-muted hover:text-text hover:bg-surface-alt transition-colors"
                >
                  My Applications
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => navigateTo('/admin/dashboard')}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold text-text-muted hover:text-text hover:bg-surface-alt transition-colors"
                >
                  Placement Overview
                </button>
                <button
                  onClick={() => navigateTo('/admin/jobs')}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold text-text-muted hover:text-text hover:bg-surface-alt transition-colors"
                >
                  Job Drives
                </button>
                <button
                  onClick={() => navigateTo('/admin/analytics')}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold text-text-muted hover:text-text hover:bg-surface-alt transition-colors"
                >
                  Analytics &amp; Reports
                </button>
              </>
            )}
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-2.5">
            {/* Dark/Light Theme Toggle */}
            <ThemeToggle />

            {currentRole !== 'guest' && (
              <button
                onClick={() => navigateTo(currentRole === 'student' ? '/student/notifications' : '/admin/notifications')}
                className="relative p-2 rounded-xl text-text-muted hover:text-text hover:bg-surface-alt transition-colors"
                title="Notifications"
                aria-label="Notifications"
              >
                <Bell className="w-5 h-5" />
                {unreadNotifsCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-primary animate-ping" />
                )}
                {unreadNotifsCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-primary" />
                )}
              </button>
            )}

            {currentRole === 'guest' ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => navigateTo('/login')}
                  className="btn-secondary text-xs py-2 px-3.5"
                >
                  Portal Login
                </button>
                <button
                  onClick={() => navigateTo('/register')}
                  className="btn-primary text-xs py-2 px-3.5"
                >
                  <span>Register</span>
                </button>
              </div>
            ) : (
              <div className="relative">
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-2 p-1.5 pl-2.5 pr-2 rounded-xl bg-surface-alt hover:bg-surface border border-border text-left transition-all"
                >
                  <div className="w-7 h-7 rounded-lg bg-primary text-white flex items-center justify-center font-bold text-xs">
                    {currentRole === 'student' ? student.name.split(' ').map(n=>n[0]).join('') : 'PS'}
                  </div>
                  <div className="hidden sm:block">
                    <div className="text-xs font-bold text-text leading-none">
                      {currentRole === 'student' ? student.name : 'Dr. Priya Sharma'}
                    </div>
                    <div className="text-[10px] text-text-muted mt-0.5 leading-none">
                      {currentRole === 'student' ? `${student.branch.split(' ')[0]} (Student)` : 'Placement Dean'}
                    </div>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-text-muted" />
                </button>

                {userDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-surface shadow-elevated border border-border py-2 z-50 text-text animate-in fade-in zoom-in-95 duration-150">
                    <div className="px-3 py-2 border-b border-border">
                      <p className="text-xs font-bold text-text">
                        {currentRole === 'student' ? student.name : 'Dr. Priya Sharma'}
                      </p>
                      <p className="text-[11px] text-text-muted truncate">
                        {currentRole === 'student' ? student.email : 'priya.sharma@apex.edu'}
                      </p>
                    </div>

                    <div className="py-1">
                      {currentRole === 'student' ? (
                        <>
                          <button
                            onClick={() => {
                              setUserDropdownOpen(false);
                              navigateTo('/student/dashboard');
                            }}
                            className="w-full text-left px-3 py-2 text-xs text-text hover:bg-surface-alt flex items-center gap-2"
                          >
                            <GraduationCap className="w-4 h-4 text-primary" />
                            Student Dashboard
                          </button>
                          <button
                            onClick={() => {
                              setUserDropdownOpen(false);
                              navigateTo('/student/profile');
                            }}
                            className="w-full text-left px-3 py-2 text-xs text-text hover:bg-surface-alt flex items-center gap-2"
                          >
                            <User className="w-4 h-4 text-primary" />
                            My Profile &amp; Resume
                          </button>
                          <button
                            onClick={() => {
                              setUserDropdownOpen(false);
                              navigateTo('/student/saved-jobs');
                            }}
                            className="w-full text-left px-3 py-2 text-xs text-text hover:bg-surface-alt flex items-center gap-2"
                          >
                            <Briefcase className="w-4 h-4 text-primary" />
                            Saved Jobs
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            onClick={() => {
                              setUserDropdownOpen(false);
                              navigateTo('/admin/dashboard');
                            }}
                            className="w-full text-left px-3 py-2 text-xs text-text hover:bg-surface-alt flex items-center gap-2"
                          >
                            <Shield className="w-4 h-4 text-primary" />
                            Placement Command Center
                          </button>
                          <button
                            onClick={() => {
                              setUserDropdownOpen(false);
                              navigateTo('/admin/analytics');
                            }}
                            className="w-full text-left px-3 py-2 text-xs text-text hover:bg-surface-alt flex items-center gap-2"
                          >
                            <Layers className="w-4 h-4 text-primary" />
                            Analytics &amp; Reports
                          </button>
                        </>
                      )}

                      <button
                        onClick={() => {
                          setUserDropdownOpen(false);
                          navigateTo('/');
                        }}
                        className="w-full text-left px-3 py-2 text-xs text-text-muted hover:bg-surface-alt flex items-center gap-2"
                      >
                        <Compass className="w-4 h-4 text-text-muted" />
                        View Public Website
                      </button>
                    </div>

                    <div className="pt-1 border-t border-border">
                      <button
                        onClick={() => {
                          setUserDropdownOpen(false);
                          logout();
                        }}
                        className="w-full text-left px-3 py-2 text-xs text-danger hover:bg-danger/10 flex items-center gap-2 font-medium"
                      >
                        <LogOut className="w-4 h-4 text-danger" />
                        Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl text-text-muted hover:bg-surface-alt"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-surface px-4 pt-3 pb-6 space-y-2 shadow-elevated animate-in slide-in-from-top-2">
          <button
            onClick={() => { setMobileMenuOpen(false); navigateTo('/'); }}
            className="w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-text hover:bg-surface-alt"
          >
            Home
          </button>
          <button
            onClick={() => { setMobileMenuOpen(false); navigateTo('/features'); }}
            className="w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-text hover:bg-surface-alt"
          >
            Features
          </button>
          <button
            onClick={() => { setMobileMenuOpen(false); navigateTo('/about'); }}
            className="w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-text hover:bg-surface-alt"
          >
            About
          </button>
          <button
            onClick={() => { setMobileMenuOpen(false); navigateTo('/how-it-works'); }}
            className="w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-text hover:bg-surface-alt"
          >
            How It Works
          </button>
          <button
            onClick={() => { setMobileMenuOpen(false); navigateTo('/contact'); }}
            className="w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-text hover:bg-surface-alt"
          >
            Contact
          </button>

          <div className="pt-2 border-t border-border flex gap-2">
            <button
              onClick={() => { setMobileMenuOpen(false); navigateTo('/login'); }}
              className="btn-secondary flex-1 py-2 text-center text-xs"
            >
              Login
            </button>
            <button
              onClick={() => { setMobileMenuOpen(false); navigateTo('/register'); }}
              className="btn-primary flex-1 py-2 text-center text-xs"
            >
              Get Started
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
