import React from 'react';
import { bio } from '@/data/bio';
import { SECTION_IDS } from '@/data/navigation';
import AnimatedContent from '@/components/ui/AnimatedContent';

function HeroSection() {
  const hero = bio.hero || {};

  return (
    <section id="top" className="space-y-8">
      <AnimatedContent
        trigger="scroll"
        distance={30}
        duration={0.9}
        stagger={0.12}
        className="space-y-6 max-w-4xl"
      >
        <div className="inline-flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-neutral-600 dark:text-neutral-400">
          <span>{hero.eyebrow || bio.location}</span>
        </div>
        <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-normal leading-[1.06] tracking-tight text-neutral-900 dark:text-neutral-50 break-words">
          <span className="sr-only">Al Duane Mirasol — Software Developer in Cebu, Philippines. </span>
          {hero.headlinePrefix}
          <span className="italic font-light">{hero.headlineItalic}</span>
          {hero.headlineSuffix}
        </h1>
        <p className="text-lg sm:text-xl text-neutral-600 dark:text-neutral-400 font-normal leading-relaxed max-w-2xl pt-2">
          {bio.bio}
        </p>
      </AnimatedContent>

      <AnimatedContent
        trigger="scroll"
        distance={25}
        duration={0.8}
        delay={0.35}
      >
        <div className="flex flex-wrap items-center gap-3 pt-4">
          <a
            href={`#${SECTION_IDS.PROJECTS}`}
            className="px-6 py-3 rounded-md bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900 text-xs font-mono uppercase tracking-wider font-semibold hover:opacity-90 transition-opacity"
          >
            {hero.ctaPrimary}
          </a>
          <a
            href={`#${SECTION_IDS.CONTACT}`}
            className="px-5 py-3 rounded-md border border-paper-border dark:border-carbon-border hover:bg-neutral-200/50 dark:hover:bg-neutral-800/50 text-xs font-mono uppercase tracking-wider transition-colors inline-flex items-center"
          >
            <span>{hero.ctaSecondary}</span>
          </a>
        </div>
      </AnimatedContent>
    </section>
  );
}

export default React.memo(HeroSection);
