import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

/**
 * Minimal footer with top gradient border, copyright notice, social links, and back-to-top link.
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-white/60 dark:bg-slate-950/60 backdrop-blur-md">
      <div
        aria-hidden="true"
        className="h-px w-full bg-gradient-to-r from-transparent via-indigo-500/60 to-transparent"
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 text-center sm:text-left">
          Designed &amp; built by{' '}
          <span className="font-semibold text-slate-900 dark:text-white">
            {PERSONAL_INFO.name}
          </span>{' '}
          &bull; &copy; {currentYear} All rights reserved.
        </p>

        <div className="flex items-center gap-4">
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 hover:-translate-y-0.5 transition-all"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:-translate-y-0.5 transition-all"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            aria-label="Email"
            className="text-slate-500 hover:text-violet-600 dark:text-slate-400 dark:hover:text-violet-400 hover:-translate-y-0.5 transition-all"
          >
            <Mail className="w-4 h-4" />
          </a>
          <a
            href="#hero"
            aria-label="Back to top"
            className="ml-2 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-blue-500/50 dark:hover:border-violet-500/50 hover:-translate-y-0.5 transition-all"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            Top
          </a>
        </div>
      </div>
    </footer>
  );
}
