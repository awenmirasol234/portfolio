import React from 'react';
import { experience } from '@/data/experience';
import { SECTION_IDS } from '@/data/navigation';
import AnimatedContent from '@/components/ui/AnimatedContent';

function ExperienceSection() {
  return (
    <section id={SECTION_IDS.EXPERIENCE} className="space-y-8 scroll-mt-28 md:scroll-mt-32">
      <div className="pb-4 border-b border-paper-border dark:border-carbon-border">
        <span className="text-xs font-mono uppercase tracking-widest text-neutral-600 dark:text-neutral-400">
          Track Record
        </span>
        <h2 className="font-serif text-3xl md:text-4xl font-normal text-neutral-900 dark:text-neutral-50 mt-1">
          Experience
        </h2>
      </div>

      <AnimatedContent
        trigger="scroll"
        distance={40}
        duration={0.8}
        stagger={0.12}
        threshold={0.1}
        className="divide-y divide-paper-border dark:divide-carbon-border"
      >
        {experience.map((exp) => (
          <div key={exp.id} className="py-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-baseline">
            <div className="md:col-span-4 space-y-1">
              <span className="text-xs font-mono text-neutral-600 dark:text-neutral-400">
                {exp.startDate} — {exp.current ? 'Present' : exp.endDate}
              </span>
              <h3 className="font-serif text-xl font-normal text-neutral-900 dark:text-neutral-100">
                {exp.company}
              </h3>
              <p className="text-xs font-mono text-neutral-600 dark:text-neutral-400">
                {exp.location} • <span className="capitalize">{exp.locationType}</span>
              </p>
            </div>

            <div className="md:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-base font-medium text-neutral-900 dark:text-neutral-100">
                  {exp.role}
                </h4>
                <span className="text-[11px] font-mono uppercase px-2 py-0.5 rounded border border-neutral-300 dark:border-neutral-700 text-neutral-600 dark:text-neutral-400 shrink-0">
                  {exp.type}
                </span>
              </div>

              <ul className="space-y-2 text-sm text-neutral-600 dark:text-neutral-400">
                {exp.responsibilities.map((resp) => (
                  <li key={resp} className="flex items-start space-x-2">
                    <span className="text-neutral-400 select-none">—</span>
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5 pt-2">
                {exp.technologies.map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 text-xs font-mono rounded bg-neutral-100 dark:bg-neutral-900 border border-paper-border dark:border-carbon-border text-neutral-700 dark:text-neutral-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </AnimatedContent>
    </section>
  );
}

export default React.memo(ExperienceSection);
