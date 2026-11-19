import React, { memo } from 'react';
import './Marquee.css';

/**
 * High-performance, hardware-accelerated infinite logo and content marquee.
 * Animates composite-only translate3d on the browser GPU compositor thread.
 */
function Marquee({
  children,
  direction = 'left',
  duration = 70,
  pauseOnHover = true,
  className = '',
  gap = 'gap-3 sm:gap-4',
}) {
  const trackClass = direction === 'right' ? 'marquee-track-right' : 'marquee-track-left';

  return (
    <div
      className={`marquee-container relative select-none ${pauseOnHover ? 'marquee-pause-on-hover' : ''} ${className}`}
      style={{ '--marquee-duration': `${duration}s` }}
    >
      <div className={`${trackClass} flex items-center shrink-0`}>
        {/* First Half (2 sets) */}
        <div className={`flex items-center shrink-0 ${gap} pr-3 sm:pr-4`}>
          {children}
        </div>
        <div className={`flex items-center shrink-0 ${gap} pr-3 sm:pr-4`} aria-hidden="true">
          {children}
        </div>

        {/* Second Half (2 duplicate sets for mathematical 50% loop) */}
        <div className={`flex items-center shrink-0 ${gap} pr-3 sm:pr-4`} aria-hidden="true">
          {children}
        </div>
        <div className={`flex items-center shrink-0 ${gap} pr-3 sm:pr-4`} aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}

export default memo(Marquee);
