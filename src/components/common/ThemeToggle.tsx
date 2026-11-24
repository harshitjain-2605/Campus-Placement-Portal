import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface ThemeToggleProps {
  className?: string;
  showLabel?: boolean;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ className = '', showLabel = false }) => {
  const { theme, toggleTheme } = useApp();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      className={`inline-flex items-center gap-2 p-2 rounded-xl border border-border bg-surface hover:bg-surface-alt text-text transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface cursor-pointer ${className}`}
    >
      {isDark ? (
        <>
          <Sun className="w-4 h-4 text-warning animate-in spin-in-180 duration-200" />
          {showLabel && <span className="text-xs font-semibold">Light Mode</span>}
        </>
      ) : (
        <>
          <Moon className="w-4 h-4 text-primary animate-in spin-in-180 duration-200" />
          {showLabel && <span className="text-xs font-semibold">Dark Mode</span>}
        </>
      )}
    </button>
  );
};

export default ThemeToggle;
