import { motion, useScroll, useSpring } from 'framer-motion';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';

/**
 * Fixed top scroll-progress bar driven by page scroll position.
 */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const { prefersReducedMotion } = useDeviceCapabilities();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: prefersReducedMotion ? scrollYProgress : scaleX }}
      className="fixed top-0 left-0 right-0 h-[3px] origin-left z-[60] bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-400 pointer-events-none"
    />
  );
}
