import { motion, useInView } from 'framer-motion';
import { useTheme } from '../theme/ThemeProvider';
import { useRef, useState, useEffect } from 'react';

export default function AIVideoSection() {
  const { theme } = useTheme();
  const isDark = theme.tone === 'dark' || theme.tone === 'semi-dark';
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.3, margin: "0px 0px -150px 0px" });
  const [shouldAnimate, setShouldAnimate] = useState(false);
  const [hasBeenAnimated, setHasBeenAnimated] = useState(false);

  useEffect(() => {
    if (isInView && !hasBeenAnimated) {
      // First time entering viewport - trigger animation
      setShouldAnimate(true);
      setHasBeenAnimated(true);
    } else if (!isInView && hasBeenAnimated) {
      // When leaving viewport, keep it visible for a bit, then reset
      // This prevents shaking while scrolling past
      const timer = setTimeout(() => {
        setShouldAnimate(false);
        setHasBeenAnimated(false);
      }, 600);
      return () => clearTimeout(timer);
    } else if (isInView && hasBeenAnimated) {
      // If already animated and back in view, keep it visible
      setShouldAnimate(true);
    }
  }, [isInView, hasBeenAnimated]);

  const sectionBg = (() => {
    switch (theme.id) {
      case 'neo':
      case 'cyber':
        return 'bg-gradient-to-b from-[#050210] via-[#060712] to-[#050210]';
      case 'aurora':
        return 'bg-gradient-to-b from-[#f2f4ff] via-[#e8ecff] to-white';
      case 'gradient':
        return 'bg-gradient-to-b from-[#eaf3ff] via-[#f3f5ff] to-white';
      case 'lumina':
        return 'bg-gradient-to-b from-[#f8fafc] via-[#eef2ff] to-white';
      case 'professional':
        return 'bg-gradient-to-b from-white via-slate-50 to-white';
      default:
        return 'bg-gradient-to-b from-gray-900 via-black to-gray-900';
    }
  })();

  const glowGradient = (() => {
    switch (theme.id) {
      case 'neo':
        return 'from-cyan-500/45 via-purple-500/45 to-indigo-500/45';
      case 'cyber':
        return 'from-cyan-400/45 via-fuchsia-500/45 to-blue-500/45';
      case 'aurora':
        return 'from-indigo-400/35 via-sky-300/35 to-purple-300/35';
      case 'gradient':
        return 'from-sky-300/45 via-emerald-300/45 to-indigo-300/45';
      case 'lumina':
        return 'from-slate-200/60 via-sky-200/60 to-indigo-200/60';
      case 'professional':
        return 'from-blue-200/40 via-indigo-200/40 to-blue-300/40';
      default:
        return 'from-cyan-500/40 via-purple-500/40 to-indigo-500/40';
    }
  })();

  const borderColor = isDark ? 'border-white/10' : 'border-slate-200/80';
  const shadowColor = isDark
    ? 'shadow-[0_35px_120px_-25px_rgba(79,70,229,0.45)]'
    : 'shadow-[0_40px_120px_-30px_rgba(129,140,248,0.25)]';

  return (
    <section className={`py-20 px-6 ${sectionBg} overflow-hidden`}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 100 }}
          animate={shouldAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 100 }}
          transition={{ 
            duration: 0.8, 
            ease: [0.16, 1, 0.3, 1]
          }}
          className="relative group will-change-transform"
          style={{ transform: 'translateZ(0)' }}
        >
          {/* Glow background - static, no animation to prevent conflicts */}
          <div
            className={`absolute -inset-0.5 rounded-[2rem] bg-gradient-to-r ${glowGradient} blur-xl opacity-60 group-hover:opacity-85 group-hover:animate-pulse transition-opacity duration-500`}
          />

          {/* Dark Navy Blue Glow on Hover */}
          <div className="absolute -inset-1 rounded-[1.5rem] bg-gradient-to-r from-blue-900/0 via-indigo-900/0 to-blue-900/0 group-hover:from-blue-900/30 group-hover:via-indigo-900/40 group-hover:to-blue-900/30 blur-2xl transition-all duration-500 pointer-events-none z-0" />
          
          <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className={`relative rounded-[1.5rem] overflow-hidden ${shadowColor} ${borderColor} z-10 will-change-transform`}
            style={{ transform: 'translateZ(0)' }}
          >
            <video
              className="w-full h-full object-cover aspect-video"
              src="/Ai3.mp4"
              autoPlay
              loop
              muted
              playsInline
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
