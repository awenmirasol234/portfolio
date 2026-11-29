import React, { memo } from 'react';
import AnimatedContent from '@/components/ui/AnimatedContent';
import SectionHeader from '@/components/ui/SectionHeader';
import { ChevronDownIcon } from '@/components/ui/Icons';
import { faqs } from '@/data/faqs';

const FaqItem = memo(function FaqItem({ faq }) {
  return (
    <details className="group p-5 rounded-xl border border-paper-border dark:border-carbon-border bg-paper-card dark:bg-carbon-card cursor-pointer transition-colors open:bg-neutral-100/50 dark:open:bg-neutral-900/50">
      <summary className="font-serif text-base font-normal text-neutral-900 dark:text-neutral-100 flex items-center justify-between gap-3 list-none">
        <span>{faq.question}</span>
        <ChevronDownIcon className="w-4 h-4 shrink-0 text-neutral-400 group-open:rotate-180 transition-transform" />
      </summary>
      <p className="mt-4 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed font-sans border-t border-neutral-200/50 dark:border-neutral-800/50 pt-3">
        {faq.answer}
      </p>
    </details>
  );
});

function FaqPanel() {
  return (
    <AnimatedContent
      trigger="scroll"
      distance={16}
      duration={0.35}
      threshold={0}
      className="lg:col-span-7 space-y-6"
    >
      <SectionHeader eyebrow="Good to Know" title="Frequently Asked Questions" bordered={false} compact />

      <div className="space-y-3">
        {faqs.map((faq) => (
          <FaqItem key={faq.id} faq={faq} />
        ))}
      </div>
    </AnimatedContent>
  );
}

export default memo(FaqPanel);
