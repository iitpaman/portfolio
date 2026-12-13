import { useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';

/**
 * Circular profile avatar with automatic fallback to monogram initials.
 */
export default function ProfileAvatar({
  className = 'h-9 w-9',
  textClassName = 'text-sm',
  ringClassName = 'p-[2px] bg-gradient-to-tr from-blue-500 via-indigo-500 to-violet-500 shadow-[0_0_24px_rgba(99,102,241,0.4)]',
  width = 36,
  height = 36,
  loading = 'eager',
  alt = 'Aman Singh Rajput, Computer Science and Data Science student at IIT Patna',
}) {
  const [imgError, setImgError] = useState(false);

  if (!imgError && PERSONAL_INFO.profileImage) {
    return (
      <span
        className={`inline-flex shrink-0 rounded-full overflow-hidden ${ringClassName} ${className}`}
      >
        <img
          src={PERSONAL_INFO.profileImage}
          alt={alt}
          width={width}
          height={height}
          loading={loading}
          onError={() => setImgError(true)}
          className="h-full w-full rounded-full object-cover object-top"
        />
      </span>
    );
  }

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full bg-gradient-to-tr from-blue-500 via-indigo-500 to-violet-500 text-white font-display font-bold shadow-[0_0_24px_rgba(99,102,241,0.4)] ${textClassName} ${className}`}
    >
      {PERSONAL_INFO.initials}
    </span>
  );
}
