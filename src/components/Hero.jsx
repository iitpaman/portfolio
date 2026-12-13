import { motion } from 'framer-motion';
import {
  ArrowDownRight,
  ChevronDown,
  Cpu,
  Code2,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';
import { useTypingEffect } from '../hooks/useTypingEffect';
import MagneticButton from './MagneticButton';
import ProfileAvatar from './ProfileAvatar';

const ORBIT_BADGES = [
  {
    label: 'Python',
    icon: Terminal,
    position: '-top-2 -left-4',
    delay: 0,
  },
  {
    label: 'React',
    icon: Code2,
    position: 'top-1/3 -right-7',
    delay: 1.2,
  },
  {
    label: 'AI/ML',
    icon: Cpu,
    position: 'bottom-6 -left-6',
    delay: 2.1,
  },
];

/**
 * Hero section with staggered Framer Motion entrance, animated CSS blobs,
 * rotating gradient portrait ring, desktop orbiting tech badges,
 * magnetic CTA buttons, and bouncing scroll-down indicator.
 */
export default function Hero() {
  const typedRole = useTypingEffect(PERSONAL_INFO.typingRoles);
  const { isTouch, prefersReducedMotion } = useDeviceCapabilities();
  const showOrbitingBadges = !isTouch && !prefersReducedMotion;

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: 'easeOut' },
    },
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden pt-16 pb-20 sm:pt-20 sm:pb-28 bg-grid-pattern"
    >
      {/* Soft CSS-animated ambient gradient blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl dark:bg-blue-600/20 animate-blob"
      />
      <div
        aria-hidden="true"
        style={{ animationDelay: '4s' }}
        className="pointer-events-none absolute top-28 right-1/4 h-80 w-80 rounded-full bg-violet-500/20 blur-3xl dark:bg-violet-600/20 animate-blob"
      />
      <div
        aria-hidden="true"
        style={{ animationDelay: '8s' }}
        className="pointer-events-none absolute -bottom-16 left-1/2 h-64 w-64 rounded-full bg-cyan-500/15 blur-3xl dark:bg-cyan-500/15 animate-blob"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          {/* Left column: staggered intro & CTAs */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 text-center lg:text-left"
          >
            {/* Availability & location pill */}
            <motion.div variants={itemVariants}>
              <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium bg-blue-500/10 text-blue-700 dark:text-blue-300 border border-blue-500/25 mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span>Open to Internships & Collaborations</span>
                <span className="text-slate-400">•</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {PERSONAL_INFO.location}
                </span>
              </div>
            </motion.div>

            {/* Name heading */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight"
            >
              Hi, I&apos;m{' '}
              <span className="gradient-text">{PERSONAL_INFO.name}</span>
            </motion.h1>

            {/* Tagline */}
            <motion.p
              variants={itemVariants}
              className="mt-4 text-base sm:text-lg font-medium text-slate-700 dark:text-slate-300"
            >
              {PERSONAL_INFO.tagline}
            </motion.p>

            {/* Typing role animation */}
            <motion.div
              variants={itemVariants}
              className="mt-4 min-h-[2.25rem] flex items-center justify-center lg:justify-start text-lg sm:text-2xl font-semibold text-blue-600 dark:text-violet-400"
            >
              <Sparkles className="w-5 h-5 mr-2 shrink-0 text-cyan-500" />
              <span>{typedRole}</span>
              <span
                aria-hidden="true"
                className="ml-1 inline-block w-0.5 h-6 bg-blue-600 dark:bg-violet-400 animate-blink"
              />
            </motion.div>

            {/* Short descriptor */}
            <motion.p
              variants={itemVariants}
              className="mt-5 max-w-[65ch] mx-auto lg:mx-0 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400"
            >
              Building practical software at the intersection of Artificial Intelligence,
              Machine Learning, Data Science, and Full-Stack Web Development.
            </motion.p>

            {/* Primary CTA Buttons with magnetic hover + shine sweep */}
            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3.5"
            >
              <MagneticButton>
                <a
                  href="#projects"
                  className="group relative overflow-hidden inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm text-white gradient-bg shadow-lg shadow-indigo-500/25 hover:opacity-95 active:scale-[0.98] transition-all"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-[240%] transition-transform duration-700 ease-out"
                  />
                  <span className="relative">View Projects</span>
                  <ArrowDownRight className="relative w-4 h-4 group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
                </a>
              </MagneticButton>

              <MagneticButton>
                <a
                  href={PERSONAL_INFO.resumeUrl}
                  download="Aman_Kumar_Singh_Resume.pdf"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm border border-slate-300 dark:border-slate-700 bg-white/85 dark:bg-slate-900/85 text-slate-800 dark:text-slate-100 hover:border-blue-500 dark:hover:border-violet-500 active:scale-[0.98] transition-all"
                >
                  <Download className="w-4 h-4 text-blue-600 dark:text-violet-400" />
                  Download Resume
                </a>
              </MagneticButton>

              <MagneticButton>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm text-blue-700 dark:text-violet-300 bg-blue-500/10 dark:bg-violet-500/10 border border-blue-500/25 dark:border-violet-500/25 hover:bg-blue-500/20 dark:hover:bg-violet-500/20 active:scale-[0.98] transition-all"
                >
                  <Mail className="w-4 h-4" />
                  Contact Me
                </a>
              </MagneticButton>
            </motion.div>

            {/* Quick Social Links */}
            <motion.div
              variants={itemVariants}
              className="mt-8 flex items-center justify-center lg:justify-start gap-3"
            >
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium glass-card text-slate-700 dark:text-slate-300 hover:border-blue-500/60 dark:hover:border-violet-500/60 hover:-translate-y-0.5 transition-all"
              >
                <Linkedin className="w-4 h-4 text-blue-500" />
                LinkedIn
              </a>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium glass-card text-slate-700 dark:text-slate-300 hover:border-blue-500/60 dark:hover:border-violet-500/60 hover:-translate-y-0.5 transition-all"
              >
                <Github className="w-4 h-4 text-slate-800 dark:text-slate-200" />
                GitHub
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                aria-label="Send Email"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium glass-card text-slate-700 dark:text-slate-300 hover:border-blue-500/60 dark:hover:border-violet-500/60 hover:-translate-y-0.5 transition-all"
              >
                <Mail className="w-4 h-4 text-violet-500" />
                Email
              </a>
            </motion.div>
          </motion.div>

          {/* Right column: Developer profile summary card */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 16 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15, ease: 'easeOut' }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="w-full max-w-md glass-card rounded-2xl p-6 relative overflow-visible">
              <div className="absolute inset-x-0 top-0 h-1 rounded-t-2xl gradient-bg" />

              <div className="flex flex-col items-center text-center mb-5">
                {/* Rotating gradient ring + floating avatar + desktop orbiting badges */}
                <div className="relative mb-5 animate-float">
                  {/* Slowly rotating gradient glow ring */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-1.5 rounded-full bg-gradient-to-tr from-blue-500 via-violet-500 to-cyan-400 opacity-75 blur-sm animate-spin-slow"
                  />

                  <ProfileAvatar
                    className="relative w-64 h-64 md:w-80 md:h-80 hover:scale-105 transition-transform duration-300"
                    textClassName="text-5xl"
                    ringClassName="p-1 bg-gradient-to-tr from-blue-500 via-indigo-500 to-violet-500 shadow-[0_0_35px_rgba(99,102,241,0.45)]"
                    width={320}
                    height={320}
                    loading="eager"
                    alt="Aman Singh Rajput, Computer Science and Data Science student at IIT Patna"
                  />

                  {/* Small orbiting badges around portrait on desktop non-touch only */}
                  {showOrbitingBadges &&
                    ORBIT_BADGES.map((badge) => {
                      const BadgeIcon = badge.icon;
                      return (
                        <motion.span
                          key={badge.label}
                          animate={{ y: [0, -6, 0] }}
                          transition={{
                            duration: 3.4,
                            repeat: Infinity,
                            delay: badge.delay,
                            ease: 'easeInOut',
                          }}
                          className={`hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold glass-card text-slate-800 dark:text-slate-100 shadow-lg border border-blue-500/30 dark:border-violet-500/30 absolute ${badge.position}`}
                        >
                          <BadgeIcon className="w-3.5 h-3.5 text-cyan-500" />
                          {badge.label}
                        </motion.span>
                      );
                    })}
                </div>

                <h2 className="font-semibold text-lg text-slate-900 dark:text-white">
                  {PERSONAL_INFO.name}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Computer Science and Data Science • IIT Patna
                </p>
              </div>

              {/* Terminal-style quick snapshot */}
              <div className="rounded-xl bg-slate-900 dark:bg-slate-950/90 text-slate-200 p-4 font-mono text-xs space-y-2 border border-slate-800">
                <div className="flex items-center gap-1.5 pb-2 border-b border-slate-800">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 text-slate-400">profile.py</span>
                </div>
                <p>
                  <span className="text-violet-400">institute</span> ={' '}
                  <span className="text-emerald-400">&quot;IIT Patna&quot;</span>
                </p>
                <p>
                  <span className="text-violet-400">degree</span> ={' '}
                  <span className="text-emerald-400">&quot;Computer Science and Data Science&quot;</span>
                </p>
                <p>
                  <span className="text-violet-400">duration</span> ={' '}
                  <span className="text-emerald-400">&quot;July 2024 - June 2028&quot;</span>
                </p>
                <p>
                  <span className="text-violet-400">focus</span> ={' '}
                  <span className="text-blue-400">[&quot;AI/ML&quot;, &quot;Full-Stack&quot;]</span>
                </p>
                <p>
                  <span className="text-violet-400">core</span> ={' '}
                  <span className="text-blue-400">[&quot;DSA&quot;, &quot;OS&quot;, &quot;DBMS&quot;]</span>
                </p>
                <p>
                  <span className="text-violet-400">open_to</span> ={' '}
                  <span className="text-amber-300">&quot;Internships & OSS&quot;</span>
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll-down indicator */}
        <div className="mt-12 flex justify-center">
          <a
            href="#about"
            aria-label="Scroll to About section"
            className="inline-flex flex-col items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-violet-400 transition-colors"
          >
            <span className="h-8 w-5 rounded-full border-2 border-current flex items-start justify-center p-1">
              <span className="h-1.5 w-1 rounded-full bg-current animate-bounce" />
            </span>
            <ChevronDown className="w-4 h-4 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}
