import { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';

/**
 * Subtle magnetic pull effect on hover for primary action buttons.
 * Disabled automatically on touch devices and reduced-motion preferences.
 */
export default function MagneticButton({ children, className = '', strength = 0.22 }) {
  const ref = useRef(null);
  const { isTouch, prefersReducedMotion } = useDeviceCapabilities();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20 });
  const springY = useSpring(y, { stiffness: 260, damping: 20 });

  const enabled = !isTouch && !prefersReducedMotion;

  const handleMouseMove = (e) => {
    if (!enabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={enabled ? { x: springX, y: springY } : undefined}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}
