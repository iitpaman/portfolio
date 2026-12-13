import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Briefcase, Calendar } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';
import SectionHeading from './SectionHeading';

/**
 * Experience section rendered as a scroll-linked vertical timeline.
 * Cards alternate slide-in from left/right on desktop and fade-up on mobile.
 */
export default function Experience() {
  const timelineRef = useRef(null);
  const { prefersReducedMotion } = useDeviceCapabilities();
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 78%', 'end 65%'],
  });
  const smoothScaleY = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section id="experience" className="py-16 md:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Career & Training"
          title="Experience"
          subtitle="Hands-on roles spanning AI operations, academic coordination, and drone R&D."
        />

        <div ref={timelineRef} className="relative pl-6 sm:pl-8 space-y-8">
          {/* Background track */}
          <div
            aria-hidden="true"
            className="absolute left-2.5 sm:left-3.5 top-2 bottom-2 w-0.5 bg-slate-200 dark:bg-slate-800 rounded-full"
          />

          {/* Scroll-linked gradient progress line */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: prefersReducedMotion ? scrollYProgress : smoothScaleY }}
            className="absolute left-2.5 sm:left-3.5 top-2 bottom-2 w-0.5 origin-top bg-gradient-to-b from-blue-500 via-violet-500 to-cyan-400 rounded-full"
          />

          {EXPERIENCES.map((exp, idx) => {
            const slideX = isDesktop && !prefersReducedMotion ? (idx % 2 === 0 ? -24 : 24) : 0;
            const slideY = !isDesktop && !prefersReducedMotion ? 18 : 0;

            return (
              <motion.div
                key={`${exp.organization}-${exp.role}`}
                initial={{ opacity: 0, x: slideX, y: slideY }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: 'easeOut' }}
                className="relative"
              >
                {/* Timeline node dot (pulsing for active role) */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[22px] sm:-left-[26px] top-6 h-4 w-4 rounded-full border-2 border-white dark:border-slate-950 ${
                    exp.current ? 'bg-emerald-500' : 'bg-violet-500'
                  }`}
                >
                  {exp.current && !prefersReducedMotion && (
                    <span className="absolute -inset-1 rounded-full bg-emerald-400/60 animate-ping" />
                  )}
                </span>

                <div className="glass-card gradient-border-hover rounded-2xl p-6 hover:-translate-y-0.5 transition-all">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                        {exp.role}
                      </h3>
                      <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 dark:text-violet-400 mt-0.5">
                        <Briefcase className="w-4 h-4" />
                        {exp.organization}
                      </p>
                    </div>

                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                      {exp.current && (
                        <span className="relative flex h-2 w-2" aria-hidden="true">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                        </span>
                      )}
                      <Calendar className="w-3.5 h-3.5 text-indigo-500" />
                      {exp.period}
                    </span>
                  </div>

                  <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-[70ch]">
                    {exp.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-indigo-500 shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
