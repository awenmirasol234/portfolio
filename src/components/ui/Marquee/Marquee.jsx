import { memo, useRef, useEffect, useState } from 'react';
import './Marquee.css';

function Marquee({
  children,
  ready = true,
  direction = 'left',
  duration = 70,
  pauseOnHover = true,
  className = '',
  gap = 'gap-3 sm:gap-4',
}) {
  const containerRef = useRef(null);
  const [isInView, setIsInView] = useState(() => typeof IntersectionObserver === 'undefined');
  let trackClass = 'marquee-track-left';
  if (direction === 'right') {
    trackClass = 'marquee-track-right';
  }

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        setIsInView(entries[0]?.isIntersecting ?? true);
      },
      { rootMargin: '0px' }
    );
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className={['marquee-container relative select-none', pauseOnHover && 'marquee-pause-on-hover', className]
        .filter(Boolean)
        .join(' ')}
      data-offscreen={!ready || !isInView || undefined}
      style={{ '--marquee-duration': `${duration}s` }}
    >
      <div className={`${trackClass} flex items-center shrink-0`}>
        <div className={`flex items-center shrink-0 ${gap} pr-3 sm:pr-4`}>
          {children}
        </div>

        {/* Single Duplicate Set for seamless 50% translation loop */}
        {ready && <div className={`flex items-center shrink-0 ${gap} pr-3 sm:pr-4`} aria-hidden="true">
          {children}
        </div>}
      </div>
    </div>
  );
}

export default memo(Marquee);
