import React, { memo } from 'react';
import AnimatedContent from '@/components/ui/AnimatedContent';
import SectionHeader from '@/components/ui/SectionHeader';
import { faqs } from '@/data/faqs';

const FaqItem = memo(function FaqItem({ faq }) {
  return (
    <details className="group p-5 rounded-xl border border-paper-border dark:border-carbon-border bg-paper-card dark:bg-carbon-card cursor-pointer transition-colors open:bg-neutral-100/50 dark:open:bg-neutral-900/50">
      <summary className="font-serif text-base font-normal text-neutral-900 dark:text-neutral-100 flex items-center justify-between list-none">
        <span>{faq.question}</span>
        <span className="text-xs font-mono text-neutral-400 group-open:rotate-180 transition-transform">
          ↓
        </span>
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
      distance={30}
      duration={0.5}
      delay={0.05}
      threshold={0.02}
      className="lg:col-span-7 space-y-6"
    >
      <SectionHeader eyebrow="Queries" title="Frequently Asked Questions" bordered={false} compact />

      <div className="space-y-3">
        {faqs.map((faq) => (
          <FaqItem key={faq.id} faq={faq} />
        ))}
      </div>
    </AnimatedContent>
  );
}

export default memo(FaqPanel);
