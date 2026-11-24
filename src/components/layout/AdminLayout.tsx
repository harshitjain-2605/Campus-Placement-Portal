import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Compass,
  LayoutDashboard,
  Users,
  Building2,
  Briefcase,
  FileText,
  PieChart,
  FileCheck,
  Bell,
  Settings,
  LogOut,
  ChevronRight,
  Menu,
  X,
  Shield,
  Search,
  Plus
} from 'lucide-react';
import { ThemeToggle } from '../common/ThemeToggle';

interface AdminLayoutProps {
  children: React.ReactNode;
  activeRoute: string;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({ children, activeRoute }) => {
  const { navigateTo, logout, unreadNotifsCount } = useApp();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchVal, setSearchVal] = useState('');

  const menuItems = [
    { label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" />, route: '/admin/dashboard' },
    { label: 'Students Roster', icon: <Users className="w-4 h-4" />, route: '/admin/students' },
    { label: 'Corporate Partners', icon: <Building2 className="w-4 h-4" />, route: '/admin/companies' },
    { label: 'Job Postings', icon: <Briefcase className="w-4 h-4" />, route: '/admin/jobs' },
    { label: 'All Applications', icon: <FileCheck className="w-4 h-4" />, route: '/admin/applications' },
    { label: 'Placement Analytics', icon: <PieChart className="w-4 h-4" />, route: '/admin/analytics' },
    { label: 'Reports & Export', icon: <FileText className="w-4 h-4" />, route: '/admin/reports' },
    { label: 'Broadcasts', icon: <Bell className="w-4 h-4" />, route: '/admin/notifications' },
    { label: 'Settings', icon: <Settings className="w-4 h-4" />, route: '/admin/settings' },
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchVal.trim()) {
      navigateTo('/admin/students');
    }
  };

  const getBreadcrumb = () => {
    if (activeRoute.includes('/admin/students/')) return 'Students / Candidate Dossier';
    if (activeRoute.includes('/admin/companies/')) return 'Companies / Corporate Details';
    if (activeRoute.includes('/admin/jobs/create')) return 'Job Drives / Publish Drive';
    if (activeRoute.includes('/admin/jobs/') && activeRoute.includes('/applicants')) return 'Job Drives / Candidate Cohort';
    if (activeRoute.includes('/admin/jobs/')) return 'Job Drives / Drive Details';
    const current = menuItems.find((m) => m.route === activeRoute);
    return current ? current.label : 'Placement Directorate';
  };

  return (
    <div className="min-h-screen bg-bg text-text flex flex-col md:flex-row transition-colors duration-200">
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/60 md:hidden backdrop-blur-sm"
        />
      )}

      {/* Admin Sidebar Navigation */}
      <aside
        className={`fixed md:sticky top-0 left-0 z-50 h-screen w-64 bg-surface text-text flex flex-col justify-between border-r border-border transition-all duration-200 ease-in-out ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-5 border-b border-border flex items-center justify-between">
            <div
              onClick={() => navigateTo('/admin/dashboard')}
              className="flex items-center gap-2.5 cursor-pointer group"
            >
              <div className="w-9 h-9 rounded-xl bg-surface-alt border border-border flex items-center justify-center text-primary shadow-xs">
                <Shield className="w-5 h-5 text-primary" />
              </div>
              <div>
                <span className="font-extrabold text-base tracking-tight text-text block leading-none">Career Connect</span>
                <span className="text-[10px] text-primary font-bold uppercase tracking-wider">Placement Directorate</span>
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

          {/* Nav links */}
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
                </button>
              );
            })}
          </nav>

          {/* Quick Publish Drive Action */}
          <div className="p-3">
            <button
              onClick={() => {
                setSidebarOpen(false);
                navigateTo('/admin/jobs/create');
              }}
              className="btn-primary w-full text-xs py-2.5"
            >
              <Plus className="w-4 h-4" />
              <span>Publish Job Drive</span>
            </button>
          </div>

          {/* Admin Profile Footer */}
          <div className="p-4 border-t border-border bg-surface-alt space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-primary text-white font-extrabold text-xs flex items-center justify-center shrink-0 border border-primary/30">
                PS
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-xs font-bold text-text truncate">Dr. Priya Sharma</div>
                <div className="text-[11px] text-text-muted truncate">Director &amp; Dean of Placements</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => navigateTo('/')}
                className="btn-secondary py-2 px-2 text-xs"
                title="View Public Website"
              >
                <span>Public Site</span>
              </button>
              <button
                onClick={() => logout()}
                className="py-2 px-2 rounded-xl bg-surface hover:bg-danger/10 text-text hover:text-danger text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors border border-border"
              >
                <LogOut className="w-3.5 h-3.5 text-danger" />
                <span>Log Out</span>
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header Bar */}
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
              <span className="cursor-pointer hover:text-text" onClick={() => navigateTo('/admin/dashboard')}>
                Admin Directorate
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
                placeholder="Search students, companies..."
                value={searchVal}
                onChange={(e) => setSearchVal(e.target.value)}
                className="input-themed w-full pl-8 pr-3 py-1.5 text-xs text-text"
              />
            </form>

            {/* Dark/Light Theme Toggle */}
            <ThemeToggle />

            <button
              onClick={() => navigateTo('/admin/notifications')}
              className="relative p-2 rounded-xl text-text-muted hover:text-text hover:bg-surface-alt transition-colors"
              aria-label="Notifications"
            >
              <Bell className="w-5 h-5" />
              {unreadNotifsCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-primary" />
              )}
            </button>

            <span className="hidden sm:inline-flex items-center gap-1.5 bg-primary/10 text-primary text-[11px] font-bold px-3 py-1 rounded-full border border-primary/20">
              <Shield className="w-3.5 h-3.5 text-primary" />
              <span>Directorate</span>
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
