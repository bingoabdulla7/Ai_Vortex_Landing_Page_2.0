import { useId, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../theme/ThemeProvider';

function useAccentPalette(gradientStops: string[]) {
  return useMemo(() => {
    const [primary = '#22d3ee', mid = '#a855f7', secondary = '#6366f1'] = gradientStops;
    return { primary, mid, secondary };
  }, [gradientStops]);
}

export default function HeroWaveShowcase({ gradientStops }: { gradientStops: string[] }) {
  const { theme } = useTheme();
  const gradientId = useId();
  const palette = useAccentPalette(gradientStops);
  const isDark = theme.tone === 'dark' || theme.tone === 'semi-dark';

  const baseStroke = `url(#${gradientId})`;
  const overlayStroke = isDark ? `${palette.primary}` : `${palette.mid}`;

  const renderChapters = () => {
    const chapters = [
      { label: 'Analyze', x: 150, delay: 0.2 },
      { label: 'Predict', x: 360, delay: 0.6 },
      { label: 'Automate', x: 570, delay: 1 },
      { label: 'Scale', x: 780, delay: 1.4 },
    ];
    return (
      <g>
        {chapters.map((chapter) => (
          <motion.g
            key={chapter.label}
            initial={{ opacity: 0, translateY: 12 }}
            animate={{ opacity: [0, 1, 0], translateY: [12, -20, -32] }}
            transition={{ duration: 3.2, delay: chapter.delay, repeat: Infinity, repeatDelay: 1.2, ease: 'easeInOut' }}
          >
            <rect
              x={chapter.x - 60}
              y={40}
              width={120}
              height={40}
              rx={20}
              fill={isDark ? 'rgba(15, 23, 42, 0.65)' : 'rgba(255, 255, 255, 0.85)'}
              stroke={overlayStroke}
              strokeWidth={1.5}
            />
            <text
              x={chapter.x}
              y={65}
              textAnchor="middle"
              fill={isDark ? '#e2e8f0' : '#0f172a'}
              style={{ fontWeight: 600, fontSize: '14px', letterSpacing: '0.05em' }}
            >
              {chapter.label}
            </text>
          </motion.g>
        ))}
      </g>
    );
  };

  return (
    <div className="mt-20 flex flex-col items-center gap-4">
      <svg className="w-full max-w-4xl" viewBox="0 0 1000 200" role="presentation">
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={palette.primary} />
            <stop offset="45%" stopColor={palette.mid} />
            <stop offset="100%" stopColor={palette.secondary} />
          </linearGradient>
        </defs>

        <motion.path
          d="M0,100 Q250,50 500,100 T1000,100"
          fill="none"
          stroke={baseStroke}
          strokeWidth={3}
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: [0, 1, 1], opacity: [0, 1, 0.9] }}
          transition={{ duration: 2.6, repeat: Infinity, repeatDelay: 0.8, ease: 'easeInOut' }}
        />

        {renderChapters()}
      </svg>

      <div className="-mt-6 text-center text-sm font-medium text-slate-500">
        Each crest reveals a chapter in your AI transformation journey.
      </div>
    </div>
  );
}


