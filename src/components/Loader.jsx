import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PERSONAL_INFO } from '../data/portfolioData';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';

/**
 * Short initial page-load emblem ("ASR" with animated gradient stroke).
 * Automatically dismisses within 800ms or immediately under reduced motion.
 */
export default function Loader() {
  const { prefersReducedMotion } = useDeviceCapabilities();
  const [visible, setVisible] = useState(() => !prefersReducedMotion);

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisible(false);
      return;
    }

    const timer = setTimeout(() => setVisible(false), 800);
    return () => clearTimeout(timer);
  }, [prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: 'easeOut' } }}
          className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-slate-950 text-white"
        >
          <div className="relative flex items-center justify-center h-24 w-24">
            <svg className="h-24 w-24 -rotate-90" viewBox="0 0 100 100">
              <defs>
                <linearGradient id="loader-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#3B82F6" />
                  <stop offset="55%" stopColor="#8B5CF6" />
                  <stop offset="100%" stopColor="#06B6D4" />
                </linearGradient>
              </defs>
              <circle
                cx="50"
                cy="50"
                r="44"
                fill="none"
                stroke="rgba(148,163,184,0.16)"
                strokeWidth="4"
              />
              <motion.circle
                cx="50"
                cy="50"
                r="44"
                fill="none"
                stroke="url(#loader-grad)"
                strokeWidth="4"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.65, ease: 'easeOut' }}
              />
            </svg>
            <motion.span
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="absolute font-display text-xl font-bold tracking-wider gradient-text"
            >
              {PERSONAL_INFO.initials}
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
