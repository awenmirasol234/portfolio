import React, { useState, useCallback, useEffect, useRef, memo } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '@/components/ui/Icons';
import { preloadImage } from '@/lib/imageCache';

/**
 * High-performance, touch-responsive, and accessible image carousel
 * designed for modal dialogs and project showcases.
 */
function ImageCarousel({ images = [], title = '', aspectRatio = 'aspect-[16/9]', className = '' }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartXRef = useRef(0);
  const touchEndXRef = useRef(0);

  const count = images.length;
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
    if (images[nextIdx]) preloadImage(images[nextIdx]);
    if (images[prevIdx]) preloadImage(images[prevIdx]);
  }, [currentIndex, count, hasMultiple, images]);

  // Keyboard arrow navigation
  useEffect(() => {
    if (!hasMultiple) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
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

  if (!images.length) return null;

  return (
    <div
      className={`relative w-full ${aspectRatio} bg-neutral-900 overflow-hidden select-none group border-b border-paper-border dark:border-carbon-border touch-pan-y ${className}`}
      onTouchStart={hasMultiple ? handleTouchStart : undefined}
      onTouchMove={hasMultiple ? handleTouchMove : undefined}
      onTouchEnd={hasMultiple ? handleTouchEnd : undefined}
    >
      {/* Sliding Track */}
      <div
        className="flex w-full h-full transition-transform duration-300 ease-out transform-gpu will-change-transform"
        style={{ transform: `translate3d(-${currentIndex * 100}%, 0, 0)` }}
      >
        {images.map((src, idx) => (
          <div key={idx} className="w-full h-full shrink-0 relative">
            <img
              src={src}
              alt={hasMultiple ? `${title} - Image ${idx + 1} of ${count}` : title}
              className="w-full h-full object-cover pointer-events-none"
              loading="eager"
              decoding="async"
              draggable={false}
            />
          </div>
        ))}
      </div>

      {hasMultiple ? (
        <>
          {/* Previous Slide Button */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-black/60 hover:bg-black/85 text-white backdrop-blur-md border border-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <ChevronLeftIcon className="w-4 h-4" />
          </button>

          {/* Next Slide Button */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next image"
            className="absolute right-3 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-black/60 hover:bg-black/85 text-white backdrop-blur-md border border-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <ChevronRightIcon className="w-4 h-4" />
          </button>

          {/* Indicator Dots */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10">
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={(e) => goTo(i, e)}
                aria-label={`Go to image ${i + 1}`}
                className={`h-1.5 rounded-full transition-[background-color,opacity] duration-200 ${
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
