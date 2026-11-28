import React, { useState, useRef, useCallback, useMemo, Suspense, lazy } from 'react';
import CardSwap, { Card } from '@/components/ui/CardSwap';
import SectionHeader from '@/components/ui/SectionHeader';
import { CertificateIcon, ChevronLeftIcon, ChevronRightIcon } from '@/components/ui/Icons';
import { certifications } from '@/data/certifications';
import { SECTION_IDS } from '@/data/navigation';
import { useTheme } from '@/context/ThemeContext';
import { preloadImage } from '@/lib/imageCache';

const CertModal = lazy(() => import('@/components/modals/CertModal'));
// Preload lightbox chunk on user hover or focus
const preloadCertModal = () => import('@/components/modals/CertModal');

function CertificationsSection() {
  const { theme } = useTheme();
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedCert, setSelectedCert] = useState(null);
  const cardSwapRef = useRef(null);

  const certCards = useMemo(
    () =>
      certifications.map((cert) => (
        <Card key={cert.id} className="cursor-pointer select-none">
          <div className="flex flex-col h-full p-4 sm:p-5 justify-between">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-8 h-8 rounded-full bg-[var(--swap-badge)] grid place-items-center flex-shrink-0 text-[var(--swap-ink)]">
                  <CertificateIcon className="w-4 h-4" />
                </span>
                <span className="text-xs sm:text-sm font-mono font-medium truncate opacity-85">
                  {cert.issuer}
                </span>
              </div>
              <span className="text-[11px] sm:text-xs font-mono px-2.5 py-0.5 rounded bg-[var(--swap-badge)] font-semibold opacity-90 flex-shrink-0">
                {cert.issuedYear}
              </span>
            </div>

            <div className="relative flex-1 my-2.5 sm:my-3 overflow-hidden rounded-lg bg-neutral-900/60 border border-[var(--swap-media-edge)]">
              <img
                src={cert.thumbnail}
                alt={cert.title}
                className="w-full h-full object-cover"
                draggable={false}
                loading="eager"
                decoding="async"
                fetchPriority="low"
              />
            </div>

            <div className="flex items-center justify-between gap-3 pt-1">
              <h3 className="font-serif text-base sm:text-lg font-normal truncate">
                {cert.title}
              </h3>
              <span className="text-xs font-mono opacity-80 hover:opacity-100 flex-shrink-0 flex items-center gap-1 transition-opacity">
                <span>View</span>
                <span>↗</span>
              </span>
            </div>
          </div>
        </Card>
      )),
    []
  );

  const handleCardChange = useCallback((newIndex) => {
    setActiveIndex(newIndex);
  }, []);

  const handleSelectActiveCard = useCallback((index) => {
    const cert = certifications[index];
    if (cert) setSelectedCert(cert);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedCert(null);
  }, []);

  const handlePrev = useCallback(() => {
    cardSwapRef.current?.prev();
  }, []);

  const handleNext = useCallback(() => {
    cardSwapRef.current?.next();
  }, []);

  const activeCert = certifications[activeIndex] || certifications[0];

  const handlePreloadActiveCert = useCallback(() => {
    preloadCertModal();
    if (activeCert?.fullImage) {
      preloadImage(activeCert.fullImage);
    }
  }, [activeCert]);

  return (
    <section id={SECTION_IDS.CERTIFICATIONS} className="space-y-4 sm:space-y-8 scroll-mt-28 md:scroll-mt-32">
      <SectionHeader eyebrow="Credentials" title="Certifications" className="pb-3 sm:pb-4" />

      <div className="w-full flex flex-col items-center">
        {/* 3D Card Stack Stage with Flanking Desktop Controls */}
        <div
          className="w-full h-[395px] sm:h-[490px] md:h-[620px] relative flex items-center justify-center overflow-hidden"
          onMouseEnter={handlePreloadActiveCert}
          onFocus={handlePreloadActiveCert}
          onPointerDown={handlePreloadActiveCert}
        >
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous certificate"
            title="Previous (Arrow Left)"
            className="hidden md:inline-flex items-center justify-center absolute left-2 lg:left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full border border-paper-border dark:border-carbon-border bg-paper-card/85 dark:bg-carbon-card/85 backdrop-blur-sm text-neutral-700 dark:text-neutral-300 hover:border-neutral-900 hover:text-neutral-900 dark:hover:border-neutral-100 dark:hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 dark:focus-visible:ring-neutral-600"
          >
            <ChevronLeftIcon className="w-4 h-4" />
          </button>

          <CardSwap
            ref={cardSwapRef}
            width={580}
            height={410}
            cardDistance={50}
            verticalDistance={45}
            depth={90}
            skewAmount={0}
            visibleCards={5}
            cardRadius={18}
            delay={4000}
            speed={1.35}
            bounce={0.22}
            parallax={0.28}
            hoverSpread={0.08}
            dim={0.5}
            autoplay={true}
            pauseOnHover={true}
            draggable={true}
            intro={false}
            theme={theme}
            onChange={handleCardChange}
            onSelectActiveCard={handleSelectActiveCard}
          >
            {certCards}
          </CardSwap>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next certificate"
            title="Next (Arrow Right)"
            className="hidden md:inline-flex items-center justify-center absolute right-2 lg:right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full border border-paper-border dark:border-carbon-border bg-paper-card/85 dark:bg-carbon-card/85 backdrop-blur-sm text-neutral-700 dark:text-neutral-300 hover:border-neutral-900 hover:text-neutral-900 dark:hover:border-neutral-100 dark:hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 dark:focus-visible:ring-neutral-600"
          >
            <ChevronRightIcon className="w-4 h-4" />
          </button>
        </div>

        {/* Minimal Counter + Mobile Prev/Next Controls */}
        <div className="mt-2 sm:mt-3 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous certificate"
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-paper-border dark:border-carbon-border bg-paper-card dark:bg-carbon-card text-neutral-700 dark:text-neutral-300 hover:border-neutral-900 dark:hover:border-neutral-100 transition-colors"
          >
            <ChevronLeftIcon className="w-4 h-4" />
          </button>

          <span className="text-xs font-mono text-neutral-500 dark:text-neutral-400 tabular-nums tracking-wider select-none">
            {String(activeIndex + 1).padStart(2, '0')} / {String(certifications.length).padStart(2, '0')}
          </span>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next certificate"
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-paper-border dark:border-carbon-border bg-paper-card dark:bg-carbon-card text-neutral-700 dark:text-neutral-300 hover:border-neutral-900 dark:hover:border-neutral-100 transition-colors"
          >
            <ChevronRightIcon className="w-4 h-4" />
          </button>
        </div>
      </div>

      {selectedCert ? (
        <Suspense fallback={null}>
          <CertModal
            cert={selectedCert}
            onClose={handleCloseModal}
          />
        </Suspense>
      ) : null}
    </section>
  );
}

export default React.memo(CertificationsSection);
