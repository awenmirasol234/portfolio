import { useState, useCallback, useRef, useMemo, memo } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '@/components/ui/Icons';

const SWIPE_THRESHOLD = 40;

function ImageCarousel({
  images = [],
  title = '',
  aspectRatio = 'aspect-[16/9]',
  renderBelow = null,
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartXRef = useRef(0);
  const touchEndXRef = useRef(0);

  const slides = useMemo(() => {
    return (images || []).map((src, idx) => ({
      src,
      alt: `${title} - Slide ${idx + 1}`,
    }));
  }, [images, title]);

  const count = slides.length;
  const hasMultiple = count > 1;

  let safeIndex = 0;
  if (count > 0) {
    safeIndex = Math.min(currentIndex, count - 1);
  }

  const handlePrev = useCallback((e) => {
    e?.stopPropagation?.();
    const next = (safeIndex - 1 + count) % count;
    setCurrentIndex(next);
  }, [count, safeIndex]);

  const handleNext = useCallback((e) => {
    e?.stopPropagation?.();
    const next = (safeIndex + 1) % count;
    setCurrentIndex(next);
  }, [count, safeIndex]);

  const goTo = useCallback((idx, e) => {
    e?.stopPropagation?.();
    setCurrentIndex(idx);
  }, []);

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

  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches[0].clientX;
    touchEndXRef.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    const diff = touchStartXRef.current - touchEndXRef.current;
    if (Math.abs(diff) > SWIPE_THRESHOLD) {
      if (diff > 0) handleNext();
      else handlePrev();
    }
  };

  if (!slides.length) return null;

  const renderContext = {
    currentIndex: safeIndex,
    count,
    goTo,
    items: slides,
  };
  let belowContent = null;
  if (renderBelow) {
    belowContent = renderBelow(renderContext);
  }

  let carouselTabIndex;
  let keyDownHandler;
  let touchStartHandler;
  let touchMoveHandler;
  let touchEndHandler;
  if (hasMultiple) {
    carouselTabIndex = 0;
    keyDownHandler = handleKeyDown;
    touchStartHandler = handleTouchStart;
    touchMoveHandler = handleTouchMove;
    touchEndHandler = handleTouchEnd;
  }

  let navButtons = null;
  if (hasMultiple) {
    navButtons = (
      <>
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous image"
          className="absolute left-3 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-black/60 hover:bg-black/85 text-white backdrop-blur-md border border-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <ChevronLeftIcon className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next image"
          className="absolute right-3 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-black/60 hover:bg-black/85 text-white backdrop-blur-md border border-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <ChevronRightIcon className="w-4 h-4" />
        </button>
      </>
    );
  }

  return (
    <div className="w-full">
      <div
        role="region"
        aria-roledescription="carousel"
        tabIndex={carouselTabIndex}
        onKeyDown={keyDownHandler}
        onTouchStart={touchStartHandler}
        onTouchMove={touchMoveHandler}
        onTouchEnd={touchEndHandler}
        className={`relative w-full ${aspectRatio} overflow-hidden select-none group touch-pan-y`}
        aria-label={title || 'Image carousel'}
      >
        <div
          className="flex w-full h-full transition-transform duration-500 ease-out transform-gpu motion-reduce:transition-none"
          style={{ transform: `translate3d(-${safeIndex * 100}%, 0, 0)` }}
        >
          {slides.map((slide, idx) => {
            let slideLoading = 'lazy';
            if (idx === safeIndex) {
              slideLoading = 'eager';
            }

            return (
              <div key={slide.src || idx} className="w-full h-full shrink-0 relative">
                <img
                  src={slide.src}
                  alt={slide.alt}
                  className="w-full h-full object-cover object-center pointer-events-none"
                  loading={slideLoading}
                  decoding="async"
                  draggable={false}
                />
              </div>
            );
          })}
        </div>

        {navButtons}
      </div>

      {belowContent}
    </div>
  );
}

export default memo(ImageCarousel);
