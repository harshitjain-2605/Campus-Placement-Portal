import React from 'react';
import {
  FileText,
  CheckCircle2,
  Calendar,
  Video,
  Award,
  AlertCircle,
  XCircle,
  Clock,
  Sparkles
} from 'lucide-react';

export type BadgeStatusType =
  | 'Applied'
  | 'Under Review'
  | 'Shortlisted'
  | 'Assessment'
  | 'Interview'
  | 'Selected'
  | 'Offered'
  | 'Placed'
  | 'Deadline-soon'
  | 'Closing Soon'
  | 'Rejected'
  | 'Closed';

interface StatusBadgeProps {
  status: string;
  label?: string;
  className?: string;
  size?: 'sm' | 'md';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  label,
  className = '',
  size = 'md'
}) => {
  const normStatus = (status || '').toLowerCase().trim();

  let config = {
    colorVar: 'var(--badge-applied)',
    bgRgba: 'rgba(71, 85, 105, 0.12)',
    icon: <Clock className={size === 'sm' ? 'w-3 h-3' : 'w-3.5 h-3.5'} />,
    displayLabel: label || status || 'Applied'
  };

  if (normStatus === 'applied' || normStatus === 'under review') {
    config = {
      colorVar: 'var(--badge-applied)',
      bgRgba: 'rgba(71, 85, 105, 0.12)',
      icon: <FileText className={size === 'sm' ? 'w-3 h-3' : 'w-3.5 h-3.5'} />,
      displayLabel: label || (normStatus === 'under review' ? 'Under Review' : 'Applied')
    };
  } else if (normStatus === 'shortlisted' || normStatus === 'screened') {
    config = {
      colorVar: 'var(--badge-shortlisted)',
      bgRgba: 'rgba(3, 105, 161, 0.12)',
      icon: <CheckCircle2 className={size === 'sm' ? 'w-3 h-3' : 'w-3.5 h-3.5'} />,
      displayLabel: label || 'Shortlisted'
    };
  } else if (normStatus === 'interview' || normStatus === 'assessment') {
    config = {
      colorVar: 'var(--badge-interview)',
      bgRgba: 'rgba(109, 40, 217, 0.12)',
      icon: normStatus === 'interview'
        ? <Video className={size === 'sm' ? 'w-3 h-3' : 'w-3.5 h-3.5'} />
        : <Calendar className={size === 'sm' ? 'w-3 h-3' : 'w-3.5 h-3.5'} />,
      displayLabel: label || (normStatus === 'interview' ? 'Interview' : 'Assessment')
    };
  } else if (normStatus === 'selected' || normStatus === 'offered' || normStatus === 'placed') {
    config = {
      colorVar: 'var(--badge-offered)',
      bgRgba: 'rgba(21, 128, 61, 0.12)',
      icon: <Award className={size === 'sm' ? 'w-3 h-3' : 'w-3.5 h-3.5'} />,
      displayLabel: label || (normStatus === 'placed' ? 'Placed' : normStatus === 'offered' ? 'Offered' : 'Selected')
    };
  } else if (normStatus.includes('deadline') || normStatus.includes('closing') || normStatus.includes('soon')) {
    config = {
      colorVar: 'var(--badge-deadline)',
      bgRgba: 'rgba(180, 83, 9, 0.12)',
      icon: <AlertCircle className={size === 'sm' ? 'w-3 h-3' : 'w-3.5 h-3.5'} />,
      displayLabel: label || 'Closing Soon'
    };
  } else if (normStatus === 'rejected' || normStatus === 'closed') {
    config = {
      colorVar: 'var(--badge-rejected)',
      bgRgba: 'rgba(185, 28, 28, 0.12)',
      icon: <XCircle className={size === 'sm' ? 'w-3 h-3' : 'w-3.5 h-3.5'} />,
      displayLabel: label || (normStatus === 'closed' ? 'Closed' : 'Rejected')
    };
  }

  const sizeClasses = size === 'sm'
    ? 'text-[10px] px-2 py-0.5 gap-1 rounded-md'
    : 'text-xs px-2.5 py-1 gap-1.5 rounded-lg';

  return (
    <span
      className={`inline-flex items-center font-bold tracking-tight border transition-colors ${sizeClasses} ${className}`}
      style={{
        backgroundColor: config.bgRgba,
        color: config.colorVar,
        borderColor: config.colorVar
      }}
    >
      <span className="shrink-0">{config.icon}</span>
      <span>{config.displayLabel}</span>
    </span>
  );
};

export default StatusBadge;
