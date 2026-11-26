import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <div className="fixed bottom-5 left-5 sm:bottom-6 sm:left-6 z-50">
      <button
        type="button"
        onClick={toggleTheme}
        role="switch"
        aria-checked={isDark}
        aria-label={`Switch to ${isDark ? 'day' : 'night'} theme`}
        className="flex items-center gap-1.5 px-3 py-2 rounded-full cursor-pointer bg-white/95 dark:bg-[#0E110F]/95 backdrop-blur-xl border border-black/15 dark:border-white/15 shadow-xl hover:border-[#47A24A] transition-all text-xs font-bold"
      >
        {isDark ? (
          <>
            <Sun className="w-4 h-4 text-amber-400" />
            <span className="text-[11px] uppercase tracking-wider">Day</span>
          </>
        ) : (
          <>
            <Moon className="w-4 h-4 text-neutral-800" />
            <span className="text-[11px] uppercase tracking-wider">Night</span>
          </>
        )}
      </button>
    </div>
  );
}
