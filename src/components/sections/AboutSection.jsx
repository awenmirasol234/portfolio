import React from 'react';
import { ArrowUpRightIcon } from '@/components/ui/Icons';
import SectionHeader from '@/components/ui/SectionHeader';
import { bio } from '@/data/bio';
import { SECTION_IDS } from '@/data/navigation';
import { useTheme } from '@/context/ThemeContext';
import ProfileCard from '@/components/ui/ProfileCard';

// Stable contact handler to avoid ProfileCard re-renders
const handleContactClick = () => {
  window.location.href = `mailto:${bio.email}`;
};

function AboutSection() {
  const { theme } = useTheme();
  return (
    <section id={SECTION_IDS.ABOUT} className="space-y-8 scroll-mt-28 md:scroll-mt-32">
      <SectionHeader eyebrow="Approach" title="Built for Business" />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 lg:gap-12 items-start md:items-center">
        <div className="md:col-span-5 lg:col-span-5 flex justify-center md:justify-start w-full">
          <div className="w-full max-w-[340px] overflow-hidden rounded-2xl">
            <ProfileCard
              name={bio.name}
              title={bio.role}
              handle={bio.handle}
              status={bio.status}
              statusColor="#22c55e"
              contactText="Email"
              avatarUrl={bio.avatar}
              iconPattern={true}
              holo={0.75}
              glare={0.45}
              tiltStrength={12}
              parallax={8}
              radius={16}
              enableTilt={true}
              intro={false}
              showUserInfo={true}
              theme={theme}
              className="mx-auto md:mx-0"
              onContactClick={handleContactClick}
            />
          </div>
        </div>

        <div className="md:col-span-7 lg:col-span-7 space-y-6">
          <div className="space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-600 dark:text-neutral-500">
              Philosophy & Execution
            </span>
            <h3 className="font-sans text-2xl sm:text-3xl font-normal tracking-tight text-neutral-800 dark:text-neutral-200 leading-snug">
              “{bio.aboutQuote}”
            </h3>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <a
              href={bio.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-md bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900 text-xs font-mono uppercase tracking-wider font-semibold hover:opacity-90 transition-opacity inline-flex items-center"
            >
              <span>View Full CV / Background</span>
              <ArrowUpRightIcon />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default React.memo(AboutSection);
