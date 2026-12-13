import { useState } from 'react';
import { Calendar, MapPin } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

/**
 * Education section highlighting Computer Science and Data Science at IIT Patna
 * with a persistent white logo container, subtle card glow, and hover gradient border.
 */
export default function Education() {
  return (
    <section
      id="education"
      className="py-16 md:py-24 bg-slate-100/70 dark:bg-slate-900/40 border-y border-slate-200/70 dark:border-slate-800/60"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Academic Background"
          title="Education"
          subtitle="Undergraduate studies in Computer Science and Data Science."
        />

        <div className="space-y-6">
          {EDUCATION.map((edu) => (
            <EducationCard key={edu.institution} edu={edu} />
          ))}
        </div>
      </div>
    </section>
  );
}

function EducationCard({ edu }) {
  const [logoError, setLogoError] = useState(false);

  return (
    <Reveal>
      <div className="glass-card gradient-border-hover rounded-2xl p-6 sm:p-8 relative overflow-hidden shadow-lg shadow-indigo-500/10 dark:shadow-violet-500/10 hover:-translate-y-0.5 transition-all duration-300">
        <div className="absolute left-0 top-0 bottom-0 w-1.5 gradient-bg" />

        <div className="flex flex-col sm:flex-row sm:items-start gap-4">
          {edu.logo && !logoError && (
            <div className="w-16 h-16 md:w-20 md:h-20 shrink-0 rounded-xl bg-white p-2 border border-slate-200 shadow-sm flex items-center justify-center">
              <img
                src={edu.logo}
                alt="IIT Patna logo"
                width={80}
                height={80}
                loading="lazy"
                onError={() => setLogoError(true)}
                className="h-full w-full object-contain"
              />
            </div>
          )}

          <div className="flex-1 min-w-0">
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {edu.institution}
            </h3>
            <p className="text-base font-semibold text-blue-600 dark:text-violet-400 mt-1">
              {edu.degree}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
                <Calendar className="w-3.5 h-3.5 text-indigo-500" />
                {edu.period}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                {edu.location}
              </span>
            </div>
          </div>
        </div>

        {/* Relevant coursework chips */}
        <div className="mt-6 pt-5 border-t border-slate-200/80 dark:border-slate-800">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
            Relevant Coursework & Focus
          </p>
          <div className="flex flex-wrap gap-2">
            {edu.coursework.map((course) => (
              <span
                key={course}
                className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
              >
                {course}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Reveal>
  );
}
