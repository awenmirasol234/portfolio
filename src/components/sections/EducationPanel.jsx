import { memo } from 'react';
import BorderGlow from '@/components/ui/BorderGlow/BorderGlow';
import AnimatedContent from '@/components/ui/AnimatedContent';
import SectionHeader from '@/components/ui/SectionHeader';
import { education } from '@/data/education';
import { useTheme } from '@/context/ThemeContext';

const DARK_BORDER_COLORS = ['#71717a', '#a1a1aa', '#e4e4e7'];
const LIGHT_BORDER_COLORS = ['#d4d4d8', '#a1a1aa', '#71717a'];

const EducationCard = memo(function EducationCard({ edu, isDark }) {
  let glowColor = '240 5% 40%';
  let backgroundColor = '#FFFFFF';
  let glowIntensity = 0.65;
  let colors = LIGHT_BORDER_COLORS;
  if (isDark) {
    glowColor = '0 0% 90%';
    backgroundColor = '#141416';
    glowIntensity = 1.0;
    colors = DARK_BORDER_COLORS;
  }

  let locationContent = null;
  if (edu.location) {
    locationContent = (
      <p className="text-xs font-mono text-neutral-500 dark:text-neutral-400">
        {edu.location}
      </p>
    );
  }

  let majorContent = null;
  if (edu.major) {
    majorContent = (
      <p className="text-xs font-mono text-neutral-500 dark:text-neutral-400">
        {edu.major}
      </p>
    );
  }

  return (
    <BorderGlow
      edgeSensitivity={30}
      glowColor={glowColor}
      backgroundColor={backgroundColor}
      borderRadius={16}
      glowRadius={32}
      glowIntensity={glowIntensity}
      coneSpread={28}
      animated={false}
      colors={colors}
      className="w-full transition-colors"
    >
      <div className="p-6 space-y-4">
        <div className="flex items-start gap-3.5">
          <img
            src={edu.logo}
            alt={edu.institution}
            width="56"
            height="56"
            className="w-14 h-14 flex-shrink-0 object-contain mt-0.5"
            loading="lazy"
            decoding="async"
            fetchPriority="low"
          />
          <div className="min-w-0 space-y-1">
            <h3 className="font-serif text-lg font-normal text-neutral-900 dark:text-neutral-100 leading-snug">
              {edu.institution}
            </h3>
            {locationContent}
          </div>
        </div>

        <div className="pt-3.5 border-t border-paper-border dark:border-carbon-border space-y-1">
          <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100 leading-snug">
            {edu.degree} in {edu.field}
          </p>
          {majorContent}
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
      distance={16}
      duration={0.35}
      threshold={0}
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
