import React, { memo } from 'react';
import { experience } from '@/data/experience';
import { SECTION_IDS } from '@/data/navigation';
import AnimatedContent from '@/components/ui/AnimatedContent';
import SectionHeader from '@/components/ui/SectionHeader';
import {
  Timeline,
  TimelineContent,
  TimelineDate,
  TimelineHeader,
  TimelineIndicator,
  TimelineItem,
  TimelineSeparator,
  TimelineTitle,
} from '@/components/reui/timeline';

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
      <SectionHeader eyebrow="Track Record" title="Experience" />

      <AnimatedContent
        trigger="scroll"
        distance={25}
        duration={0.5}
        stagger={0.06}
        threshold={0.02}
        className="w-full max-w-4xl pt-4"
      >
        <Timeline defaultValue={1} className="w-full">
          {experience.map((exp) => (
            <TimelineItem
              key={exp.id}
              step={exp.id}
              className="sm:group-data-[orientation=vertical]/timeline:ms-36"
            >
              <TimelineHeader>
                <TimelineSeparator />
                <TimelineDate className="sm:group-data-[orientation=vertical]/timeline:absolute sm:group-data-[orientation=vertical]/timeline:-left-36 sm:group-data-[orientation=vertical]/timeline:w-24 sm:group-data-[orientation=vertical]/timeline:text-right">
                  {formatPeriod(exp.startDate, exp.endDate, exp.current)}
                </TimelineDate>

                <TimelineIndicator />

                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between w-full gap-1 sm:gap-4 sm:-mt-0.5">
                  <TimelineTitle>
                    <span>{exp.role}</span>
                    <span className="font-sans text-sm font-normal text-neutral-500 dark:text-neutral-400 sm:ml-2 block sm:inline">
                      at <span className="text-neutral-800 dark:text-neutral-200 font-medium">{exp.company}</span>
                    </span>
                  </TimelineTitle>

                  <div className="flex items-center gap-2 flex-wrap pt-0.5">
                    {exp.current ? (
                      <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 font-semibold">
                        Active
                      </span>
                    ) : null}
                    <span className="text-[11px] font-mono uppercase px-2 py-0.5 rounded border border-neutral-300 dark:border-neutral-700 text-neutral-600 dark:text-neutral-400 shrink-0">
                      {exp.type}
                    </span>
                  </div>
                </div>

                <p className="text-xs font-mono text-neutral-500 dark:text-neutral-400">
                  {exp.location} • <span className="capitalize">{exp.locationType}</span>
                </p>
              </TimelineHeader>

              <TimelineContent className="pt-1">
                <ul className="space-y-2 text-sm text-neutral-600 dark:text-neutral-400">
                  {exp.responsibilities.map((resp) => (
                    <li key={resp} className="flex items-start space-x-2 leading-relaxed">
                      <span className="text-neutral-400 select-none shrink-0">—</span>
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {exp.technologies.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 text-xs font-mono rounded bg-paper-subtle dark:bg-carbon-subtle border border-paper-border dark:border-carbon-border text-neutral-700 dark:text-neutral-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </TimelineContent>
            </TimelineItem>
          ))}
        </Timeline>
      </AnimatedContent>
    </section>
  );
}

export default memo(ExperienceSection);
