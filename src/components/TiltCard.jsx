import { useRef, useState } from 'react';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';

/**
 * Interactive card wrapper with subtle 3D tilt (<= 6 deg) and cursor spotlight glow.
 * Automatically disables tilt and spotlight on touch devices or reduced motion.
 */
export default function TiltCard({ children, className = '', maxTilt = 6 }) {
  const cardRef = useRef(null);
  const { isTouch, prefersReducedMotion } = useDeviceCapabilities();
  const [style, setStyle] = useState({
    transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg)',
    spotX: '50%',
    spotY: '50%',
    hovered: false,
  });

  const interactive = !isTouch && !prefersReducedMotion;

  const handleMouseMove = (e) => {
    if (!interactive || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((centerY - y) / centerY) * maxTilt;
    const rotateY = ((x - centerX) / centerX) * maxTilt;

    setStyle({
      transform: `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`,
      spotX: `${((x / rect.width) * 100).toFixed(1)}%`,
      spotY: `${((y / rect.height) * 100).toFixed(1)}%`,
      hovered: true,
    });
  };

  const handleMouseLeave = () => {
    if (!interactive) return;
    setStyle((prev) => ({
      ...prev,
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg)',
      hovered: false,
    }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: interactive ? style.transform : undefined,
        transition: style.hovered ? 'transform 120ms ease-out' : 'transform 350ms ease-out',
      }}
      className={`relative ${className}`}
    >
      {/* Spotlight radial highlight following cursor inside the card */}
      {interactive && (
        <div
          aria-hidden="true"
          style={{
            opacity: style.hovered ? 1 : 0,
            background: `radial-gradient(380px circle at ${style.spotX} ${style.spotY}, rgba(99, 102, 241, 0.16), rgba(6, 182, 212, 0.06) 45%, transparent 75%)`,
          }}
          className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300 z-10"
        />
      )}
      {children}
    </div>
  );
}
