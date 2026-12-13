import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';

/**
 * Infinite horizontal marquee row that pauses on hover.
 * Falls back to a wrapped static flex grid when prefers-reduced-motion is enabled.
 */
export default function Marquee({ items, direction = 'left', renderItem }) {
  const { prefersReducedMotion } = useDeviceCapabilities();

  if (prefersReducedMotion) {
    return (
      <div className="flex flex-wrap items-center justify-center gap-3 py-1">
        {items.map((item, idx) => (
          <div key={`${item.name || item}-${idx}`}>{renderItem(item)}</div>
        ))}
      </div>
    );
  }

  const animClass = direction === 'right' ? 'animate-marquee-right' : 'animate-marquee-left';

  return (
    <div
      className="marquee-track relative overflow-hidden py-1"
      style={{
        maskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
        WebkitMaskImage:
          'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
      }}
    >
      <div className={`marquee-content flex w-max gap-3 ${animClass}`}>
        {[...items, ...items].map((item, idx) => (
          <div key={`${item.name || item}-${idx}`} className="shrink-0">
            {renderItem(item)}
          </div>
        ))}
      </div>
    </div>
  );
}
