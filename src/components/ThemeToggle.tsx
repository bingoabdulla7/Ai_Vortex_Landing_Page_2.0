import { motion } from 'framer-motion';
import { Palette } from 'lucide-react';
import { useState } from 'react';
import { ThemeId, useTheme } from '../theme/ThemeProvider';

export default function ThemeToggle() {
  const { theme, themes, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const isDark = theme.tone === 'dark' || theme.tone === 'semi-dark';

  const handleSelect = (id: ThemeId) => {
    setTheme(id);
    setOpen(false);
  };

  return (
    <div className="relative">
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen((prev) => !prev)}
        className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all duration-300 ${
          isDark
            ? 'border border-cyan-400/40 text-cyan-200 bg-white/5 hover:bg-cyan-500/10 hover:shadow-[0_0_18px_rgba(34,211,238,0.4)]'
            : 'border border-indigo-300/60 text-indigo-600 bg-white/70 hover:bg-indigo-100/60 hover:shadow-[0_0_18px_rgba(129,140,248,0.35)]'
        }`}
        aria-expanded={open}
        aria-haspopup="listbox"
      >
        <Palette className="w-4 h-4" />
        <span className="text-sm font-semibold">{theme.name}</span>
      </motion.button>

      {open && (
        <motion.ul
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          role="listbox"
          className={`absolute right-0 mt-3 w-56 rounded-2xl border backdrop-blur-lg overflow-hidden z-50 ${
            isDark
              ? 'border-white/10 bg-slate-900/80 shadow-neo-glow'
              : 'border-indigo-100 bg-white/90 shadow-lg shadow-indigo-400/15'
          }`}
        >
          {themes.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                className={`w-full text-left px-4 py-3 text-sm transition-colors ${
                  item.id === theme.id
                    ? isDark
                      ? 'bg-white/10 text-cyan-200'
                      : 'bg-indigo-100/60 text-indigo-600'
                    : isDark
                    ? 'text-gray-300 hover:bg-white/10'
                    : 'text-slate-600 hover:bg-indigo-100/40'
                }`}
                onClick={() => handleSelect(item.id)}
              >
                <div className="font-semibold">{item.name}</div>
                <div
                  className={`text-xs ${
                    isDark ? 'text-gray-400' : 'text-slate-500'
                  }`}
                >
                  {item.description}
                </div>
              </button>
            </li>
          ))}
        </motion.ul>
      )}
    </div>
  );
}

