import React, { useState } from 'react';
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
  const [activeStep, setActiveStep] = useState(0);
  const collaboration = bio.collaboration;
  const photos = collaboration?.photos || [];
  const pillars = collaboration?.pillars || [];
  const activePhotoIndex = photos.length > 0 ? Math.min(activeStep, photos.length - 1) : 0;
  const activePhoto = photos[activePhotoIndex];

  return (
    <section id={SECTION_IDS.ABOUT} className="space-y-12 sm:space-y-16 scroll-mt-28 md:scroll-mt-32">
      <SectionHeader eyebrow="Approach" title="Built for Business" />

      {/* Top Tier: Profile Card & Core Philosophy */}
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
            <h3 className="font-sans text-xl sm:text-2xl font-normal tracking-tight text-neutral-800 dark:text-neutral-200 leading-snug">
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

      {/* Bottom Tier: In-Practice Client Discovery Showcase */}
      {collaboration ? (
        <div className="pt-8 sm:pt-12 border-t border-paper-border dark:border-carbon-border space-y-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-600 dark:text-neutral-400">
              {collaboration.eyebrow}
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-normal text-neutral-900 dark:text-neutral-100 mt-1">
              {collaboration.headline}
            </h3>
          </div>

          {/* Step-Synced Split Dossier: Discovery Pillars & Meeting Visuals */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            {/* Left: Interactive 01-03 Discovery Index */}
            {pillars.length > 0 ? (
              <div className="lg:col-span-5 flex flex-col justify-between gap-3">
                {pillars.map((pillar, idx) => {
                  const isActive = idx === activeStep;
                  return (
                    <button
                      key={pillar.step}
                      type="button"
                      onClick={() => setActiveStep(idx)}
                      aria-pressed={isActive}
                      className={`group text-left w-full p-4 sm:p-5 rounded-xl border transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 dark:focus-visible:ring-neutral-600 ${
                        isActive
                          ? 'bg-paper-card dark:bg-carbon-card border-neutral-900 dark:border-neutral-100 shadow-sm'
                          : 'bg-paper-subtle/50 dark:bg-carbon-subtle/40 border-paper-border dark:border-carbon-border hover:border-neutral-400 dark:hover:border-neutral-600 hover:bg-paper-card/70 dark:hover:bg-carbon-card/70'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3 mb-1.5">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span
                            className={`text-xs font-mono font-semibold px-1.5 py-0.5 rounded transition-colors ${
                              isActive
                                ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900'
                                : 'bg-neutral-200/70 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400'
                            }`}
                          >
                            {pillar.step}
                          </span>
                          <h4
                            className={`font-mono text-xs font-semibold uppercase tracking-wider truncate transition-colors ${
                              isActive
                                ? 'text-neutral-900 dark:text-neutral-100'
                                : 'text-neutral-700 dark:text-neutral-300 group-hover:text-neutral-900 dark:group-hover:text-neutral-100'
                            }`}
                          >
                            {pillar.title}
                          </h4>
                        </div>
                        <span
                          aria-hidden="true"
                          className={`text-xs font-mono transition-opacity ${
                            isActive
                              ? 'opacity-100 text-neutral-900 dark:text-neutral-100'
                              : 'opacity-0 group-hover:opacity-60 text-neutral-500'
                          }`}
                        >
                          →
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed font-sans">
                        {pillar.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            ) : null}

            {/* Right: Synced Framed Photo & Editorial Field Caption */}
            {photos.length > 0 ? (
              <div className="lg:col-span-7 flex flex-col">
                <div className="relative flex-1 min-h-[260px] sm:min-h-[340px] lg:min-h-full aspect-[4/3] lg:aspect-auto rounded-2xl border border-paper-border dark:border-carbon-border bg-paper-card dark:bg-carbon-card overflow-hidden shadow-md">
                  {photos.map((photo, idx) => {
                    const isVisible = idx === activePhotoIndex;
                    return (
                      <img
                        key={photo.src}
                        src={photo.src}
                        alt={photo.alt}
                        loading="eager"
                        decoding="async"
                        aria-hidden={!isVisible}
                        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
                          isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
                        }`}
                      />
                    );
                  })}

                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/30 to-transparent pointer-events-none"
                  />

                  <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 z-10 flex items-center justify-between gap-3 text-xs font-mono text-white/95">
                    <span className="px-2.5 py-1 rounded-md bg-black/65 backdrop-blur-md border border-white/10 truncate">
                      {activePhoto?.caption}
                    </span>
                    <span className="px-2 py-1 rounded-md bg-black/65 backdrop-blur-md border border-white/10 shrink-0 tabular-nums">
                      {String(activePhotoIndex + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
                    </span>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </section>
  );
}

export default React.memo(AboutSection);
