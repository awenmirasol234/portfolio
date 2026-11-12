import React from 'react';
import { skills } from '@/data/skills';
import { SECTION_IDS } from '@/data/navigation';
import AnimatedContent from '@/components/ui/AnimatedContent';

// Pre-group skills by category at module load to avoid re-evaluating on each render
const SKILLS_GROUPED = skills.reduce((acc, category) => {
  acc[category.category] = category.items || [];
  return acc;
}, {});

const LANGUAGES = SKILLS_GROUPED['Languages'] || [];
const FRAMEWORKS = SKILLS_GROUPED['Frameworks'] || [];
const DATA_APIS = SKILLS_GROUPED['Data & APIs'] || [];
const DEVOPS = SKILLS_GROUPED['DevOps'] || [];
const TOOLS = SKILLS_GROUPED['Tools'] || [];
const TOTAL_SKILLS_COUNT =
  LANGUAGES.length + FRAMEWORKS.length + DATA_APIS.length + DEVOPS.length + TOOLS.length;

function SkillsSection() {
  return (
    <section id={SECTION_IDS.SKILLS} className="space-y-8 scroll-mt-28 md:scroll-mt-32">
      <div className="pb-4 border-b border-paper-border dark:border-carbon-border flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-neutral-600 dark:text-neutral-400">
            Skills
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-normal text-neutral-900 dark:text-neutral-50 mt-1">
            Tech Stack & Tools
          </h2>
        </div>
        <span className="text-xs font-mono text-neutral-600 dark:text-neutral-400">
          {TOTAL_SKILLS_COUNT} TECHNOLOGIES & TOOLS
        </span>
      </div>

      <AnimatedContent
        trigger="scroll"
        distance={35}
        duration={0.8}
        stagger={0.12}
        threshold={0.1}
        className="grid grid-cols-1 lg:grid-cols-12 gap-6"
      >
        {/* Card 1: Core Stacks & Frameworks */}
        <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl border border-paper-border dark:border-carbon-border bg-paper-card dark:bg-carbon-card flex flex-col justify-between hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors shadow-sm">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
                01 / APPLICATION & CORE
              </span>
              <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-paper-subtle dark:bg-carbon-subtle text-neutral-600 dark:text-neutral-300 border border-paper-border dark:border-carbon-border">
                {LANGUAGES.length + FRAMEWORKS.length} technologies
              </span>
            </div>
            <h3 className="font-serif text-xl sm:text-2xl font-normal text-neutral-900 dark:text-neutral-100 mt-2">
              Core Stacks & Frameworks
            </h3>
            <p className="text-xs font-mono text-neutral-600 dark:text-neutral-400 mt-1">
              Frontend architecture, mobile runtimes, and system languages.
            </p>
          </div>

          <div className="mt-6 space-y-5">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-600 dark:text-neutral-500 block mb-2">
                Languages
              </span>
              <div className="flex flex-wrap gap-2 sm:gap-2.5">
                {LANGUAGES.map((item) => (
                  <SkillBadge key={item.name} item={item} />
                ))}
              </div>
            </div>

            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-600 dark:text-neutral-500 block mb-2">
                Frameworks
              </span>
              <div className="flex flex-wrap gap-2 sm:gap-2.5">
                {FRAMEWORKS.map((item) => (
                  <SkillBadge key={item.name} item={item} />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Card 2: Data & Backend Architecture */}
        <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl border border-paper-border dark:border-carbon-border bg-paper-card dark:bg-carbon-card flex flex-col justify-between hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors shadow-sm">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
                02 / DATA & APIS
              </span>
              <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-paper-subtle dark:bg-carbon-subtle text-neutral-600 dark:text-neutral-300 border border-paper-border dark:border-carbon-border">
                {DATA_APIS.length} technologies
              </span>
            </div>
            <h3 className="font-serif text-xl sm:text-2xl font-normal text-neutral-900 dark:text-neutral-100 mt-2">
              Data & APIs
            </h3>
            <p className="text-xs font-mono text-neutral-600 dark:text-neutral-400 mt-1">
              Relational databases, real-time sync, and REST interfaces.
            </p>
          </div>

          <div className="mt-6">
            <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-600 dark:text-neutral-500 block mb-2">
              Databases & Services
            </span>
            <div className="flex flex-wrap gap-2 sm:gap-2.5">
              {DATA_APIS.map((item) => (
                <SkillBadge key={item.name} item={item} />
              ))}
            </div>
          </div>
        </div>

        {/* Card 3: Cloud & DevOps */}
        <div className="lg:col-span-6 p-6 sm:p-8 rounded-2xl border border-paper-border dark:border-carbon-border bg-paper-card dark:bg-carbon-card flex flex-col justify-between hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors shadow-sm">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
                03 / INFRASTRUCTURE
              </span>
              <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-paper-subtle dark:bg-carbon-subtle text-neutral-600 dark:text-neutral-300 border border-paper-border dark:border-carbon-border">
                {DEVOPS.length} technologies
              </span>
            </div>
            <h3 className="font-serif text-xl sm:text-2xl font-normal text-neutral-900 dark:text-neutral-100 mt-2">
              DevOps & Cloud
            </h3>
            <p className="text-xs font-mono text-neutral-600 dark:text-neutral-400 mt-1">
              Containerization, Linux systems, and automated CI/CD pipelines.
            </p>
          </div>

          <div className="mt-6">
            <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-600 dark:text-neutral-500 block mb-2">
              Systems & Platforms
            </span>
            <div className="flex flex-wrap gap-2 sm:gap-2.5">
              {DEVOPS.map((item) => (
                <SkillBadge key={item.name} item={item} />
              ))}
            </div>
          </div>
        </div>

        {/* Card 4: Developer Toolchain */}
        <div className="lg:col-span-6 p-6 sm:p-8 rounded-2xl border border-paper-border dark:border-carbon-border bg-paper-card dark:bg-carbon-card flex flex-col justify-between hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors shadow-sm">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
                04 / WORKFLOW
              </span>
              <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-paper-subtle dark:bg-carbon-subtle text-neutral-600 dark:text-neutral-300 border border-paper-border dark:border-carbon-border">
                {TOOLS.length} tools
              </span>
            </div>
            <h3 className="font-serif text-xl sm:text-2xl font-normal text-neutral-900 dark:text-neutral-100 mt-2">
              Developer Toolchain
            </h3>
            <p className="text-xs font-mono text-neutral-600 dark:text-neutral-400 mt-1">
              Version control, API debugging, visual prototyping, and modern IDEs.
            </p>
          </div>

          <div className="mt-6">
            <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-600 dark:text-neutral-500 block mb-2">
              Tools & Environment
            </span>
            <div className="flex flex-wrap gap-2 sm:gap-2.5">
              {TOOLS.map((item) => (
                <SkillBadge key={item.name} item={item} />
              ))}
            </div>
          </div>
        </div>
      </AnimatedContent>
    </section>
  );
}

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
