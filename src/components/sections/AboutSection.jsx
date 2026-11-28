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

          {/* Expandable Horizontal Accordion Strip (Desktop) / Vertical Accordion (Mobile) */}
          {pillars.length > 0 ? (
            <div className="rounded-2xl border border-paper-border dark:border-carbon-border bg-paper-card dark:bg-carbon-card overflow-hidden shadow-md flex flex-col md:flex-row md:h-[420px] lg:h-[460px] divide-y md:divide-y-0 md:divide-x divide-white/15">
              {pillars.map((pillar, idx) => {
                const isActive = idx === activeStep;
                const photo = photos[idx] || activePhoto;

                return (
                  <button
                    key={pillar.step}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    aria-expanded={isActive}
                    className={`group relative text-left overflow-hidden transition-[flex-grow,height] duration-300 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/60 ${
                      isActive
                        ? 'h-[300px] sm:h-[340px] md:h-auto md:flex-[3.2]'
                        : 'h-[76px] md:h-auto md:flex-1 cursor-pointer'
                    }`}
                  >
                    {photo ? (
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        loading="eager"
                        decoding="async"
                        className={`absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out ${
                          isActive ? 'scale-100' : 'scale-105 group-hover:scale-100'
                        }`}
                      />
                    ) : null}

                    {/* Scrim overlay: stronger on collapsed panels for clean typography contrast */}
                    <div
                      aria-hidden="true"
                      className={`absolute inset-0 transition-opacity duration-300 pointer-events-none ${
                        isActive
                          ? 'bg-gradient-to-t from-black/85 via-black/35 to-black/20 opacity-100'
                          : 'bg-black/70 group-hover:bg-black/55 opacity-100'
                      }`}
                    />

                    {/* Foreground Content */}
                    <div className="relative z-10 h-full w-full p-4 sm:p-5 md:p-6 flex flex-col justify-between">
                      {/* Top Bar: Step Number & Caption / Expand Hint */}
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-xs font-mono font-semibold px-2 py-0.5 rounded border transition-colors ${
                            isActive
                              ? 'bg-white text-neutral-900 border-white'
                              : 'bg-black/45 text-white/90 border-white/20 backdrop-blur-sm'
                          }`}
                        >
                          {pillar.step}
                        </span>

                        {isActive && photo?.caption ? (
                          <span className="text-[11px] font-mono text-white/85 px-2.5 py-0.5 rounded bg-black/50 border border-white/15 backdrop-blur-sm truncate max-w-[240px] sm:max-w-xs">
                            {photo.caption}
                          </span>
                        ) : null}
                      </div>

                      {/* Bottom Copy */}
                      <div className={isActive ? 'space-y-1.5 max-w-lg' : 'hidden md:block'}>
                        <h4
                          className={`font-serif font-normal text-white leading-snug ${
                            isActive ? 'text-xl sm:text-2xl' : 'text-base line-clamp-2 text-white/85 group-hover:text-white'
                          }`}
                        >
                          {pillar.title}
                        </h4>
                        {isActive ? (
                          <p className="text-xs sm:text-sm text-white/85 leading-relaxed font-sans">
                            {pillar.desc}
                          </p>
                        ) : null}
                      </div>

                      {/* Mobile Collapsed Title Row */}
                      {!isActive ? (
                        <div className="md:hidden absolute inset-y-0 left-16 right-10 flex items-center">
                          <h4 className="font-serif text-base font-normal text-white/90 truncate">
                            {pillar.title}
                          </h4>
                        </div>
                      ) : null}
                    </div>
                  </button>
                );
              })}
            </div>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}

export default React.memo(AboutSection);
