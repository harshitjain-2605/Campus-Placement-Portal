import React from 'react';
import { useApp } from '../../context/AppContext';
import { UserRole } from '../../types';
import { ShieldAlert, ArrowRight, Lock, GraduationCap } from 'lucide-react';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles: UserRole[];
  redirectRoute?: string;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  allowedRoles,
  redirectRoute = '/login'
}) => {
  const { currentRole, navigateTo } = useApp();

  if (!allowedRoles.includes(currentRole)) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center p-4">
        <div className="card-themed max-w-md w-full p-8 text-center space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-warning/10 text-warning mx-auto flex items-center justify-center border border-warning/20 shadow-xs">
            <Lock className="w-8 h-8 text-warning" />
          </div>

          <div className="space-y-2">
            <span className="text-[11px] font-black uppercase tracking-wider text-warning bg-warning/10 px-3 py-1 rounded-full border border-warning/20">
              Access Restricted
            </span>
            <h2 className="text-2xl font-black text-text">
              Authentication Required
            </h2>
            <p className="text-xs text-text-muted leading-relaxed">
              {allowedRoles.includes('admin')
                ? 'This area requires Placement Dean & Directorate administrative credentials.'
                : 'Please sign in with your verified student account to access this page.'}
            </p>
          </div>

          <div className="space-y-3 pt-2">
            <button
              onClick={() => navigateTo('/login')}
              className="btn-primary w-full text-xs py-3"
            >
              <span>Go to Campus Portal Login</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => navigateTo('/')}
              className="btn-secondary w-full text-xs py-2.5"
            >
              Back to Public Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};

export default ProtectedRoute;
