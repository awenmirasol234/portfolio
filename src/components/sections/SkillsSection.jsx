import React from 'react';
import { skills } from '../../../data/index.js';
import AnimatedContent from '../ui/AnimatedContent';

export default function SkillsSection() {
  return (
    <section id="skills" className="space-y-8 scroll-mt-28 md:scroll-mt-32">
      <div className="pb-4 border-b border-paper-border dark:border-carbon-border">
        <span className="text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
          Skills
        </span>
        <h2 className="font-serif text-3xl md:text-4xl font-normal text-neutral-900 dark:text-neutral-50 mt-1">
          Technical Matrix
        </h2>
      </div>

      <AnimatedContent
        trigger="scroll"
        distance={35}
        duration={0.8}
        stagger={0.1}
        threshold={0.1}
        className="divide-y divide-paper-border dark:divide-carbon-border border-b border-paper-border dark:border-carbon-border"
      >
        {skills.map((category) => (
          <div
            key={category.category}
            className="py-6 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start"
          >
            <div className="lg:col-span-4">
              <h3 className="font-serif text-xl sm:text-2xl font-normal text-neutral-900 dark:text-neutral-100">
                {category.category}
              </h3>
            </div>

            <div className="lg:col-span-8 flex flex-wrap gap-2 sm:gap-2.5">
              {category.items.map((item) => (
                <div
                  key={item.name}
                  className="group flex items-center space-x-2.5 px-3.5 py-2 rounded-lg border border-paper-border dark:border-carbon-border bg-paper-card dark:bg-carbon-card hover:border-neutral-400 dark:hover:border-neutral-500 hover:-translate-y-0.5 transition-all shadow-sm"
                >
                  <div className="w-5 h-5 flex items-center justify-center">
                    <img src={item.icon} alt={item.name} className="w-4 h-4 object-contain" />
                  </div>
                  <span className="text-xs font-mono font-medium text-neutral-800 dark:text-neutral-200">
                    {item.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </AnimatedContent>
    </section>
  );
}

