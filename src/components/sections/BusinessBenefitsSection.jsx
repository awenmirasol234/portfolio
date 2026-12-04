import React from 'react';
import { businessBenefits } from '@/data/businessBenefits';
import AnimatedContent from '@/components/ui/AnimatedContent';
import SectionHeader from '@/components/ui/SectionHeader';
import { ServiceIcon } from '@/components/ui/Icons';

function BusinessBenefitsSection() {
  return (
    <section className="space-y-8">
      <SectionHeader eyebrow="Business Value" title="What This Means for Your Business" />

      <AnimatedContent
        trigger="scroll"
        distance={16}
        duration={0.35}
        stagger={0.06}
        threshold={0}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
      >
        {businessBenefits.map((benefit) => (
          <article
            key={benefit.title}
            className="min-w-0 rounded-2xl border border-paper-border dark:border-carbon-border bg-paper-card dark:bg-carbon-card p-5 sm:p-6 shadow-sm transition-[border-color,background-color] duration-200 hover:border-neutral-400 dark:hover:border-neutral-600"
          >
            <div className="w-9 h-9 flex items-center justify-center rounded-lg border border-paper-border dark:border-carbon-border text-neutral-700 dark:text-neutral-300 bg-paper-subtle dark:bg-carbon-subtle">
              <ServiceIcon name={benefit.icon} className="w-4 h-4" />
            </div>
            <h3 className="mt-5 font-serif text-xl font-normal leading-snug text-neutral-900 dark:text-neutral-100">
              {benefit.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
              {benefit.description}
            </p>
          </article>
        ))}
      </AnimatedContent>
    </section>
  );
}

export default React.memo(BusinessBenefitsSection);
