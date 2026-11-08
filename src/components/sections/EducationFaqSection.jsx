import React from 'react';
import BorderGlow from '@/components/ui/BorderGlow';
import AnimatedContent from '@/components/ui/AnimatedContent';
import { education } from '@/data/education';
import { faqs } from '@/data/faqs';
import { useTheme } from '@/context/ThemeContext';

// Hoist static color arrays to module scope to maintain stable object references (rerender-memo-with-default-value)
const DARK_BORDER_COLORS = ['#71717a', '#a1a1aa', '#e4e4e7'];
const LIGHT_BORDER_COLORS = ['#d4d4d8', '#a1a1aa', '#71717a'];

function EducationFaqSection() {
  const { isDark } = useTheme();
  return (
    <section id="education" className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-16 md:pt-20 border-t border-paper-border dark:border-carbon-border scroll-mt-28 md:scroll-mt-32">
      {/* Education Column */}
      <AnimatedContent
        trigger="scroll"
        distance={40}
        duration={0.8}
        threshold={0.1}
        className="lg:col-span-5 space-y-6"
      >
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
            Academic
          </span>
          <h2 className="font-serif text-2xl md:text-3xl font-normal text-neutral-900 dark:text-neutral-50 mt-1">
            Education
          </h2>
        </div>

        <div className="space-y-4">
          {education.map((edu) => (
            <BorderGlow
              key={edu.id}
              edgeSensitivity={30}
              glowColor={isDark ? '0 0% 90%' : '240 5% 40%'}
              backgroundColor={isDark ? '#141416' : '#FFFFFF'}
              borderRadius={16}
              glowRadius={32}
              glowIntensity={isDark ? 1.0 : 0.65}
              coneSpread={28}
              animated={false}
              colors={isDark ? DARK_BORDER_COLORS : LIGHT_BORDER_COLORS}
              className="w-full transition-colors"
            >
              <div className="p-6 space-y-3">
                <div className="flex items-start sm:items-center space-x-4">
                  <img
                    src={edu.logo}
                    alt={edu.institution}
                    className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white p-1.5 border border-neutral-300 dark:border-neutral-700 shadow-sm flex-shrink-0 object-contain"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="min-w-0">
                    <h3 className="font-serif text-lg font-normal text-neutral-900 dark:text-neutral-100 leading-snug">
                      {edu.institution}
                    </h3>
                    <p className="text-xs font-mono text-neutral-500 dark:text-neutral-400 mt-0.5">
                      {edu.location}
                    </p>
                  </div>
                </div>

                <div className="pt-2 border-t border-neutral-100 dark:border-neutral-800 text-sm">
                  <p className="font-medium text-neutral-800 dark:text-neutral-200">
                    {edu.degree} in {edu.field}
                  </p>
                  <p className="text-xs font-mono text-neutral-500 mt-1">
                    {edu.startYear} — {edu.endYear || 'Present'} ({edu.status})
                  </p>
                  <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-2 leading-relaxed">
                    {edu.description}
                  </p>
                </div>
              </div>
            </BorderGlow>
          ))}
        </div>
      </AnimatedContent>

      {/* FAQs Column */}
      <AnimatedContent
        trigger="scroll"
        distance={40}
        duration={0.8}
        delay={0.15}
        threshold={0.1}
        className="lg:col-span-7 space-y-6"
      >
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
            Queries
          </span>
          <h2 className="font-serif text-2xl md:text-3xl font-normal text-neutral-900 dark:text-neutral-50 mt-1">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq) => (
            <details
              key={faq.id}
              className="group p-5 rounded-xl border border-paper-border dark:border-carbon-border bg-paper-card dark:bg-carbon-card cursor-pointer transition-colors open:bg-neutral-100/50 dark:open:bg-neutral-900/50"
            >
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
          ))}
        </div>
      </AnimatedContent>
    </section>
  );
}

export default React.memo(EducationFaqSection);
