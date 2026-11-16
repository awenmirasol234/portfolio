import React from 'react';
import { skills } from '@/data/skills';
import { SECTION_IDS } from '@/data/navigation';
import AnimatedContent from '@/components/ui/AnimatedContent';
import SectionHeader from '@/components/ui/SectionHeader';

const PANEL_LAYOUTS = [
  {
    eyebrow: '01 / APPLICATIONS',
    title: 'Mobile & Web Apps',
    subtitle: 'Custom cross-platform apps for mobile devices and modern web browsers.',
    colSpan: 'lg:col-span-7',
    unit: 'technologies',
    groups: [
      { category: 'Languages', label: 'Languages' },
      { category: 'Frameworks', label: 'Frameworks' },
    ],
  },
  {
    eyebrow: '02 / DATA & SYNC',
    title: 'Databases & APIs',
    subtitle: 'Fast, reliable data storage, real-time sync, and offline persistence.',
    colSpan: 'lg:col-span-5',
    unit: 'technologies',
    groups: [{ category: 'Data & APIs', label: 'Databases & Services' }],
  },
  {
    eyebrow: '03 / INFRASTRUCTURE',
    title: 'Cloud & Deployment',
    subtitle: 'Automated server deployments, secure hosting, and reliable uptime.',
    colSpan: 'lg:col-span-6',
    unit: 'technologies',
    groups: [{ category: 'DevOps', label: 'Systems & Platforms' }],
  },
  {
    eyebrow: '04 / WORKFLOW',
    title: 'Tools & Toolchain',
    subtitle: 'Rapid prototyping, automated testing, and design software.',
    colSpan: 'lg:col-span-6',
    unit: 'tools',
    groups: [{ category: 'Tools', label: 'Tools & Environment' }],
  },
];

// Build panel descriptors from skills data so additional categories render automatically
const SKILLS_BY_CATEGORY = new Map(skills.map((group) => [group.category, group.items || []]));
const KNOWN_CATEGORIES = new Set(PANEL_LAYOUTS.flatMap((panel) => panel.groups.map((g) => g.category)));

const SKILL_PANELS = [
  ...PANEL_LAYOUTS.map((panel) => {
    const groups = panel.groups
      .map((g) => ({ label: g.label, items: SKILLS_BY_CATEGORY.get(g.category) || [] }))
      .filter((g) => g.items.length > 0);
    const total = groups.reduce((sum, g) => sum + g.items.length, 0);
    return { ...panel, groups, total };
  }).filter((panel) => panel.total > 0),
  ...skills
    .filter((group) => !KNOWN_CATEGORIES.has(group.category) && (group.items?.length ?? 0) > 0)
    .map((group, idx) => ({
      eyebrow: `${String(PANEL_LAYOUTS.length + idx + 1).padStart(2, '0')} / ${group.category.toUpperCase()}`,
      title: group.category,
      subtitle: null,
      colSpan: 'lg:col-span-6',
      unit: 'technologies',
      groups: [{ label: group.category, items: group.items }],
      total: group.items.length,
    })),
];

const TOTAL_SKILLS_COUNT = skills.reduce((sum, group) => sum + (group.items?.length ?? 0), 0);

function SkillsSection() {
  return (
    <section id={SECTION_IDS.SKILLS} className="space-y-8 scroll-mt-28 md:scroll-mt-32">
      <SectionHeader
        eyebrow="Capabilities"
        title="Tools & Technologies"
        rightSlot={
          <span className="text-xs font-mono text-neutral-600 dark:text-neutral-400">
            {TOTAL_SKILLS_COUNT} TOOLS & TECHNOLOGIES
          </span>
        }
      />

      <AnimatedContent
        trigger="scroll"
        distance={30}
        duration={0.5}
        stagger={0.05}
        threshold={0.02}
        className="grid grid-cols-1 lg:grid-cols-12 gap-6"
      >
        {SKILL_PANELS.map((panel) => (
          <SkillPanel key={panel.eyebrow} panel={panel} />
        ))}
      </AnimatedContent>
    </section>
  );
}

const SkillPanel = React.memo(function SkillPanel({ panel }) {
  return (
    <div
      className={`${panel.colSpan} p-6 sm:p-8 rounded-2xl border border-paper-border dark:border-carbon-border bg-paper-card dark:bg-carbon-card flex flex-col justify-between hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors shadow-sm`}
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
            {panel.eyebrow}
          </span>
          <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-paper-subtle dark:bg-carbon-subtle text-neutral-600 dark:text-neutral-300 border border-paper-border dark:border-carbon-border">
            {panel.total} {panel.unit}
          </span>
        </div>
        <h3 className="font-serif text-xl sm:text-2xl font-normal text-neutral-900 dark:text-neutral-100 mt-2">
          {panel.title}
        </h3>
        {panel.subtitle ? (
          <p className="text-xs font-mono text-neutral-600 dark:text-neutral-400 mt-1">
            {panel.subtitle}
          </p>
        ) : null}
      </div>

      <div className="mt-6 space-y-5">
        {panel.groups.map((group) => (
          <div key={group.label}>
            <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-600 dark:text-neutral-500 block mb-2">
              {group.label}
            </span>
            <div className="flex flex-wrap gap-2 sm:gap-2.5">
              {group.items.map((item) => (
                <SkillBadge key={item.name} item={item} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
});

const SkillBadge = React.memo(function SkillBadge({ item }) {
  return (
    <div className="group flex items-center space-x-2.5 px-3 py-2 rounded-lg border border-paper-border dark:border-carbon-border bg-paper-subtle/70 dark:bg-carbon-subtle/70 hover:bg-paper-card dark:hover:bg-carbon-card hover:border-neutral-400 dark:hover:border-neutral-500 hover:-translate-y-0.5 transition-[transform,background-color,border-color] duration-150 shadow-sm">
      <div className="w-4 h-4 flex items-center justify-center shrink-0">
        <img
          src={item.icon}
          alt={item.name}
          width="16"
          height="16"
          className="w-4 h-4 object-contain transition-transform group-hover:scale-110"
          loading="eager"
          decoding="async"
          fetchPriority="low"
        />
      </div>
      <span className="text-xs font-mono font-medium text-neutral-800 dark:text-neutral-200">
        {item.name}
      </span>
    </div>
  );
});

export default React.memo(SkillsSection);
