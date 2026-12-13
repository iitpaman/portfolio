import { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';

/**
 * Subtle cursor-following radial glow for non-touch desktop screens.
 * Disabled on touch devices and when prefers-reduced-motion is active.
 */
export default function CursorGlow() {
  const { isTouch, prefersReducedMotion } = useDeviceCapabilities();
  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);

  const springX = useSpring(mouseX, { stiffness: 160, damping: 24 });
  const springY = useSpring(mouseY, { stiffness: 160, damping: 24 });

  useEffect(() => {
    if (isTouch || prefersReducedMotion) return;

    const handleMove = (e) => {
      mouseX.set(e.clientX - 220);
      mouseY.set(e.clientY - 220);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, [isTouch, prefersReducedMotion, mouseX, mouseY]);

  if (isTouch || prefersReducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: springX, y: springY }}
      className="pointer-events-none fixed top-0 left-0 z-10 h-[440px] w-[440px] rounded-full opacity-35 dark:opacity-25 blur-3xl bg-[radial-gradient(circle,rgba(59,130,246,0.28)_0%,rgba(139,92,246,0.2)_45%,rgba(6,182,212,0.08)_70%,transparent_100%)]"
    />
  );
}
