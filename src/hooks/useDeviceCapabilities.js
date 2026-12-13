import { useEffect, useState } from 'react';

/**
 * Detects touch devices (coarse pointer) and reduced-motion preferences
 * so heavy pointer/motion effects stay cleanly disabled when appropriate.
 */
export function useDeviceCapabilities() {
  const [isTouch, setIsTouch] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const touchQuery = window.matchMedia('(pointer: coarse)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const updateTouch = () => {
      setIsTouch(touchQuery.matches || navigator.maxTouchPoints > 0);
    };
    const updateMotion = () => {
      setPrefersReducedMotion(motionQuery.matches);
    };

    updateTouch();
    updateMotion();

    touchQuery.addEventListener('change', updateTouch);
    motionQuery.addEventListener('change', updateMotion);

    return () => {
      touchQuery.removeEventListener('change', updateTouch);
      motionQuery.removeEventListener('change', updateMotion);
    };
  }, []);

  return { isTouch, prefersReducedMotion };
}
