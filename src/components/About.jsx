import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { Code2, Cpu, GraduationCap, MapPin } from 'lucide-react';
import {
  CERTIFICATIONS,
  EXPERIENCES,
  PERSONAL_INFO,
  PROJECTS,
  SKILL_CATEGORIES,
} from '../data/portfolioData';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const HIGHLIGHTS = [
  {
    icon: GraduationCap,
    label: 'Institution',
    value: 'Computer Science and Data Science, IIT Patna (2024-2028)',
    span: 'sm:col-span-2',
  },
  {
    icon: Cpu,
    label: 'Primary Focus',
    value: 'AI / ML, Data Science & Full-Stack',
    span: '',
  },
  {
    icon: Code2,
    label: 'CS Foundations',
    value: 'DSA, Operating Systems & DBMS',
    span: '',
  },
  {
    icon: MapPin,
    label: 'Based In',
    value: 'Noida, Uttar Pradesh, India',
    span: 'sm:col-span-2',
  },
];

const TOTAL_SKILLS = SKILL_CATEGORIES.reduce(
  (sum, group) => sum + group.skills.length,
  0
);

const METRIC_CARDS = [
  { label: 'Core Skills', value: TOTAL_SKILLS, suffix: '+' },
  { label: 'Projects', value: PROJECTS.length, suffix: '' },
  { label: 'Experience', value: EXPERIENCES.length, suffix: '' },
  { label: 'Certifications', value: CERTIFICATIONS.length, suffix: '' },
];

/**
 * Animates a number from 0 to target once when entering the viewport.
 */
function CountUp({ target, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const { prefersReducedMotion } = useDeviceCapabilities();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (prefersReducedMotion) {
      setCount(target);
      return;
    }

    let frameId;
    const duration = 700;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, target, prefersReducedMotion]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

/**
 * About section arranged as a responsive bento grid of glass cards
 * with count-up metrics and preserved summary/facts.
 */
export default function About() {
  return (
    <section id="about" className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Bridging AI/ML & Full-Stack Engineering"
          subtitle="Passionate about turning strong computer science fundamentals into impactful, real-world software."
        />

        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Bento Block: Narrative summary + count-up stat bar */}
          <Reveal className="lg:col-span-7 flex flex-col gap-6">
            <div className="glass-card gradient-border-hover rounded-2xl p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
              <p className="max-w-[70ch] text-base sm:text-lg leading-relaxed text-slate-700 dark:text-slate-300">
                {PERSONAL_INFO.summary}
              </p>

              <div className="flex flex-wrap gap-2.5">
                {['Open to Internships', 'Collaborations', 'Open-Source Contributions'].map(
                  (badge) => (
                    <span
                      key={badge}
                      className="px-3 py-1 rounded-full text-xs font-medium bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-500/25"
                    >
                      {badge}
                    </span>
                  )
                )}
              </div>
            </div>

            {/* Count-up stats bento row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {METRIC_CARDS.map((metric) => (
                <div
                  key={metric.label}
                  className="glass-card gradient-border-hover rounded-xl p-4 text-center hover:-translate-y-0.5 transition-transform"
                >
                  <p className="text-2xl sm:text-3xl font-extrabold gradient-text font-display">
                    <CountUp target={metric.value} suffix={metric.suffix} />
                  </p>
                  <p className="text-xs font-medium text-slate-600 dark:text-slate-400 mt-1">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Right Bento Block: Varied-size quick-fact cards */}
          <div className="lg:col-span-5 grid sm:grid-cols-2 gap-4">
            {HIGHLIGHTS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.label} delay={idx * 80} className={item.span}>
                  <div className="glass-card gradient-border-hover rounded-2xl p-5 h-full flex items-center gap-4 hover:-translate-y-0.5 transition-all">
                    <div className="h-11 w-11 shrink-0 rounded-xl bg-blue-500/10 dark:bg-violet-500/15 text-blue-600 dark:text-violet-400 flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        {item.label}
                      </p>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white mt-0.5">
                        {item.value}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
