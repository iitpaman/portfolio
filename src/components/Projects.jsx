import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Github, Info, X } from 'lucide-react';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/portfolioData';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import TiltCard from './TiltCard';

/**
 * Generates up to 2 uppercase initials from a project title for thumbnail fallbacks.
 */
function getProjectInitials(title) {
  return title
    .split(/\s+/)
    .filter((word) => /^[a-zA-Z0-9]/.test(word))
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join('');
}

/**
 * Thumbnail with aspect-[3/2], skeleton shimmer while loading,
 * gradient hover overlay revealing quick action buttons, and initials fallback.
 */
function ProjectThumbnail({ project }) {
  const [loaded, setLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  return (
    <div className="relative aspect-[3/2] w-full overflow-hidden bg-slate-900">
      {!project.image || imgError ? (
        <div className="h-full w-full bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-600 flex items-center justify-center">
          <span className="font-display text-3xl sm:text-4xl font-bold tracking-wider text-white/95 drop-shadow">
            {getProjectInitials(project.title)}
          </span>
        </div>
      ) : (
        <>
          {!loaded && <div aria-hidden="true" className="absolute inset-0 skeleton-shimmer" />}
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            onLoad={() => setLoaded(true)}
            onError={() => setImgError(true)}
            className={`h-full w-full object-cover group-hover:scale-105 transition-all duration-500 ${
              loaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </>
      )}

      {/* Category badge */}
      <span className="absolute top-3 right-3 z-10 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-slate-950/75 text-white backdrop-blur-md border border-white/15">
        {project.category}
      </span>

      {/* Hover gradient overlay with quick links (desktop hover) */}
      <div className="hidden md:flex absolute inset-0 z-10 items-end justify-start gap-2.5 p-4 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/90 text-slate-900 hover:bg-white transition-colors"
        >
          <Github className="w-3.5 h-3.5" />
          GitHub
        </a>
        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white gradient-bg hover:opacity-95 transition-opacity"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Live Demo
          </a>
        )}
      </div>
    </div>
  );
}

/**
 * Accessible project details modal with focus trap, Escape/backdrop close,
 * and Framer Motion scale/fade transitions.
 */
function ProjectDetailsModal({ project, onClose }) {
  const modalRef = useRef(null);
  const previousFocusRef = useRef(null);
  const { prefersReducedMotion } = useDeviceCapabilities();

  useEffect(() => {
    if (!project) return;
    previousFocusRef.current = document.activeElement;

    const focusTimer = setTimeout(() => {
      const focusable = modalRef.current?.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (focusable && focusable.length > 0) {
        focusable[0].focus();
      }
    }, 30);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'Tab' && modalRef.current) {
        const focusable = Array.from(
          modalRef.current.querySelectorAll(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
        previousFocusRef.current.focus();
      }
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-md"
        >
          <motion.div
            ref={modalRef}
            onClick={(e) => e.stopPropagation()}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 12 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto glass-card rounded-2xl p-6 sm:p-8 shadow-2xl border border-slate-200/80 dark:border-slate-700/80 relative"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-4 right-4 h-10 w-10 inline-flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-blue-500/50 dark:hover:border-violet-500/50 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-600 dark:text-violet-300 border border-blue-500/20 dark:border-violet-500/20 mb-3">
              {project.category}
            </span>

            <h3
              id="project-modal-title"
              className="text-2xl font-bold text-slate-900 dark:text-white pr-12"
            >
              {project.title}
            </h3>

            <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300 max-w-[70ch]">
              {project.description}
            </p>

            {project.details?.length > 0 && (
              <div className="mt-6">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                  Key Highlights
                </h4>
                <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                  {project.details.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-indigo-500 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {project.note && (
              <div className="mt-5 rounded-xl px-4 py-3 text-xs sm:text-sm bg-blue-500/10 dark:bg-violet-500/10 text-blue-800 dark:text-violet-200 border border-blue-500/20 dark:border-violet-500/20">
                <span className="font-semibold">Note:</span> {project.note}
              </div>
            )}

            <div className="mt-5 flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 dark:bg-slate-800/90 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700/80"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-6 pt-5 border-t border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center gap-3">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:border-blue-500 dark:hover:border-violet-500 transition-colors"
              >
                <Github className="w-4 h-4" />
                GitHub
              </a>

              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white gradient-bg shadow-md shadow-indigo-500/20 hover:opacity-95 transition-opacity"
                >
                  <ExternalLink className="w-4 h-4" />
                  Live Demo
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Projects showcase section with animated filter tabs, 3D tilt & spotlight cards,
 * skeleton-loaded thumbnails, and an accessible details modal.
 */
export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const { prefersReducedMotion } = useDeviceCapabilities();

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section
      id="projects"
      className="py-16 md:py-24 bg-slate-100/70 dark:bg-slate-900/40 border-y border-slate-200/70 dark:border-slate-800/60"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Selected Work"
          title="Projects"
          subtitle="Two real-world builds spanning AI/ML and full-stack web development."
        />

        {/* Animated Category Filter Tabs */}
        <Reveal className="mb-10 flex flex-wrap items-center justify-center gap-2.5">
          {PROJECT_CATEGORIES.map((category) => {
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
                    layoutId="projects-filter-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-xl gradient-bg shadow-md shadow-indigo-500/25"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </Reveal>

        {/* Responsive 2-column grid with layout animation */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: 'easeOut' }}
                className={
                  filteredProjects.length === 1
                    ? 'md:col-span-2 md:w-[calc(50%-0.75rem)] md:mx-auto w-full'
                    : 'w-full'
                }
              >
                <TiltCard className="h-full">
                  <article className="glass-card gradient-border-hover rounded-2xl overflow-hidden h-full flex flex-col justify-between group hover:shadow-xl hover:shadow-indigo-500/15 transition-shadow duration-300">
                    <div>
                      <ProjectThumbnail project={project} />

                      <div className="p-6 pb-0">
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-violet-400 transition-colors">
                          {project.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400 line-clamp-2">
                          {project.description}
                        </p>

                        <div className="mt-5 flex flex-wrap gap-2">
                          {project.tech.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 dark:bg-slate-800/90 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700/80"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Card Action Buttons */}
                    <div className="relative z-20 p-6 pt-5 mt-5 border-t border-slate-200/70 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-3">
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-blue-500 dark:hover:border-violet-500 hover:text-blue-600 dark:hover:text-violet-400 transition-colors"
                        >
                          <Github className="w-3.5 h-3.5" />
                          GitHub
                        </a>

                        {project.live && (
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-white gradient-bg shadow-md shadow-indigo-500/20 hover:opacity-95 transition-opacity"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            Live Demo
                          </a>
                        )}
                      </div>

                      <button
                        type="button"
                        aria-haspopup="dialog"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-blue-700 dark:text-violet-300 bg-blue-500/10 dark:bg-violet-500/10 border border-blue-500/20 dark:border-violet-500/20 hover:bg-blue-500/20 dark:hover:bg-violet-500/20 transition-colors"
                      >
                        <Info className="w-3.5 h-3.5" />
                        Details
                      </button>
                    </div>
                  </article>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Details Modal */}
      <ProjectDetailsModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
