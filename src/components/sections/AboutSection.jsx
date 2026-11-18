import React from 'react';
import { ArrowUpRightIcon } from '@/components/ui/Icons';
import SectionHeader from '@/components/ui/SectionHeader';
import ImageCarousel from '@/components/ui/ImageCarousel';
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
  const collaboration = bio.collaboration;
  const photos = collaboration?.photos || [];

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

      {/* Bottom Tier: In-Practice Client Discovery Showcase */}
      {collaboration ? (
        <div className="pt-8 sm:pt-12 border-t border-paper-border dark:border-carbon-border space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-neutral-600 dark:text-neutral-400">
                {collaboration.eyebrow}
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-normal text-neutral-900 dark:text-neutral-100 mt-1">
                {collaboration.headline}
              </h3>
            </div>
            {collaboration.description ? (
              <p className="text-xs sm:text-sm font-sans text-neutral-600 dark:text-neutral-400 max-w-md leading-relaxed">
                {collaboration.description}
              </p>
            ) : null}
          </div>

          {/* Client Meeting Feature Photo Gallery (Single or Multi-slide) */}
          {photos.length > 0 ? (
            <ImageCarousel
              images={photos}
              title="Client meeting photo gallery"
              aspectRatio="aspect-[4/3] sm:aspect-[16/10] md:aspect-[16/9]"
              className="rounded-2xl border border-paper-border dark:border-carbon-border bg-paper-card dark:bg-carbon-card shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 dark:focus-visible:ring-neutral-600"
              showScrim={true}
              hideNavOnDesktopUnlessHover={true}
              renderBottomBar={({ currentItem, currentIndex, count, goTo }) => (
                <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 z-20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 text-xs font-mono text-white/95 pointer-events-none">
                  <span className="flex items-center gap-2 px-2.5 py-1 rounded-md bg-black/65 backdrop-blur-md border border-white/10 shadow-sm transition-opacity duration-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                    <span className="truncate max-w-[220px] sm:max-w-md">{currentItem.caption}</span>
                  </span>

                  <div className="flex items-center gap-2 self-end sm:self-auto pointer-events-auto">
                    {count > 1 ? (
                      <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/10">
                        {photos.map((_, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={(e) => goTo(i, e)}
                            aria-label={`Go to slide ${i + 1}`}
                            className={`h-1.5 rounded-full transition-[background-color,width] duration-200 ${
                              i === currentIndex ? 'w-4 bg-white' : 'w-1.5 bg-white/40 hover:bg-white/70'
                            }`}
                          />
                        ))}
                      </div>
                    ) : null}

                    {currentItem.location ? (
                      <span className="hidden sm:inline-block px-2.5 py-1 rounded-md bg-black/65 backdrop-blur-md border border-white/10 text-[11px] uppercase tracking-wider text-neutral-300">
                        {currentItem.location}
                      </span>
                    ) : null}

                    {count > 1 ? (
                      <span className="px-2 py-0.5 rounded text-[11px] font-mono text-white/90 bg-black/65 backdrop-blur-md border border-white/10">
                        {String(currentIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
                      </span>
                    ) : null}
                  </div>
                </div>
              )}
            />
          ) : null}

          {/* 3 Pillars of Discovery */}
          {Array.isArray(collaboration.pillars) && collaboration.pillars.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              {collaboration.pillars.map((pillar) => (
                <div
                  key={pillar.step}
                  className="p-4 rounded-xl border border-paper-border dark:border-carbon-border bg-paper-card dark:bg-carbon-card space-y-1.5 shadow-sm"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-neutral-400 dark:text-neutral-500">
                      {pillar.step}
                    </span>
                    <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-neutral-900 dark:text-neutral-100">
                      {pillar.title}
                    </h4>
                  </div>
                  <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed font-sans">
                    {pillar.desc}
                  </p>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}

export default React.memo(AboutSection);
