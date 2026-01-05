import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export type ThemeId = 'neo' | 'aurora' | 'cyber' | 'gradient' | 'lumina' | 'professional';

export type ThemeConfig = {
  id: ThemeId;
  name: string;
  description: string;
  tone: 'dark' | 'semi-dark' | 'light';
  rootClass: string;
  overlayGradient: string;
  nav: {
    transparent: string;
    scrolled: string;
    linkClasses: string;
  };
  sectionBackground: string;
  card: {
    base: string;
    hover: string;
  };
  button: {
    base: string;
    hover: string;
  };
  accentGradient: string;
  particles: {
    colors: string[];
  };
};

const THEME_CONFIGS: Record<ThemeId, ThemeConfig> = {
  neo: {
    id: 'neo',
    name: 'Neo-Tech Glow',
    description: 'Deep navy with neon cyan and violet glows',
    tone: 'dark',
    rootClass: 'bg-[#030011] text-white',
    overlayGradient: 'from-blue-500/20 via-purple-500/10 to-cyan-500/5',
    nav: {
      transparent: 'bg-transparent text-white',
      scrolled: 'bg-slate-900/90 backdrop-blur-xl shadow-lg shadow-cyan-400/10 text-white',
      linkClasses: 'text-gray-300 hover:text-cyan-300',
    },
    sectionBackground: 'bg-white/5',
    card: {
      base: 'glass-card border-white/10 hover:border-cyan-400/40 shadow-card-glow',
      hover: 'hover:shadow-[0_0_25px_rgba(34,211,238,0.45)]',
    },
    button: {
      base: 'px-6 py-3 bg-transparent border border-cyan-400/80 text-cyan-200 rounded-xl transition-all duration-300 hover:shadow-[0_0_20px_#22d3ee]',
      hover: 'hover:bg-cyan-400/10',
    },
    accentGradient: 'from-blue-500 via-cyan-400 to-purple-500',
    particles: {
      colors: ['#3b82f6', '#22d3ee', '#a855f7'],
    },
  },
  aurora: {
    id: 'aurora',
    name: 'Aurora Flow',
    description: 'Soft aurora gradients with deep indigo accents',
    tone: 'light',
    rootClass: 'bg-gradient-to-br from-slate-100 via-blue-50 to-purple-100 text-slate-900',
    overlayGradient: 'from-indigo-500/20 via-rose-400/10 to-teal-400/10',
    nav: {
      transparent: 'bg-transparent text-slate-900',
      scrolled: 'bg-white/80 backdrop-blur-xl shadow-lg shadow-indigo-400/10 text-slate-900',
      linkClasses: 'text-slate-600 hover:text-indigo-500',
    },
    sectionBackground: 'bg-white/70',
    card: {
      base: 'glass-card-light border-white/40 hover:border-indigo-400/40 shadow-lg shadow-indigo-400/15',
      hover: 'hover:shadow-[0_0_25px_rgba(129,140,248,0.35)]',
    },
    button: {
      base: 'px-6 py-3 bg-white/80 border border-indigo-400/80 text-indigo-600 rounded-xl transition-all duration-300 hover:shadow-[0_0_20px_rgba(129,140,248,0.45)]',
      hover: 'hover:bg-indigo-100/60',
    },
    accentGradient: 'from-indigo-500 via-purple-400 to-sky-400',
    particles: {
      colors: ['#6366f1', '#ec4899', '#0ea5e9'],
    },
  },
  cyber: {
    id: 'cyber',
    name: 'CyberGlass Prism',
    description: 'Graphite glass panels with neon cyan-magenta edges',
    tone: 'semi-dark',
    rootClass: 'bg-[#1a1b26] text-slate-100',
    overlayGradient: 'from-cyan-500/15 via-fuchsia-500/10 to-blue-500/10',
    nav: {
      transparent: 'bg-transparent text-slate-100',
      scrolled: 'bg-[#141522]/95 backdrop-blur-xl shadow-lg shadow-cyan-400/15 text-slate-100',
      linkClasses: 'text-slate-200 hover:text-cyan-300',
    },
    sectionBackground: 'bg-white/5',
    card: {
      base: 'glass-card border-white/10 hover:border-cyan-300/40 shadow-[0_0_30px_rgba(56,189,248,0.18)]',
      hover: 'hover:shadow-[0_0_35px_rgba(236,72,153,0.25)]',
    },
    button: {
      base: 'px-6 py-3 bg-transparent border border-cyan-300/80 text-cyan-200 rounded-xl transition-all duration-300 hover:shadow-[0_0_26px_rgba(34,211,238,0.45)]',
      hover: 'hover:bg-cyan-400/15',
    },
    accentGradient: 'from-cyan-400 via-fuchsia-500 to-blue-500',
    particles: {
      colors: ['#22d3ee', '#a855f7', '#67e8f9'],
    },
  },
  gradient: {
    id: 'gradient',
    name: 'Gradient Flow AI',
    description: 'Pastel flowing gradients with gentle motion',
    tone: 'light',
    rootClass: 'bg-gradient-to-br from-[#eef5ff] via-[#e8f7ff] to-[#f3e8ff] text-slate-900',
    overlayGradient: 'from-sky-300/30 via-teal-200/20 to-indigo-200/20',
    nav: {
      transparent: 'bg-transparent text-slate-900',
      scrolled: 'bg-white/85 backdrop-blur-xl shadow-lg shadow-sky-200/50 text-slate-900',
      linkClasses: 'text-slate-600 hover:text-sky-500',
    },
    sectionBackground: 'bg-white/65',
    card: {
      base: 'glass-card-light border-white/50 hover:border-sky-300/60 shadow-lg shadow-sky-200/40',
      hover: 'hover:shadow-[0_0_28px_rgba(14,165,233,0.35)]',
    },
    button: {
      base: 'px-6 py-3 bg-white border border-sky-300 text-sky-600 rounded-xl transition-all duration-300 hover:shadow-[0_0_24px_rgba(14,165,233,0.35)]',
      hover: 'hover:bg-sky-100/60',
    },
    accentGradient: 'from-sky-400 via-teal-400 to-indigo-400',
    particles: {
      colors: ['#38bdf8', '#22d3ee', '#a855f7'],
    },
  },
  lumina: {
    id: 'lumina',
    name: 'Lumina Pulse',
    description: 'Silver-white shimmer with frosted glass panels',
    tone: 'light',
    rootClass: 'bg-gradient-to-br from-[#f8fafc] via-[#eef2ff] to-[#f3f4f6] text-slate-900',
    overlayGradient: 'from-white/50 via-slate-200/30 to-slate-100/20',
    nav: {
      transparent: 'bg-transparent text-slate-900',
      scrolled: 'bg-white/75 backdrop-blur-2xl shadow-lg shadow-slate-200/60 text-slate-900',
      linkClasses: 'text-slate-600 hover:text-indigo-500',
    },
    sectionBackground: 'bg-white/70',
    card: {
      base: 'glass-card-light border-white/60 hover:border-slate-300/70 shadow-[0_20px_40px_rgba(148,163,184,0.25)]',
      hover: 'hover:shadow-[0_0_26px_rgba(148,163,184,0.35)]',
    },
    button: {
      base: 'px-6 py-3 bg-gradient-to-r from-white to-slate-100 border border-slate-300 text-slate-700 rounded-xl transition-all duration-300 hover:shadow-[0_0_22px_rgba(148,163,184,0.35)]',
      hover: 'hover:bg-white/90',
    },
    accentGradient: 'from-slate-400 via-sky-400 to-purple-400',
    particles: {
      colors: ['#94a3b8', '#818cf8', '#38bdf8'],
    },
  },
  professional: {
    id: 'professional',
    name: 'Professional',
    description: 'Clean, modern enterprise design with sophisticated dark accents',
    tone: 'light',
    rootClass: 'bg-white text-slate-900',
    overlayGradient: 'from-slate-100/50 via-blue-50/30 to-white/20',
    nav: {
      transparent: 'bg-white/95 backdrop-blur-sm border-b border-slate-100 text-slate-900',
      scrolled: 'bg-white/98 backdrop-blur-md shadow-md border-b border-slate-200 text-slate-900',
      linkClasses: 'text-slate-700 hover:text-blue-600 font-medium',
    },
    sectionBackground: 'bg-gradient-to-b from-white to-slate-50/50',
    card: {
      base: 'bg-white border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300',
      hover: 'hover:shadow-lg hover:border-blue-200',
    },
    button: {
      base: 'px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-lg transition-all duration-300 shadow-sm hover:shadow-md',
      hover: 'hover:from-blue-700 hover:to-blue-800',
    },
    accentGradient: 'from-blue-600 to-indigo-600',
    particles: {
      colors: ['#e2e8f0', '#dbeafe', '#e0e7ff'],
    },
  },
};

type ThemeContextValue = {
  theme: ThemeConfig;
  setTheme: (themeId: ThemeId) => void;
  themes: ThemeConfig[];
};

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

const THEME_STORAGE_KEY = 'infrability-theme';

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [themeId, setThemeId] = useState<ThemeId>('professional');

  useEffect(() => {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY) as ThemeId | null;
    if (stored && THEME_CONFIGS[stored]) {
      setThemeId(stored);
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(THEME_STORAGE_KEY, themeId);
    document.body.dataset.theme = themeId;
  }, [themeId]);

  const value = useMemo(
    () => ({
      theme: THEME_CONFIGS[themeId],
      setTheme: setThemeId,
      themes: Object.values(THEME_CONFIGS),
    }),
    [themeId]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used inside ThemeProvider');
  }
  return ctx;
}

