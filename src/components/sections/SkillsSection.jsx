import React from 'react';
import { skills, skillsIntro } from '@/data/skills';
import { SECTION_IDS } from '@/data/navigation';
import AnimatedContent from '@/components/ui/AnimatedContent';
import SectionHeader from '@/components/ui/SectionHeader';
import { useNearViewport } from '@/hooks/useNearViewport';
import Marquee from '@/components/ui/Marquee/Marquee';

const ALL_SKILLS = skills.flatMap((group) =>
  (group.items || []).map((item) => ({
    ...item,
    category: group.category,
  }))
);

const SKILL_ROWS = ALL_SKILLS.reduce(
  (acc, item, index) => {
    acc[index % 3].push(item);
    return acc;
  },
  [[], [], []]
);

function SkillsSection() {
  const [sectionRef, ready] = useNearViewport();
  const [row1, row2, row3] = SKILL_ROWS;

  return (
    <section ref={sectionRef} id={SECTION_IDS.SKILLS} className="space-y-8 scroll-mt-28 md:scroll-mt-32">
      <SectionHeader
        eyebrow={skillsIntro?.eyebrow || 'Skills'}
        title={
          <>
            <span>{skillsIntro?.title || 'Tools & Technologies'}</span>
            <span className="block text-base sm:text-lg font-light italic text-neutral-500 dark:text-neutral-400 mt-1">
              {skillsIntro?.subtitle || 'I Use'}
            </span>
          </>
        }
      />

      <AnimatedContent
        trigger="scroll"
        distance={16}
        duration={0.35}
        threshold={0}
        className="space-y-3.5 sm:space-y-4"
      >
        <Marquee ready={ready} direction="left" duration={80} pauseOnHover={true}>
          {row1.map((item) => (
            <MarqueeBadge key={item.name} item={item} ready={ready} />
          ))}
        </Marquee>

        <Marquee ready={ready} direction="right" duration={90} pauseOnHover={true}>
          {row2.map((item) => (
            <MarqueeBadge key={item.name} item={item} ready={ready} />
          ))}
        </Marquee>

        <Marquee ready={ready} direction="left" duration={72} pauseOnHover={true}>
          {row3.map((item) => (
            <MarqueeBadge key={item.name} item={item} ready={ready} />
          ))}
        </Marquee>
      </AnimatedContent>
    </section>
  );
}

const MarqueeBadge = React.memo(function MarqueeBadge({ item, ready }) {
  return (
    <div className="group/badge flex items-center gap-3 px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl border transition-[background-color,border-color] duration-200 shrink-0 select-none bg-paper-subtle/80 dark:bg-carbon-subtle/80 border-paper-border dark:border-carbon-border hover:bg-paper-card dark:hover:bg-carbon-card hover:border-neutral-400 dark:hover:border-neutral-500 shadow-sm">
      <div className="w-5 h-5 flex items-center justify-center shrink-0">
        {ready && <img
          src={item.icon}
          alt=""
          width="20"
          height="20"
          className="w-5 h-5 object-contain transition-transform duration-200 group-hover/badge:scale-110"
          loading="lazy"
          fetchPriority="low"
          decoding="async"
        />}
      </div>
      <div className="flex flex-col text-left">
        <span className="text-xs sm:text-sm font-mono font-medium text-neutral-900 dark:text-neutral-100 leading-tight">
          {item.name}
        </span>
        <span className="text-[10px] font-mono text-neutral-500 dark:text-neutral-400 uppercase tracking-wider leading-none mt-0.5">
          {item.category}
        </span>
      </div>
    </div>
  );
});

export default React.memo(SkillsSection);
