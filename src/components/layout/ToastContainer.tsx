import React from 'react';
import { useApp } from '../../context/AppContext';
import { CheckCircle2, Info, AlertTriangle, Sparkles, X, AlertOctagon } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => {
        let icon = <Info className="w-5 h-5 text-info shrink-0" />;
        let borderClass = 'border-info/30 bg-surface text-text';
        let badgeText = 'Notice';
        let badgeColor = 'bg-info/10 text-info';

        if (toast.type === 'success') {
          icon = <CheckCircle2 className="w-5 h-5 text-success shrink-0" />;
          borderClass = 'border-success/30 bg-surface text-text';
          badgeText = 'Success';
          badgeColor = 'bg-success/10 text-success';
        } else if (toast.type === 'warning') {
          icon = <AlertTriangle className="w-5 h-5 text-warning shrink-0" />;
          borderClass = 'border-warning/30 bg-surface text-text';
          badgeText = 'Attention';
          badgeColor = 'bg-warning/10 text-warning';
        } else if (toast.type === 'danger') {
          icon = <AlertOctagon className="w-5 h-5 text-danger shrink-0" />;
          borderClass = 'border-danger/30 bg-surface text-text';
          badgeText = 'Error';
          badgeColor = 'bg-danger/10 text-danger';
        } else if (toast.type === 'prototype') {
          icon = <Sparkles className="w-5 h-5 text-primary shrink-0" />;
          borderClass = 'border-primary/40 bg-surface text-text';
          badgeText = 'System';
          badgeColor = 'bg-primary/10 text-primary';
        }

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto rounded-2xl p-4 shadow-elevated border ${borderClass} flex items-start gap-3 transition-all animate-in slide-in-from-bottom-3 duration-200`}
          >
            {icon}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5 mb-1">
                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md ${badgeColor}`}>
                  {badgeText}
                </span>
                <h4 className="text-xs font-bold truncate text-text">
                  {toast.title}
                </h4>
              </div>
              <p className="text-xs leading-relaxed text-text-muted">
                {toast.message}
              </p>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="p-1 rounded-md text-text-muted hover:text-text hover:bg-surface-alt transition-colors"
              aria-label="Dismiss notification"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default ToastContainer;
