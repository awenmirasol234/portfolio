import { memo, useEffect, useRef, useState } from 'react';
import { ArrowUpRightIcon } from '@/components/ui/Icons';
import SectionHeader from '@/components/ui/SectionHeader';
import { bio } from '@/data/bio';
import { SECTION_IDS } from '@/data/navigation';
import { useTheme } from '@/context/ThemeContext';
import { useNearViewport } from '@/hooks/useNearViewport';
import ProfileCard from '@/components/ui/ProfileCard/ProfileCard';

const AUTO_ADVANCE_DELAY_MS = 4500;

// Stable contact handler to avoid ProfileCard re-renders
const handleContactClick = () => {
  window.location.href = `mailto:${bio.email}`;
};

function CollaborationAccordion({
  pillars,
  photos,
  activeStep,
  activePhoto,
  loadPhotos,
  onSelectStep,
  accordionRef,
  setPaused,
}) {
  return (
    <div
      ref={accordionRef}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={(e) => e.target.matches?.(':focus-visible') && setPaused(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setPaused(false)}
      className="rounded-2xl border border-paper-border dark:border-carbon-border bg-paper-card dark:bg-carbon-card overflow-hidden shadow-md flex flex-col md:flex-row md:h-[420px] lg:h-[460px] divide-y md:divide-y-0 md:divide-x divide-white/15"
    >
      {pillars.map((pillar, idx) => {
        const isActive = idx === activeStep;
        const photo = photos[idx] || activePhoto;

        let panelClass = 'h-[76px] md:h-auto md:flex-1 cursor-pointer';
        let photoScaleClass = 'scale-105 group-hover:scale-100';
        let scrimClass = 'bg-black/70 group-hover:bg-black/55 opacity-100';
        let stepBadgeClass = 'bg-black/45 text-white/90 border-white/20 backdrop-blur-sm';
        let textContainerClass = 'hidden md:block';
        let headingClass = 'text-base line-clamp-2 text-white/85 group-hover:text-white';

        if (isActive) {
          panelClass = 'h-[300px] sm:h-[340px] md:h-auto md:flex-[3.2]';
          photoScaleClass = 'scale-100';
          scrimClass = 'bg-gradient-to-t from-black/85 via-black/35 to-black/20 opacity-100';
          stepBadgeClass = 'bg-white text-neutral-900 border-white';
          textContainerClass = 'space-y-1.5 max-w-lg';
          headingClass = 'text-xl sm:text-2xl';
        }

        let photoContent = null;
        if (photo && loadPhotos) {
          photoContent = (
            <img
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              fetchPriority="low"
              decoding="async"
              className={`absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out ${photoScaleClass}`}
            />
          );
        }

        let descriptionContent = null;
        if (isActive) {
          descriptionContent = (
            <p className="text-xs sm:text-sm text-white/85 leading-relaxed font-sans">
              {pillar.desc}
            </p>
          );
        }

        let inactiveTitleContent = null;
        if (!isActive) {
          inactiveTitleContent = (
            <div className="md:hidden absolute inset-y-0 left-16 right-10 flex items-center">
              <h4 className="font-serif text-base font-normal text-white/90 truncate">
                {pillar.title}
              </h4>
            </div>
          );
        }

        return (
          <button
            key={pillar.step}
            type="button"
            onClick={() => onSelectStep(idx)}
            aria-expanded={isActive}
            className={`group relative text-left overflow-hidden transition-[flex-grow,height] motion-reduce:transition-none duration-300 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/60 ${panelClass}`}
          >
            {photoContent}

            {/* Scrim overlay: stronger on collapsed panels for clean typography contrast */}
            <div
              aria-hidden="true"
              className={`absolute inset-0 transition-opacity duration-300 pointer-events-none ${scrimClass}`}
            />

            <div className="relative z-10 h-full w-full p-4 sm:p-5 md:p-6 flex flex-col justify-between">
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`text-xs font-mono font-semibold px-2 py-0.5 rounded border transition-colors ${stepBadgeClass}`}
                >
                  {pillar.step}
                </span>
              </div>

              <div className={textContainerClass}>
                <h4
                  className={`font-serif font-normal text-white leading-snug ${headingClass}`}
                >
                  {pillar.title}
                </h4>
                {descriptionContent}
              </div>

              {inactiveTitleContent}
            </div>
          </button>
        );
      })}
    </div>
  );
}

function AboutSection() {
  const { theme } = useTheme();
  const [activeStep, setActiveStep] = useState(0);
  const [resetTick, setResetTick] = useState(0);
  const [isInView, setIsInView] = useState(() => typeof IntersectionObserver === 'undefined');
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
  );
  const accordionRef = useRef(null);
  const wasInViewRef = useRef(false);
  const [photosRef, loadPhotos] = useNearViewport();
  const collaboration = bio.collaboration;
  const photos = collaboration?.photos || [];
  const pillars = collaboration?.pillars || [];

  let activePhotoIndex = 0;
  if (photos.length > 0) {
    activePhotoIndex = Math.min(activeStep, photos.length - 1);
  }
  const activePhoto = photos[activePhotoIndex];

  useEffect(() => {
    const mediaQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!mediaQuery) return undefined;
    const onChange = (e) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', onChange);
    return () => mediaQuery.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const el = accordionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const nextInView = entry?.isIntersecting ?? false;
        setIsInView(nextInView);
        if (nextInView && !wasInViewRef.current) setActiveStep(0);
        wasInViewRef.current = nextInView;
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (pillars.length <= 1 || !isInView || prefersReducedMotion || isPaused) return undefined;

    const timer = window.setTimeout(() => {
      setActiveStep((prev) => {
        const next = prev + 1;
        if (next >= pillars.length) {
          return 0;
        }
        return next;
      });
    }, AUTO_ADVANCE_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, [activeStep, resetTick, isInView, prefersReducedMotion, isPaused, pillars.length]);

  const handleStepSelect = (idx) => {
    setActiveStep(idx);
    setResetTick((t) => t + 1);
  };

  let accordionContent = null;
  if (pillars.length > 0) {
    accordionContent = (
      <CollaborationAccordion
        pillars={pillars}
        photos={photos}
        activeStep={activeStep}
        activePhoto={activePhoto}
        loadPhotos={loadPhotos}
        onSelectStep={handleStepSelect}
        accordionRef={accordionRef}
        setPaused={setIsPaused}
      />
    );
  }

  let collaborationContent = null;
  if (collaboration) {
    collaborationContent = (
      <div ref={photosRef} className="pt-8 sm:pt-12 border-t border-paper-border dark:border-carbon-border space-y-6">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-neutral-600 dark:text-neutral-400">
            {collaboration.eyebrow}
          </span>
          <h3 className="font-serif text-2xl sm:text-3xl font-normal text-neutral-900 dark:text-neutral-100 mt-1">
            {collaboration.headline}
          </h3>
        </div>

        {accordionContent}
      </div>
    );
  }

  return (
    <section id={SECTION_IDS.ABOUT} className="space-y-12 sm:space-y-16 scroll-mt-28 md:scroll-mt-32">
      <SectionHeader eyebrow="About Me" title="How I Work" />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 lg:gap-12 items-start md:items-center">
        <div className="md:col-span-5 lg:col-span-5 flex justify-center md:justify-start w-full">
          <div className="w-full max-w-[340px] overflow-hidden rounded-2xl">
            <ProfileCard
              name={bio.name}
              title={bio.role}
              handle={bio.handle}
              status=""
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
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-600 dark:text-neutral-400">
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
              <span>View Resume</span>
              <ArrowUpRightIcon />
            </a>
          </div>
        </div>
      </div>

      {collaborationContent}
    </section>
  );
}

export default memo(AboutSection);
