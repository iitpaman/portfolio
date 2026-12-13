import { motion } from 'framer-motion';
import { Award, BadgeCheck } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';
import SectionHeading from './SectionHeading';

/**
 * Certifications section with staggered reveal, hover lift,
 * and animated gradient border sheen.
 */
export default function Certifications() {
  const { prefersReducedMotion } = useDeviceCapabilities();

  return (
    <section id="certifications" className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Credentials"
          title="Certifications & Achievements"
          subtitle="Continuous learning across Python, Data Science, Computer Science, and leadership."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.div
              key={cert.title}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: 'easeOut' }}
            >
              <div className="glass-card gradient-border-hover rounded-2xl p-5 h-full flex items-start gap-4 hover:-translate-y-1 hover:shadow-lg hover:shadow-indigo-500/10 transition-all duration-300">
                <div className="h-10 w-10 shrink-0 rounded-xl bg-indigo-500/10 dark:bg-violet-500/15 text-indigo-600 dark:text-violet-400 flex items-center justify-center">
                  <Award className="w-5 h-5" />
                </div>
                <div className="space-y-1.5">
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                    <BadgeCheck className="w-3.5 h-3.5" />
                    {cert.category}
                  </span>
                  <h3 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white leading-snug">
                    {cert.title}
                  </h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
