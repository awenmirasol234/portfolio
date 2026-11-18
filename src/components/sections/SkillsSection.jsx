import React, { useState, useMemo } from 'react';
import { skills, skillsIntro } from '@/data/skills';
import { SECTION_IDS } from '@/data/navigation';
import AnimatedContent from '@/components/ui/AnimatedContent';
import SectionHeader from '@/components/ui/SectionHeader';
import Marquee from '@/components/ui/Marquee';

function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState('all');

  // Flatten all skills into a unified list with category annotations
  const allSkills = useMemo(() => {
    return skills.flatMap((group) =>
      (group.items || []).map((item) => ({
        ...item,
        category: group.category,
      }))
    );
  }, []);

  // Filter categories with total count
  const categories = useMemo(() => {
    return [
      { label: 'All', value: 'all', count: allSkills.length },
      ...skills.map((group) => ({
        label: group.category,
        value: group.category,
        count: group.items?.length || 0,
      })),
    ];
  }, [allSkills]);

  // Distribute skills evenly across three balanced tracks (9 items per row)
  const { row1, row2, row3 } = useMemo(() => {
    const r1 = [];
    const r2 = [];
    const r3 = [];
    allSkills.forEach((item, index) => {
      if (index % 3 === 0) {
        r1.push(item);
      } else if (index % 3 === 1) {
        r2.push(item);
      } else {
        r3.push(item);
      }
    });
    return { row1: r1, row2: r2, row3: r3 };
  }, [allSkills]);

  const handleCategoryClick = (catValue) => {
    setActiveCategory((prev) => (prev === catValue ? 'all' : catValue));
  };

  return (
    <section id={SECTION_IDS.SKILLS} className="space-y-8 scroll-mt-28 md:scroll-mt-32">
      <SectionHeader
        eyebrow={skillsIntro?.eyebrow || 'Skills'}
        title={
          <>
            <span>{skillsIntro?.title || 'Tools & Technologies'}</span>
            <span className="block text-2xl sm:text-3xl font-light italic text-neutral-500 dark:text-neutral-400 mt-0.5">
              {skillsIntro?.subtitle || 'I Use'}
            </span>
          </>
        }
      />

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {categories.map((cat) => {
          const isActive = activeCategory === cat.value;
          return (
            <button
              key={cat.value}
              type="button"
              onClick={() => handleCategoryClick(cat.value)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 dark:focus-visible:ring-neutral-600 ${
                isActive
                  ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900 font-semibold shadow-sm'
                  : 'bg-paper-card dark:bg-carbon-card text-neutral-600 dark:text-neutral-400 border border-paper-border dark:border-carbon-border hover:border-neutral-400 dark:hover:border-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100'
              }`}
            >
              <span>{cat.label}</span>
              <span className={`ml-1.5 text-[11px] ${isActive ? 'opacity-80' : 'text-neutral-400 dark:text-neutral-500'}`}>
                ({cat.count})
              </span>
            </button>
          );
        })}
      </div>

      {/* Direct Infinite Logo Marquee without gradients or wrappers */}
      <AnimatedContent
        trigger="scroll"
        distance={25}
        duration={0.5}
        threshold={0.05}
        className="space-y-3.5 sm:space-y-4"
      >
        {/* Row 1: Leftward Infinite Track */}
        <Marquee direction="left" duration={80} pauseOnHover={true}>
          {row1.map((item) => (
            <MarqueeBadge
              key={item.name}
              item={item}
              isHighlighted={activeCategory === item.category}
              isDimmed={activeCategory !== 'all' && activeCategory !== item.category}
            />
          ))}
        </Marquee>

        {/* Row 2: Rightward Infinite Track */}
        <Marquee direction="right" duration={90} pauseOnHover={true}>
          {row2.map((item) => (
            <MarqueeBadge
              key={item.name}
              item={item}
              isHighlighted={activeCategory === item.category}
              isDimmed={activeCategory !== 'all' && activeCategory !== item.category}
            />
          ))}
        </Marquee>

        {/* Row 3: Leftward Infinite Track */}
        <Marquee direction="left" duration={72} pauseOnHover={true}>
          {row3.map((item) => (
            <MarqueeBadge
              key={item.name}
              item={item}
              isHighlighted={activeCategory === item.category}
              isDimmed={activeCategory !== 'all' && activeCategory !== item.category}
            />
          ))}
        </Marquee>
      </AnimatedContent>
    </section>
  );
}

const MarqueeBadge = React.memo(function MarqueeBadge({ item, isHighlighted, isDimmed }) {
  return (
    <div
      className={`group/badge flex items-center gap-3 px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl border transition-[opacity,background-color,border-color] duration-200 shrink-0 select-none ${
        isHighlighted
          ? 'bg-paper-subtle dark:bg-carbon-subtle border-neutral-900/40 dark:border-neutral-100/40 shadow-md ring-1 ring-neutral-900/10 dark:ring-neutral-100/10 opacity-100'
          : isDimmed
            ? 'bg-paper-subtle/30 dark:bg-carbon-subtle/30 border-paper-border/40 dark:border-carbon-border/40 opacity-25 grayscale'
            : 'bg-paper-subtle/80 dark:bg-carbon-subtle/80 border-paper-border dark:border-carbon-border hover:bg-paper-card dark:hover:bg-carbon-card hover:border-neutral-400 dark:hover:border-neutral-500 shadow-sm opacity-100'
      }`}
    >
      <div className="w-5 h-5 flex items-center justify-center shrink-0">
        <img
          src={item.icon}
          alt={item.name}
          width="20"
          height="20"
          className="w-5 h-5 object-contain transition-transform duration-200 group-hover/badge:scale-110"
          loading="eager"
          decoding="async"
        />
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
