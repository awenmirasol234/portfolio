import React, { memo } from 'react';
import { experience } from '@/data/experience';
import { SECTION_IDS } from '@/data/navigation';
import AnimatedContent from '@/components/ui/AnimatedContent';
import SectionHeader from '@/components/ui/SectionHeader';

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function formatPeriod(startDate, endDate, current) {
  const formatMonth = (val) => {
    if (!val) return '';
    const parts = val.split('-');
    if (parts.length === 2) {
      const monthIdx = parseInt(parts[1], 10) - 1;
      if (monthIdx >= 0 && monthIdx < 12) {
        return `${MONTH_NAMES[monthIdx]} ${parts[0]}`;
      }
    }
    return val;
  };

  const start = formatMonth(startDate);
  if (current) return `${start} — Present`;
  const end = formatMonth(endDate);
  return `${start} — ${end}`;
}

function ExperienceSection() {
  return (
    <section id={SECTION_IDS.EXPERIENCE} className="space-y-8 scroll-mt-28 md:scroll-mt-32">
      <SectionHeader eyebrow="Background" title="Experience" />

      <AnimatedContent
        trigger="scroll"
        distance={16}
        duration={0.35}
        threshold={0}
        className="w-full max-w-5xl pt-2"
      >
        <div className="flex flex-col">
          {experience.map((exp, idx) => {
            const isLast = idx === experience.length - 1;
            const period = formatPeriod(exp.startDate, exp.endDate, exp.current);

            return (
              <div key={exp.id} className="group flex items-stretch">
                {/* Desktop Left Date Rail */}
                <div className="hidden sm:block w-36 md:w-40 shrink-0 pr-5 pt-6 text-right">
                  <span className="text-xs font-mono text-neutral-500 dark:text-neutral-400 tabular-nums">
                    {period}
                  </span>
                </div>

                {/* Vertical Trunk + Horizontal Branch Arm + Card */}
                <div className={`relative flex-1 pl-7 sm:pl-9 ${isLast ? 'pb-0' : 'pb-6 sm:pb-8'}`}>
                  {/* Vertical Trunk Line */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-0 w-px bg-paper-border dark:bg-carbon-border ${
                      isLast ? 'h-7' : 'bottom-0'
                    }`}
                  />

                  {/* Horizontal Branch Arm */}
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-7 w-7 sm:w-9 h-px bg-paper-border dark:bg-carbon-border"
                  />

                  {/* Trunk Node */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[4.5px] top-[23.5px] w-2.5 h-2.5 rounded-full transition-colors ${
                      exp.current
                        ? 'bg-emerald-500 ring-4 ring-emerald-500/20'
                        : 'border-2 border-neutral-400 dark:border-neutral-600 bg-paper-light dark:bg-carbon-dark group-hover:border-neutral-900 dark:group-hover:border-neutral-200'
                    }`}
                  />

                  {/* Branched Role Card */}
                  <article className="rounded-2xl border border-paper-border dark:border-carbon-border bg-paper-card dark:bg-carbon-card p-5 sm:p-6 space-y-4 shadow-sm transition-colors group-hover:border-neutral-400/80 dark:group-hover:border-neutral-600/80">
                    <div className="space-y-1.5">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                        <div>
                          <h3 className="font-serif text-lg sm:text-xl font-normal text-neutral-900 dark:text-neutral-100 leading-snug">
                            {exp.role}
                          </h3>
                          <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-0.5">
                            <span className="font-medium text-neutral-800 dark:text-neutral-200">
                              {exp.company}
                            </span>
                            <span className="mx-2 text-neutral-400 select-none">·</span>
                            <span className="text-xs font-mono">
                              {exp.location} (<span className="capitalize">{exp.locationType}</span>)
                            </span>
                          </p>
                        </div>

                        <div className="flex items-center gap-2 flex-wrap shrink-0">
                          {exp.current ? (
                            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 font-semibold">
                              Active
                            </span>
                          ) : null}
                          <span className="text-[11px] font-mono uppercase px-2 py-0.5 rounded border border-paper-border dark:border-carbon-border text-neutral-600 dark:text-neutral-400">
                            {exp.type}
                          </span>
                        </div>
                      </div>

                      {/* Mobile Period Label */}
                      <p className="sm:hidden text-xs font-mono text-neutral-500 dark:text-neutral-400 pt-0.5 tabular-nums">
                        {period}
                      </p>
                    </div>

                    <div className="border-t border-paper-border/80 dark:border-carbon-border/80 pt-3.5 space-y-3.5">
                      <ul className="space-y-2 text-sm text-neutral-600 dark:text-neutral-400">
                        {exp.responsibilities.map((resp) => (
                          <li key={resp} className="flex items-start space-x-2 leading-relaxed">
                            <span className="text-neutral-400 select-none shrink-0">—</span>
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-1.5">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 text-xs font-mono rounded bg-paper-subtle dark:bg-carbon-subtle border border-paper-border dark:border-carbon-border text-neutral-700 dark:text-neutral-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                </div>
              </div>
            );
          })}
        </div>
      </AnimatedContent>
    </section>
  );
}

export default memo(ExperienceSection);
