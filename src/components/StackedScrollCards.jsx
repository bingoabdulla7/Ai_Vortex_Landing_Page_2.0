// components/StackedScrollCards.jsx
// Apple-style replacement sticky card scroll effect
// Each card slides up from below and replaces the previous one

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";

/**
 * StackedScrollCards Component
 * 
 * Creates a sticky scroll effect where cards replace each other sequentially.
 * 
 * @param {Object} props
 * @param {Array<JSX.Element>} props.cards - Array of JSX card elements to display
 * @param {number} props.slideDistance - Distance in pixels cards slide from below (default: 200)
 * @param {number} props.scaleStart - Initial scale value (default: 0.96)
 * @param {boolean} props.enableMobile - Enable sticky effect on mobile (default: false)
 */
export default function StackedScrollCards({ 
  cards, 
  slideDistance = 200,
  scaleStart = 0.88,
  enableMobile = false 
}) {
  const containerRef = useRef(null);
  // Initialize with mobile detection to prevent blank screen on mobile
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.innerWidth < 768;
    }
    return false;
  });

  // Detect mobile viewport
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Always call hooks (React rules) - ref will be attached in both mobile and desktop renders
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Separate scroll progress for first card expansion - starts earlier
  const { scrollYProgress: firstCardScrollProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "start start"],
  });

  // Mobile fallback: render normal stacked cards
  if (isMobile && !enableMobile) {
    return (
      <div ref={containerRef} className="w-full px-4 md:px-6 space-y-6 md:space-y-8">
        {cards.map((card, index) => (
          <div key={index} className="w-full">
            {card}
          </div>
        ))}
      </div>
    );
  }

  const total = cards.length;
  const segment = 1 / total;

  return (
    <div
      ref={containerRef}
      className="relative w-full"
      style={{ height: `${total * 100}vh` }}
    >
      <div className="sticky top-0 h-screen" style={{ zIndex: 1, pointerEvents: 'none' }}>
        {cards.map((card, index) => {
          const start = index * segment;
          const end = (index + 1) * segment;

          // Y position: slide from below (slideDistance px) to center (0)
          // Cards before their segment should be positioned lower (off-screen)
          // Only start sliding when their segment begins
          const y = useTransform(
            scrollYProgress,
            index === 0
              ? [0, end]
              : [0, start, end],
            index === 0
              ? [0, 0]
              : [slideDistance + 500, slideDistance + 500, 0]
          );

          // Scale: start smaller, expand as card slides up, reach full size when centered
          // Scale from scaleStart (0.96) to 1.0 as the card moves from bottom to center
          // First card expands while scrolling TO the section (before arriving)
          const scale = useTransform(
            index === 0
              ? firstCardScrollProgress
              : scrollYProgress,
            index === 0
              ? [0, 1]
              : [start, end],
            index === 0
              ? [scaleStart, 1]
              : [scaleStart, 1]
          );

          // Z-index: later cards appear on top
          const zIndex = index;

          return (
            <motion.div
              key={index}
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                x: "-50%",
                y: useTransform(y, (v) => `calc(-50% + ${v}px)`),
                opacity: 1,
                scale,
                zIndex,
                willChange: "transform",
                pointerEvents: "auto",
              }}
              className="w-full"
              transition={{
                ease: "easeOut",
                duration: 0.4,
              }}
            >
              {card}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
