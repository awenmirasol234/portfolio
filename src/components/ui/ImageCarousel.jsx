import React, { useState, useCallback, useEffect, useRef, useMemo, memo } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '@/components/ui/Icons';
import { preloadImage } from '@/lib/imageCache';

/**
 * High-performance, touch-responsive, and accessible image carousel
 * designed for modal dialogs, project showcases, and editorial galleries.
 * Supports both simple image URL arrays and rich slide objects with captions.
 */
function ImageCarousel({
  images = [],
  title = '',
  aspectRatio = 'aspect-[16/9]',
  className = '',
  showScrim = false,
  hideNavOnDesktopUnlessHover = false,
  renderBottomBar = null,
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartXRef = useRef(0);
  const touchEndXRef = useRef(0);

  // Normalize images to uniform objects
  const slides = useMemo(() => {
    return (images || []).map((item, idx) => {
      if (typeof item === 'string') {
        return { src: item, alt: `${title} - Slide ${idx + 1}` };
      }
      return {
        src: item?.src || '',
        alt: item?.alt || item?.caption || `${title} - Slide ${idx + 1}`,
        caption: item?.caption || '',
        location: item?.location || '',
      };
    });
  }, [images, title]);

  const count = slides.length;
  const hasMultiple = count > 1;

  const handlePrev = useCallback((e) => {
    e?.stopPropagation?.();
    setCurrentIndex((prev) => (prev - 1 + count) % count);
  }, [count]);

  const handleNext = useCallback((e) => {
    e?.stopPropagation?.();
    setCurrentIndex((prev) => (prev + 1) % count);
  }, [count]);

  const goTo = useCallback((idx, e) => {
    e?.stopPropagation?.();
    setCurrentIndex(idx);
  }, []);

  // Preload adjacent images to guarantee zero-latency slide transitions
  useEffect(() => {
    if (!hasMultiple) return;
    const nextIdx = (currentIndex + 1) % count;
    const prevIdx = (currentIndex - 1 + count) % count;
    if (slides[nextIdx]?.src) preloadImage(slides[nextIdx].src);
    if (slides[prevIdx]?.src) preloadImage(slides[prevIdx].src);
  }, [currentIndex, count, hasMultiple, slides]);

  // Keyboard arrow navigation
  const handleKeyDown = useCallback((e) => {
    if (!hasMultiple) return;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    }
  }, [hasMultiple, handlePrev, handleNext]);

  // Touch swipe gesture handling
  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches[0].clientX;
    touchEndXRef.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    const diff = touchStartXRef.current - touchEndXRef.current;
    if (Math.abs(diff) > 40) {
      if (diff > 0) handleNext();
      else handlePrev();
    }
  };

  if (!slides.length) return null;

  const currentSlide = slides[currentIndex] || slides[0];
  const navHoverClass = hideNavOnDesktopUnlessHover
    ? 'sm:opacity-0 sm:group-hover:opacity-100 sm:transition-opacity duration-200'
    : '';

  return (
    <div
      tabIndex={hasMultiple ? 0 : undefined}
      onKeyDown={hasMultiple ? handleKeyDown : undefined}
      onTouchStart={hasMultiple ? handleTouchStart : undefined}
      onTouchMove={hasMultiple ? handleTouchMove : undefined}
      onTouchEnd={hasMultiple ? handleTouchEnd : undefined}
      className={`relative w-full ${aspectRatio} overflow-hidden select-none group touch-pan-y ${className}`}
      aria-label={title || 'Image carousel'}
    >
      {/* Sliding Track */}
      <div
        className="flex w-full h-full transition-transform duration-500 ease-out transform-gpu will-change-transform"
        style={{ transform: `translate3d(-${currentIndex * 100}%, 0, 0)` }}
      >
        {slides.map((slide, idx) => (
          <div key={slide.src || idx} className="w-full h-full shrink-0 relative">
            <img
              src={slide.src}
              alt={slide.alt || `${title} - Image ${idx + 1}`}
              className="w-full h-full object-cover object-center pointer-events-none"
              loading="eager"
              decoding="async"
              draggable={false}
            />
          </div>
        ))}
      </div>

      {/* Optional ambient scrim overlay */}
      {showScrim ? (
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent pointer-events-none" />
      ) : null}

      {/* Navigation Controls for Multiple Photos */}
      {hasMultiple ? (
        <>
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous image"
            className={`absolute left-3 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-black/60 hover:bg-black/85 text-white backdrop-blur-md border border-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${navHoverClass}`}
          >
            <ChevronLeftIcon className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next image"
            className={`absolute right-3 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-black/60 hover:bg-black/85 text-white backdrop-blur-md border border-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${navHoverClass}`}
          >
            <ChevronRightIcon className="w-4 h-4" />
          </button>
        </>
      ) : null}

      {/* Bottom Floating Bar */}
      {renderBottomBar ? (
        renderBottomBar({
          currentItem: currentSlide,
          currentIndex,
          count,
          goTo,
        })
      ) : hasMultiple ? (
        <>
          {/* Default Indicator Dots */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={(e) => goTo(i, e)}
                aria-label={`Go to slide ${i + 1}`}
                className={`h-1.5 rounded-full transition-[background-color,width] duration-200 ${
                  i === currentIndex ? 'w-5 bg-white' : 'w-1.5 bg-white/40 hover:bg-white/70'
                }`}
              />
            ))}
          </div>

          {/* Fractional Counter Pill */}
          <div className="absolute bottom-3 right-3 z-20 px-2 py-0.5 rounded text-[11px] font-mono text-white/90 bg-black/60 backdrop-blur-md border border-white/10">
            {currentIndex + 1} / {count}
          </div>
        </>
      ) : null}
    </div>
  );
}

export default memo(ImageCarousel);
