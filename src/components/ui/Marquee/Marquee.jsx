import React, { memo, useRef, useEffect, useState } from 'react';
import './Marquee.css';

/**
 * High-performance, hardware-accelerated infinite logo and content marquee.
 * Animates composite-only translate3d on the browser GPU compositor thread.
 * Pauses rendering when off-screen to conserve GPU and battery resources.
 */
function Marquee({
  children,
  direction = 'left',
  duration = 70,
  pauseOnHover = true,
  className = '',
  gap = 'gap-3 sm:gap-4',
}) {
  const containerRef = useRef(null);
  const [isInView, setIsInView] = useState(true);
  const trackClass = direction === 'right' ? 'marquee-track-right' : 'marquee-track-left';

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        setIsInView(entries[0]?.isIntersecting ?? true);
      },
      { rootMargin: '200px 0px' }
    );
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className={`marquee-container relative select-none ${pauseOnHover ? 'marquee-pause-on-hover' : ''} ${className}`}
      data-offscreen={!isInView || undefined}
      style={{ '--marquee-duration': `${duration}s` }}
    >
      <div className={`${trackClass} flex items-center shrink-0`}>
        {/* Original Content Set */}
        <div className={`flex items-center shrink-0 ${gap} pr-3 sm:pr-4`}>
          {children}
        </div>

        {/* Single Duplicate Set for seamless 50% translation loop */}
        <div className={`flex items-center shrink-0 ${gap} pr-3 sm:pr-4`} aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}

export default memo(Marquee);
