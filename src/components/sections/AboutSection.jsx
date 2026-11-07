import React, { Suspense, lazy } from 'react';
import { ArrowUpRightIcon } from '@/components/ui/Icons';
import { bio } from '@/data/bio';
import { useTheme } from '@/context/ThemeContext';

const ProfileCard = lazy(() => import('@/components/ui/ProfileCard'));

// Hoist static contact callback to module scope to preserve ProfileCard memoization (rerender-memo-with-default-value)
const handleContactClick = () => {
  window.location.href = `mailto:${bio.email}`;
};

// Aspect-ratio placeholder prevents Cumulative Layout Shift (CLS) on initial load (async-suspense-boundaries)
const ProfileCardFallback = (
  <div
    className="w-full aspect-[340/480] rounded-2xl bg-paper-card dark:bg-carbon-card border border-paper-border dark:border-carbon-border animate-pulse"
    aria-hidden="true"
  />
);

function AboutSection() {
  const { theme } = useTheme();
  return (
    <section id="about" className="space-y-8 scroll-mt-28 md:scroll-mt-32">
      <div className="pb-4 border-b border-paper-border dark:border-carbon-border">
        <span className="text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
          Profile
        </span>
        <h2 className="font-serif text-3xl md:text-4xl font-normal text-neutral-900 dark:text-neutral-50 mt-1">
          About the Developer
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 lg:gap-12 items-start">
        {/* Editorial Portrait Card: Interactive Profile Card */}
        <div className="md:col-span-5 lg:col-span-5 flex justify-center md:justify-start w-full">
          <div className="w-full max-w-[340px] overflow-hidden rounded-2xl">
            <Suspense fallback={ProfileCardFallback}>
              <ProfileCard
                name={bio.name}
                title={bio.role}
                handle="awenmirasol234"
                status="Available for roles"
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
                intro={true}
                showUserInfo={true}
                enableMobileTilt={false}
                theme={theme}
                className="mx-auto md:mx-0"
                onContactClick={handleContactClick}
              />
            </Suspense>
          </div>
        </div>

        {/* Editorial Background & Philosophy */}
        <div className="md:col-span-7 lg:col-span-7 space-y-6">
          <div className="space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-400 dark:text-neutral-500">
              Background & Approach
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-normal text-neutral-900 dark:text-neutral-100 leading-snug">
              Building practical software designed to solve real-world problems.
            </h3>
          </div>

          <p className="text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
            {bio.bio}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-paper-border dark:border-carbon-border text-xs font-mono">
            <div className="p-4 rounded-lg bg-paper-card dark:bg-carbon-card border border-paper-border dark:border-carbon-border space-y-1">
              <span className="text-neutral-400 uppercase">Focus Areas</span>
              <p className="font-medium text-neutral-800 dark:text-neutral-200">
                Mobile Apps, Full-Stack APIs & DevOps
              </p>
            </div>
            <div className="p-4 rounded-lg bg-paper-card dark:bg-carbon-card border border-paper-border dark:border-carbon-border space-y-1">
              <span className="text-neutral-400 uppercase">Education</span>
              <p className="font-medium text-neutral-800 dark:text-neutral-200">
                BS in Information Technology (CTU)
              </p>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <a
              href={bio.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-md bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900 text-xs font-mono uppercase tracking-wider font-semibold hover:opacity-90 transition-opacity inline-flex items-center"
            >
              <span>View Full CV</span>
              <ArrowUpRightIcon />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default React.memo(AboutSection);
