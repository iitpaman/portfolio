import { motion } from 'framer-motion';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';

/**
 * Reusable Framer Motion viewport reveal wrapper.
 * Animates once on entry and falls back to opacity-only fade under reduced motion.
 */
export default function Reveal({ children, className = '', delay = 0, yOffset = 20 }) {
  const { prefersReducedMotion } = useDeviceCapabilities();

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: yOffset }}
      whileInView={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.55,
        delay: delay / 1000,
        ease: 'easeOut',
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
