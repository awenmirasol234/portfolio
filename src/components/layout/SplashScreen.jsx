import React, { useEffect, useState, useRef } from 'react';
import { gsap } from 'gsap';
import { bio } from '@/data';
import { CodeIcon } from '@/components/common';

/**
 * Minimal Editorial Splash Screen
 * Presents a focused, pure centered wordmark and quiet progress indicator
 * before smoothly lifting as a curtain to reveal the portfolio.
 *
 * @param {Function} onReveal - Called when the curtain begins lifting to synchronize hero animation.
 * @param {Function} onComplete - Called when the curtain lift completes and the component unmounts.
 */
export default function SplashScreen({ onReveal, onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const containerRef = useRef(null);
  const contentRef = useRef(null);
  const callbacksRef = useRef({ onReveal, onComplete });
  callbacksRef.current = { onReveal, onComplete };

  useEffect(() => {
    const prefersReducedMotion =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    if (prefersReducedMotion) {
      setProgress(100);
      setIsVisible(false);
      callbacksRef.current.onReveal?.();
      callbacksRef.current.onComplete?.();
      return;
    }

    const progressObj = { value: 0 };

    const ctx = gsap.context(() => {
      const masterTl = gsap.timeline();

      // Smooth numeric progress from 0 to 100
      masterTl.to(progressObj, {
        value: 100,
        duration: 1.05,
        ease: 'power2.out',
        onUpdate: () => {
          setProgress(Math.floor(progressObj.value));
        }
      });

      // Brief hold at 100%
      masterTl.to({}, { duration: 0.1 });

      // Subtle fade of center mark
      masterTl.to(contentRef.current, {
        opacity: 0,
        y: -14,
        duration: 0.3,
        ease: 'power2.in',
        onStart: () => {
          callbacksRef.current.onReveal?.();
        }
      });

      // Smooth curtain lift reveal
      masterTl.to(
        containerRef.current,
        {
          yPercent: -100,
          duration: 0.75,
          ease: 'power4.inOut',
          onComplete: () => {
            setIsVisible(false);
            callbacksRef.current.onComplete?.();
          }
        },
        '-=0.1'
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  if (!isVisible) return null;

  return (
    <aside
      ref={containerRef}
      role="status"
      aria-label="Loading portfolio"
      className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-paper-light dark:bg-carbon-dark text-neutral-900 dark:text-neutral-100 select-none overflow-hidden"
    >
      <div
        ref={contentRef}
        className="flex flex-col items-center text-center space-y-3"
      >
        {/* Coding Icon */}
        <div className="text-neutral-800 dark:text-neutral-200 mb-0.5" aria-hidden="true">
          <CodeIcon className="w-8 h-8 sm:w-9 sm:h-9" />
        </div>

        {/* Minimal Wordmark */}
        <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal tracking-tight text-neutral-900 dark:text-neutral-100">
          {bio.name}
        </h1>

        {/* Slender Hairline Progress Track */}
        <div className="w-32 sm:w-40 h-[1.5px] bg-neutral-200 dark:bg-neutral-800 rounded-full overflow-hidden mt-2">
          <div
            className="h-full bg-neutral-900 dark:bg-neutral-100 rounded-full transition-all duration-75 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Quiet Tabular Counter */}
        <span
          className="font-mono text-xs text-neutral-400 dark:text-neutral-500 tabular-nums tracking-wider"
          aria-live="polite"
        >
          {progress}%
        </span>
      </div>
    </aside>
  );
}
