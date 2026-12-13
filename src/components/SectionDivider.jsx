/**
 * Subtle gradient divider separating page sections.
 */
export default function SectionDivider() {
  return (
    <div aria-hidden="true" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-indigo-500/35 to-transparent" />
    </div>
  );
}
