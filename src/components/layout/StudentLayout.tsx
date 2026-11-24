import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Compass,
  LayoutDashboard,
  User,
  FileText,
  Search,
  Bookmark,
  Briefcase,
  Bell,
  Settings,
  LogOut,
  ChevronRight,
  Menu,
  X,
  GraduationCap,
  Lock
} from 'lucide-react';
import { ThemeToggle } from '../common/ThemeToggle';

interface StudentLayoutProps {
  children: React.ReactNode;
  activeRoute: string;
}

export const StudentLayout: React.FC<StudentLayoutProps> = ({ children, activeRoute }) => {
  const { student, navigateTo, logout, unreadNotifsCount } = useApp();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchVal, setSearchVal] = useState('');

  const menuItems = [
    { label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" />, route: '/student/dashboard' },
    { label: 'My Profile', icon: <User className="w-4 h-4" />, route: '/student/profile' },
    { label: 'Resume Bank', icon: <FileText className="w-4 h-4" />, route: '/student/resume' },
    { label: 'Find Jobs', icon: <Search className="w-4 h-4" />, route: '/student/jobs' },
    { label: 'Saved Jobs', icon: <Bookmark className="w-4 h-4" />, route: '/student/saved-jobs' },
    { label: 'My Applications', icon: <Briefcase className="w-4 h-4" />, route: '/student/applications' },
    {
      label: 'Notifications',
      icon: <Bell className="w-4 h-4" />,
      route: '/student/notifications',
      badge: unreadNotifsCount > 0 ? unreadNotifsCount : undefined
    },
    { label: 'Settings', icon: <Settings className="w-4 h-4" />, route: '/student/settings' },
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchVal.trim()) {
      navigateTo('/student/jobs');
    }
  };

  // Derive breadcrumbs
  const getBreadcrumb = () => {
    if (activeRoute.includes('/student/jobs/')) return 'Jobs / Opportunity Details';
    if (activeRoute.includes('/student/applications/')) return 'Applications / Status Timeline';
    const current = menuItems.find((m) => m.route === activeRoute);
    return current ? current.label : 'Student Portal';
  };

  return (
    <div className="min-h-screen bg-bg text-text flex flex-col md:flex-row transition-colors duration-200">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/60 md:hidden backdrop-blur-sm"
        />
      )}

      {/* Sidebar Navigation */}
      <aside
        className={`fixed md:sticky top-0 left-0 z-50 h-screen w-64 bg-surface text-text flex flex-col justify-between border-r border-border transition-all duration-200 ease-in-out ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Brand Logo */}
          <div className="p-5 border-b border-border flex items-center justify-between">
            <div
              onClick={() => navigateTo('/student/dashboard')}
              className="flex items-center gap-2.5 cursor-pointer group"
            >
              <div className="w-9 h-9 rounded-xl bg-surface-alt border border-border flex items-center justify-center text-primary shadow-xs">
                <Compass className="w-5 h-5 text-primary group-hover:rotate-45 transition-transform duration-300" />
              </div>
              <div>
                <span className="font-black text-base tracking-tight text-text block leading-none">Career Connect</span>
                <span className="text-[10px] text-primary font-bold uppercase tracking-wider">Student Portal</span>
              </div>
            </div>

            <button
              onClick={() => setSidebarOpen(false)}
              className="md:hidden text-text-muted hover:text-text p-1"
              aria-label="Close sidebar"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="flex-1 overflow-y-auto p-3 space-y-1">
            {menuItems.map((item) => {
              const isActive = activeRoute === item.route || activeRoute.startsWith(item.route + '/');
              return (
                <button
                  key={item.route}
                  onClick={() => {
                    setSidebarOpen(false);
                    navigateTo(item.route);
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-primary text-white font-bold shadow-xs'
                      : 'text-text-muted hover:text-text hover:bg-surface-alt'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {item.icon}
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className="bg-warning/20 text-warning text-[10px] font-bold px-1.5 py-0.5 rounded-full border border-warning/30">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Student Profile Card & Secure Sign Out Footer */}
          <div className="p-4 border-t border-border bg-surface-alt space-y-3">
            {/* Student Persona Info - strictly isolated */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary text-white font-black text-xs flex items-center justify-center shrink-0 border border-primary/30 shadow-xs">
                {student.name.split(' ').map((n) => n[0]).join('')}
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-xs font-bold text-text truncate">{student.name}</div>
                <div className="text-[11px] text-text-muted truncate">{student.rollNumber} • {student.cgpa} CGPA</div>
              </div>
            </div>

            {/* Privacy Badge */}
            <div className="flex items-center gap-1.5 text-[10px] font-semibold text-primary bg-primary/10 px-2.5 py-1 rounded-lg border border-primary/20">
              <Lock className="w-3 h-3 text-primary shrink-0" />
              <span className="truncate">Data Isolation Active</span>
            </div>

            {/* Single secure Sign Out button */}
            <div>
              <button
                onClick={() => logout()}
                className="w-full py-2.5 px-3 rounded-xl bg-surface hover:bg-danger/10 text-text hover:text-danger text-xs font-bold flex items-center justify-center gap-2 transition-all border border-border shadow-xs"
              >
                <LogOut className="w-3.5 h-3.5 text-danger" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header Bar */}
        <header className="sticky top-0 z-30 bg-surface/95 backdrop-blur-md border-b border-border px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 transition-colors duration-200">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="md:hidden p-2 rounded-xl text-text-muted hover:bg-surface-alt"
              aria-label="Open sidebar"
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* Breadcrumb Navigation */}
            <div className="flex items-center gap-2 text-xs text-text-muted font-medium">
              <span className="cursor-pointer hover:text-text" onClick={() => navigateTo('/student/dashboard')}>
                Student Portal
              </span>
              <ChevronRight className="w-3 h-3 text-text-muted" />
              <span className="text-text font-bold">{getBreadcrumb()}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Header Search */}
            <form onSubmit={handleSearchSubmit} className="relative hidden sm:block w-48 lg:w-64">
              <Search className="w-3.5 h-3.5 text-text-muted absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search jobs, skills..."
                value={searchVal}
                onChange={(e) => setSearchVal(e.target.value)}
                className="input-themed w-full pl-8 pr-3 py-1.5 text-xs text-text"
              />
            </form>

            {/* Dark/Light Theme Toggle */}
            <ThemeToggle />

            {/* Notification Bell */}
            <button
              onClick={() => navigateTo('/student/notifications')}
              className="relative p-2 rounded-xl text-text-muted hover:text-text hover:bg-surface-alt transition-colors"
              aria-label="Notifications"
            >
              <Bell className="w-5 h-5" />
              {unreadNotifsCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-primary" />
              )}
            </button>

            <span className="hidden sm:inline-flex items-center gap-1.5 bg-primary/10 text-primary text-[11px] font-bold px-3 py-1 rounded-full border border-primary/20">
              <GraduationCap className="w-3.5 h-3.5 text-primary" />
              <span>{student.rollNumber}</span>
            </span>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
};
