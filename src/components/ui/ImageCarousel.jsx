import { useState, useCallback, useRef, useMemo, memo } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '@/components/ui/Icons';

function ImageCarousel({
  images = [],
  title = '',
  aspectRatio = 'aspect-[16/9]',
  className = '',
  showScrim = false,
  hideNavOnDesktopUnlessHover = false,
  renderBottomBar = null,
  renderBelow = null,
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartXRef = useRef(0);
  const touchEndXRef = useRef(0);

  const slides = useMemo(() => {
    return (images || []).map((item, idx) => {
      if (typeof item === 'string') {
        return { src: item, alt: `${title} - Slide ${idx + 1}` };
      }
      return {
        src: item?.src || '',
        alt: item?.alt || item?.caption || `${title} - Slide ${idx + 1}`,
        caption: item?.caption || '',
      };
    });
  }, [images, title]);

  const count = slides.length;
  const hasMultiple = count > 1;

  let safeIndex = 0;
  if (count > 0) {
    safeIndex = Math.min(currentIndex, count - 1);
  }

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
    if (Math.abs(diff) > 40) {
      if (diff > 0) handleNext();
      else handlePrev();
    }
  };

  if (!slides.length) return null;

  const currentSlide = slides[safeIndex] || slides[0];

  let navHoverClass = '';
  if (hideNavOnDesktopUnlessHover) {
    navHoverClass =
      'sm:opacity-0 sm:group-hover:opacity-100 sm:transition-opacity duration-200';
  }
  const renderContext = {
    currentItem: currentSlide,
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

  let scrimContent = null;
  if (showScrim) {
    scrimContent = (
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent pointer-events-none" />
    );
  }

  let navButtons = null;
  if (hasMultiple) {
    navButtons = (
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
    );
  }

  let bottomBarContent = null;
  if (renderBottomBar) {
    bottomBarContent = renderBottomBar(renderContext);
  } else if (hasMultiple) {
    bottomBarContent = (
      <>
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10">
          {slides.map((_, i) => {
            let dotClass = 'w-1.5 bg-white/40 hover:bg-white/70';
            if (i === safeIndex) {
              dotClass = 'w-5 bg-white';
            }

            return (
              <button
                key={i}
                type="button"
                onClick={(e) => goTo(i, e)}
                aria-label={`Go to slide ${i + 1}`}
                className={`h-1.5 rounded-full transition-[background-color,width] duration-200 motion-reduce:transition-none ${dotClass}`}
              />
            );
          })}
        </div>

        <div className="absolute bottom-3 right-3 z-20 px-2 py-0.5 rounded text-[11px] font-mono text-white/90 bg-black/60 backdrop-blur-md border border-white/10">
          {safeIndex + 1} / {count}
        </div>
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
        className={`relative w-full ${aspectRatio} overflow-hidden select-none group touch-pan-y ${className}`}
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
                  alt={slide.alt || `${title} - Image ${idx + 1}`}
                  className="w-full h-full object-cover object-center pointer-events-none"
                  loading={slideLoading}
                  decoding="async"
                  draggable={false}
                />
              </div>
            );
          })}
        </div>

        {scrimContent}
        {navButtons}
        {bottomBarContent}
      </div>

      {belowContent}
    </div>
  );
}

export default memo(ImageCarousel);
