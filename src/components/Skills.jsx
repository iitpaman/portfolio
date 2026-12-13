import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BrainCircuit, Cpu, Sparkles, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';
import Marquee from './Marquee';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const CATEGORY_ICONS = [BrainCircuit, Cpu, Wrench];
const FILTER_OPTIONS = ['All', ...SKILL_CATEGORIES.map((group) => group.category)];
const ALL_SKILLS = SKILL_CATEGORIES.flatMap((group) => group.skills);
const MARQUEE_ROW_ONE = ALL_SKILLS.slice(0, Math.ceil(ALL_SKILLS.length / 2));
const MARQUEE_ROW_TWO = ALL_SKILLS.slice(Math.ceil(ALL_SKILLS.length / 2));

/**
 * Skills section with animated category filter pills, skill badges,
 * hover glow lifts, and a dual-row opposite-direction infinite marquee.
 */
export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('All');
  const { prefersReducedMotion } = useDeviceCapabilities();

  const visibleGroups =
    activeCategory === 'All'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((group) => group.category === activeCategory);

  return (
    <section
      id="skills"
      className="py-16 md:py-24 bg-slate-100/70 dark:bg-slate-900/40 border-y border-slate-200/70 dark:border-slate-800/60"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Stack"
          title="Skills & Core Competencies"
          subtitle="Tools, languages, and foundational CS subjects I work with regularly."
        />

        {/* Dual-row opposite-direction horizontal tech marquee */}
        <Reveal className="mb-10 space-y-2.5">
          <Marquee
            items={MARQUEE_ROW_ONE}
            direction="left"
            renderItem={(skill) => (
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-medium glass-card text-slate-800 dark:text-slate-200 border border-blue-500/20 hover:border-cyan-400/50 hover:shadow-md hover:shadow-blue-500/15 transition-all">
                <Sparkles className="w-3.5 h-3.5 text-blue-500" />
                {skill.name}
              </span>
            )}
          />
          <Marquee
            items={MARQUEE_ROW_TWO}
            direction="right"
            renderItem={(skill) => (
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-medium glass-card text-slate-800 dark:text-slate-200 border border-violet-500/20 hover:border-cyan-400/50 hover:shadow-md hover:shadow-violet-500/15 transition-all">
                <Sparkles className="w-3.5 h-3.5 text-violet-500" />
                {skill.name}
              </span>
            )}
          />
        </Reveal>

        {/* Category Filter Tabs */}
        <Reveal className="mb-8 flex flex-wrap items-center justify-center gap-2">
          {FILTER_OPTIONS.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`relative px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
                  isActive
                    ? 'text-white'
                    : 'glass-card text-slate-700 dark:text-slate-300 hover:border-blue-500/50 dark:hover:border-violet-500/50'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="skills-filter-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-xl gradient-bg shadow-md shadow-indigo-500/25"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </Reveal>

        {/* Filtered skill category cards */}
        <motion.div
          layout
          className={`grid gap-6 ${
            visibleGroups.length === 1
              ? 'max-w-xl mx-auto grid-cols-1'
              : 'md:grid-cols-3'
          }`}
        >
          <AnimatePresence mode="popLayout">
            {visibleGroups.map((group) => {
              const originalIndex = SKILL_CATEGORIES.findIndex(
                (item) => item.category === group.category
              );
              const Icon = CATEGORY_ICONS[originalIndex % CATEGORY_ICONS.length];

              return (
                <motion.div
                  key={group.category}
                  layout
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
                  animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.45, ease: 'easeOut' }}
                  className="glass-card gradient-border-hover rounded-2xl p-6 h-full flex flex-col"
                >
                  {/* Category Header */}
                  <div className="flex items-center gap-3 mb-2">
                    <div className="h-10 w-10 rounded-xl gradient-bg text-white flex items-center justify-center shadow-md shadow-indigo-500/20">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {group.category}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-5">
                    {group.description}
                  </p>

                  {/* Skill Progress Chips */}
                  <div className="space-y-3 mt-auto">
                    {group.skills.map((skill, sIdx) => (
                      <motion.div
                        key={skill.name}
                        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{
                          duration: 0.4,
                          delay: sIdx * 0.06,
                          ease: 'easeOut',
                        }}
                        className="rounded-xl px-3.5 py-2.5 bg-slate-50/90 dark:bg-slate-950/75 border border-slate-200/80 dark:border-slate-800/80 hover:-translate-y-0.5 hover:border-blue-500/50 dark:hover:border-violet-500/50 hover:shadow-md hover:shadow-indigo-500/15 transition-all"
                      >
                        <div className="flex items-center justify-between text-sm font-medium mb-1.5">
                          <span className="text-slate-800 dark:text-slate-200">
                            {skill.name}
                          </span>
                          <span className="text-xs font-semibold text-blue-600 dark:text-violet-400">
                            {skill.level}%
                          </span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                          <motion.div
                            initial={{ scaleX: prefersReducedMotion ? 1 : 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: true, amount: 0.5 }}
                            transition={{ duration: 0.65, delay: 0.1, ease: 'easeOut' }}
                            className="h-full origin-left rounded-full bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-400"
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
