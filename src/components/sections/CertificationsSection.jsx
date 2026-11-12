import React, { useState, useRef, useCallback, useMemo, Suspense, lazy } from 'react';
import CardSwap, { Card } from '@/components/ui/CardSwap';
import { CertificateIcon, ChevronLeftIcon, ChevronRightIcon } from '@/components/ui/Icons';
import { certifications } from '@/data/certifications';
import { SECTION_IDS } from '@/data/navigation';
import { useTheme } from '@/context/ThemeContext';
import { preloadImage } from '@/lib/imageCache';

const CertModal = lazy(() => import('@/components/modals/CertModal'));
// Preload lightbox chunk on user hover or focus
const preloadCertModal = () => import('@/components/modals/CertModal');

// Hoist static card components to avoid re-creating JSX on re-renders
const STATIC_CERT_CARDS = certifications.map((cert) => (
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
));

function CertificationsSection() {
  const { theme } = useTheme();
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedCert, setSelectedCert] = useState(null);
  const cardSwapRef = useRef(null);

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
      <div className="pb-3 sm:pb-4 border-b border-paper-border dark:border-carbon-border">
        <span className="text-xs font-mono uppercase tracking-widest text-neutral-600 dark:text-neutral-400">
          Validation
        </span>
        <h2 className="font-serif text-3xl md:text-4xl font-normal text-neutral-900 dark:text-neutral-50 mt-1">
          Certifications
        </h2>
      </div>

      <div className="w-full flex flex-col items-center">
        {/* 3D Card Stack Stage - Self-adjusts bounds via CardSwap internal container fitting */}
        <div
          className="w-full h-[395px] sm:h-[490px] md:h-[620px] relative flex items-center justify-center overflow-hidden"
          onMouseEnter={handlePreloadActiveCert}
          onFocus={handlePreloadActiveCert}
          onPointerDown={handlePreloadActiveCert}
        >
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
            theme={theme}
            onChange={handleCardChange}
            onSelectActiveCard={handleSelectActiveCard}
          >
            {STATIC_CERT_CARDS}
          </CardSwap>
        </div>

        <div className="w-full max-w-[700px] mt-2 sm:mt-4 px-3 py-3 rounded-xl border border-paper-border dark:border-carbon-border bg-paper-card dark:bg-carbon-card flex flex-col sm:flex-row items-center justify-between gap-3 shadow-sm">
          <div className="flex items-center gap-3 min-w-0 w-full sm:w-auto">
            <span className="px-2 py-1 text-xs font-mono font-semibold uppercase rounded bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 flex-shrink-0">
              {String(activeIndex + 1).padStart(2, '0')} / {String(certifications.length).padStart(2, '0')}
            </span>
            <div className="min-w-0">
              <p className="font-serif text-sm font-normal text-neutral-900 dark:text-neutral-100 truncate">
                {activeCert?.title}
              </p>
              <p className="text-[11px] font-mono text-neutral-600 dark:text-neutral-400 truncate">
                {activeCert?.issuer} ({activeCert?.issuedYear})
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0 self-end sm:self-auto">
            <button
              type="button"
              onClick={() => setSelectedCert(activeCert)}
              onMouseEnter={handlePreloadActiveCert}
              onFocus={handlePreloadActiveCert}
              className="px-3 py-1.5 rounded-lg border border-paper-border dark:border-carbon-border text-xs font-mono text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
              title="Open certificate in full-screen lightbox"
            >
              Expand ↗
            </button>
            <div className="h-4 w-px bg-neutral-300 dark:bg-neutral-700 mx-1" />
            <button
              type="button"
              onClick={handlePrev}
              className="p-1.5 rounded-lg border border-paper-border dark:border-carbon-border text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
              aria-label="Previous certificate"
              title="Previous (Arrow Left)"
            >
              <ChevronLeftIcon className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="p-1.5 rounded-lg border border-paper-border dark:border-carbon-border text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
              aria-label="Next certificate"
              title="Next (Arrow Right)"
            >
              <ChevronRightIcon className="w-4 h-4" />
            </button>
          </div>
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
