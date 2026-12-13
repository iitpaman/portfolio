import { motion } from 'framer-motion';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';
import Reveal from './Reveal';

/**
 * Standardized section heading highlighting the key word in gradient text
 * with an animated gradient underline that draws in when scrolled into view.
 */
export default function SectionHeading({ eyebrow, title, subtitle }) {
  const { prefersReducedMotion } = useDeviceCapabilities();
  const words = title.trim().split(/\s+/);
  const lastWord = words.pop();
  const prefix = words.join(' ');

  return (
    <Reveal className="mb-12 text-center">
      {eyebrow && (
        <span className="inline-block px-3 py-1 mb-3 text-xs font-semibold tracking-wider uppercase rounded-full bg-blue-500/10 text-blue-700 dark:text-blue-300 border border-blue-500/25">
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
        {prefix ? `${prefix} ` : ''}
        <span className="gradient-text">{lastWord}</span>
      </h2>
      {subtitle && (
        <p className="mt-3 max-w-[65ch] mx-auto text-sm sm:text-base text-slate-600 dark:text-slate-400">
          {subtitle}
        </p>
      )}
      <motion.div
        initial={{ scaleX: prefersReducedMotion ? 1 : 0, opacity: prefersReducedMotion ? 1 : 0.4 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="mt-4 mx-auto h-1 w-20 origin-center rounded-full bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-400"
      />
    </Reveal>
  );
}
