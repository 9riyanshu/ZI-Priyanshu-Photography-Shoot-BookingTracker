import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface ThemeToggleProps {
  className?: string;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ className = '' }) => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      onClick={toggleTheme}
      type="button"
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      className={`relative inline-flex items-center justify-center p-2 rounded-xl transition-all duration-300 cursor-pointer border active:scale-95 ${
        isDark
          ? 'bg-slate-800/90 text-amber-300 border-slate-700/90 hover:bg-slate-700 hover:border-slate-600 shadow-xs'
          : 'bg-white/90 text-slate-700 border-slate-200/90 hover:bg-slate-100 hover:text-slate-900 shadow-2xs'
      } ${className}`}
    >
      <div className="relative w-4 h-4 flex items-center justify-center">
        {isDark ? (
          <Moon className="w-4 h-4 text-amber-300 transition-transform duration-300" />
        ) : (
          <Sun className="w-4 h-4 text-amber-500 transition-transform duration-300" />
        )}
      </div>
    </button>
  );
};
