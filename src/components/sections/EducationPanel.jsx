import React, { memo } from 'react';
import BorderGlow from '@/components/ui/BorderGlow';
import AnimatedContent from '@/components/ui/AnimatedContent';
import SectionHeader from '@/components/ui/SectionHeader';
import { education } from '@/data/education';
import { useTheme } from '@/context/ThemeContext';

const DARK_BORDER_COLORS = ['#71717a', '#a1a1aa', '#e4e4e7'];
const LIGHT_BORDER_COLORS = ['#d4d4d8', '#a1a1aa', '#71717a'];

const EducationCard = memo(function EducationCard({ edu, isDark }) {
  return (
    <BorderGlow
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
            width="64"
            height="64"
            className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white p-1.5 border border-neutral-300 dark:border-neutral-700 shadow-sm flex-shrink-0 object-contain"
            loading="eager"
            decoding="async"
            fetchPriority="low"
          />
          <div className="min-w-0">
            <h3 className="font-serif text-lg font-normal text-neutral-900 dark:text-neutral-100 leading-snug">
              {edu.institution}
            </h3>
            <p className="text-xs font-mono text-neutral-600 dark:text-neutral-400 mt-0.5">
              {edu.location}
            </p>
          </div>
        </div>

        <div className="pt-2 border-t border-neutral-100 dark:border-neutral-800 text-sm">
          <p className="font-medium text-neutral-800 dark:text-neutral-200">
            {edu.degree} in {edu.field}
          </p>
          {edu.major ? (
            <p className="text-xs font-medium text-neutral-600 dark:text-neutral-400 mt-0.5">
              {edu.major}
            </p>
          ) : null}
          <p className="text-xs font-mono text-neutral-500 mt-1">
            {edu.startYear} — {edu.endYear || 'Present'} ({edu.status})
          </p>
          <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-2 leading-relaxed">
            {edu.description}
          </p>
        </div>
      </div>
    </BorderGlow>
  );
});

function EducationPanel() {
  const { isDark } = useTheme();

  return (
    <AnimatedContent
      trigger="scroll"
      distance={30}
      duration={0.5}
      threshold={0.02}
      className="lg:col-span-5 space-y-6"
    >
      <SectionHeader eyebrow="Academic" title="Education" bordered={false} compact />

      <div className="space-y-4">
        {education.map((edu) => (
          <EducationCard key={edu.id} edu={edu} isDark={isDark} />
        ))}
      </div>
    </AnimatedContent>
  );
}

export default memo(EducationPanel);
