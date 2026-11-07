import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import CardSwap from '@/components/ui/CardSwap/CardSwap';
import { Card } from '@/components/ui/CardSwap/CardSwap';
import { HugeiconsIcon } from '@hugeicons/react';
import Certificate01Icon from '@hugeicons/core-free-icons/Certificate01Icon';
import ArrowLeft01Icon from '@hugeicons/core-free-icons/ArrowLeft01Icon';
import ArrowRight01Icon from '@hugeicons/core-free-icons/ArrowRight01Icon';
import { certifications } from '@/data/certifications';
import { useTheme } from '@/context/ThemeContext';

// ============================================================================
// CardSwap Configuration Parameters
// ============================================================================
const CARD_DISTANCE = "50px";
const VERTICAL_DISTANCE = "45px";
const DEPTH = "90px";
const SKEW = "0deg";
const VISIBLE_CARDS = 8;
const CARD_RADIUS = "18px";
const DELAY = 4000;
const SPEED = 1.35;
const BOUNCE = 0.22;
const PARALLAX = 0.28;
const HOVER_SPREAD = 0.08;
const DIM = 0.5;
const AUTOPLAY = true;
const PAUSE_ON_HOVER = true;
const DRAGGABLE = true;

// Mobile Card Tuning (< 640px)
const MOBILE_CARD_MAX_WIDTH = 440;
const MOBILE_CARD_HEIGHT_RATIO = 0.85;

function CertificationsSection({ onSelectCert }) {
  const { theme } = useTheme();
  const [viewportWidth, setViewportWidth] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1024
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);
  const cardSwapRef = useRef(null);
  const onSelectCertRef = useRef(onSelectCert);
  onSelectCertRef.current = onSelectCert;

  // Throttle resize handler using requestAnimationFrame (client-event-listeners, rerender-use-ref-transient-values)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    let rafId = null;
    const handleResize = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        setViewportWidth(window.innerWidth);
        rafId = null;
      });
    };
    window.addEventListener('resize', handleResize, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const isMobile = viewportWidth < 640;
  const isTablet = viewportWidth >= 640 && viewportWidth < 1024;
  const cardWidth = isMobile
    ? Math.min(MOBILE_CARD_MAX_WIDTH, Math.max(280, viewportWidth - 56))
    : isTablet
    ? 500
    : 580;
  const cardHeight = isMobile
    ? Math.round(cardWidth * MOBILE_CARD_HEIGHT_RATIO)
    : isTablet
    ? 380
    : 410;

  // Stable card click handler relying on activeIndexRef and onSelectCertRef (advanced-event-handler-refs)
  const handleCardClick = useCallback((clickedIndex) => {
    if (clickedIndex === activeIndexRef.current) {
      const cert = certifications[clickedIndex];
      if (cert && onSelectCertRef.current) {
        onSelectCertRef.current(cert);
      }
    }
  }, []);

  const handleCardChange = useCallback((newIndex) => {
    setActiveIndex(newIndex);
    activeIndexRef.current = newIndex;
  }, []);

  const cardElements = useMemo(
    () =>
      certifications.map((cert) => (
        <Card key={cert.id} className="cursor-pointer select-none">
          <div className="flex flex-col h-full p-4 sm:p-5 justify-between">
            {/* Header: Issuer badge & Year */}
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-8 h-8 rounded-full bg-[var(--swap-badge)] grid place-items-center flex-shrink-0 text-[var(--swap-ink)]">
                  <HugeiconsIcon icon={Certificate01Icon} size={16} strokeWidth={1.8} />
                </span>
                <span className="text-xs sm:text-sm font-mono font-medium truncate opacity-85">
                  {cert.issuer}
                </span>
              </div>
              <span className="text-[11px] sm:text-xs font-mono px-2.5 py-0.5 rounded bg-[var(--swap-badge)] font-semibold opacity-90 flex-shrink-0">
                {cert.issuedYear}
              </span>
            </div>

            {/* Center: Certificate Preview with Rim */}
            <div className="relative flex-1 my-2.5 sm:my-3 overflow-hidden rounded-lg bg-neutral-900/60 border border-[var(--swap-media-edge)] shadow-inner">
              <img
                src={cert.thumbnail}
                alt={cert.title}
                className="w-full h-full object-cover"
                draggable={false}
                loading="lazy"
              />
            </div>

            {/* Footer: Credential Title & Inspection Cue */}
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

  const activeCert = certifications[activeIndex] || certifications[0];

  return (
    <section id="certifications" className="space-y-4 sm:space-y-8 scroll-mt-28 md:scroll-mt-32">
      <div className="pb-3 sm:pb-4 border-b border-paper-border dark:border-carbon-border">
        <span className="text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
          Validation
        </span>
        <h2 className="font-serif text-3xl md:text-4xl font-normal text-neutral-900 dark:text-neutral-50 mt-1">
          Certifications
        </h2>
      </div>

      <div className="w-full flex flex-col items-center">
        {/* 3D Card Stack Stage */}
        <div className="w-full h-[395px] sm:h-[490px] md:h-[620px] relative flex items-center justify-center overflow-hidden">
          <CardSwap
            ref={cardSwapRef}
            width={cardWidth}
            height={cardHeight}
            cardDistance={isMobile ? 16 : CARD_DISTANCE}
            verticalDistance={isMobile ? 22 : VERTICAL_DISTANCE}
            depth={DEPTH}
            skewAmount={SKEW}
            visibleCards={VISIBLE_CARDS}
            cardRadius={CARD_RADIUS}
            delay={DELAY}
            speed={SPEED}
            bounce={BOUNCE}
            parallax={PARALLAX}
            hoverSpread={HOVER_SPREAD}
            dim={DIM}
            autoplay={AUTOPLAY}
            pauseOnHover={PAUSE_ON_HOVER}
            draggable={DRAGGABLE}
            pad={isMobile ? 8 : 32}
            theme={theme}
            onChange={handleCardChange}
            onCardClick={handleCardClick}
          >
            {cardElements}
          </CardSwap>
        </div>

        {/* Stack Navigation & Meta Toolbar */}
        <div className="w-full max-w-[700px] mt-2 sm:mt-4 px-3 py-3 rounded-xl border border-paper-border dark:border-carbon-border bg-paper-card dark:bg-carbon-card flex flex-col sm:flex-row items-center justify-between gap-3 shadow-sm">
          {/* Left: Active Certificate Index & Details */}
          <div className="flex items-center gap-3 min-w-0 w-full sm:w-auto">
            <span className="px-2 py-1 text-xs font-mono font-semibold uppercase rounded bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 flex-shrink-0">
              {String(activeIndex + 1).padStart(2, '0')} / {String(certifications.length).padStart(2, '0')}
            </span>
            <div className="min-w-0">
              <p className="font-serif text-sm font-normal text-neutral-900 dark:text-neutral-100 truncate">
                {activeCert?.title}
              </p>
              <p className="text-[11px] font-mono text-neutral-500 dark:text-neutral-400 truncate">
                {activeCert?.issuer} ({activeCert?.issuedYear})
              </p>
            </div>
          </div>

          {/* Right: Hint + Manual Controls */}
          <div className="flex items-center gap-2 flex-shrink-0 self-end sm:self-auto">
            <button
              type="button"
              onClick={() => onSelectCertRef.current?.(activeCert)}
              className="px-3 py-1.5 rounded-lg border border-paper-border dark:border-carbon-border text-xs font-mono text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
              title="Open certificate in full-screen lightbox"
            >
              Expand ↗
            </button>
            <div className="h-4 w-px bg-neutral-300 dark:bg-neutral-700 mx-1" />
            <button
              type="button"
              onClick={() => cardSwapRef.current?.prev()}
              className="p-1.5 rounded-lg border border-paper-border dark:border-carbon-border text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
              aria-label="Previous certificate"
              title="Previous (Arrow Left)"
            >
              <HugeiconsIcon icon={ArrowLeft01Icon} size={16} strokeWidth={2} />
            </button>
            <button
              type="button"
              onClick={() => cardSwapRef.current?.next()}
              className="p-1.5 rounded-lg border border-paper-border dark:border-carbon-border text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
              aria-label="Next certificate"
              title="Next (Arrow Right)"
            >
              <HugeiconsIcon icon={ArrowRight01Icon} size={16} strokeWidth={2} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default React.memo(CertificationsSection);
