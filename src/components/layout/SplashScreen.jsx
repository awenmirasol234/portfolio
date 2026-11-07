import React, { useEffect, useState, useRef } from 'react';
import { gsap } from 'gsap';
import { bio } from '@/data/bio';

const TARGET_TEXT = (bio.name || 'AL DUANE MIRASOL').toUpperCase();
const ASCII_GLYPHS = '=+xX0S8#@!/\\{}[]*~:;?%&';

/**
 * Returns text with resolved characters up to current progress,
 * and scrambled ASCII glyphs for the remaining characters.
 */
function getDecryptedText(progress) {
  if (progress >= 100) return TARGET_TEXT;

  const resolvedCount = Math.floor((progress / 100) * TARGET_TEXT.length);
  return TARGET_TEXT.split('')
    .map((char, index) => {
      if (char === ' ') return ' ';
      if (index < resolvedCount) return char;
      return ASCII_GLYPHS[Math.floor(Math.random() * ASCII_GLYPHS.length)];
    })
    .join('');
}

/**
 * ASCII Decryption & Terminal Boot Splash Screen
 * Features a dynamic character-by-character text resolver that synergizes
 * with the ambient background ASCII canvas before lifting smoothly into the portfolio.
 *
 * @param {Function} onReveal - Called when the curtain begins lifting to synchronize hero animation.
 * @param {Function} onComplete - Called when the curtain lift completes and the component unmounts.
 */
export default function SplashScreen({ onReveal, onComplete }) {
  const [progress, setProgress] = useState(0);
  const [displayText, setDisplayText] = useState(() => getDecryptedText(0));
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
      setDisplayText(TARGET_TEXT);
      setIsVisible(false);
      callbacksRef.current.onReveal?.();
      callbacksRef.current.onComplete?.();
      return;
    }

    const progressObj = { value: 0 };

    const ctx = gsap.context(() => {
      const masterTl = gsap.timeline();

      // Progressive character decryption and progress interpolation
      masterTl.to(progressObj, {
        value: 100,
        duration: 1.15,
        ease: 'power2.out',
        onUpdate: () => {
          const curVal = Math.floor(progressObj.value);
          setProgress(curVal);
          setDisplayText(getDecryptedText(curVal));
        }
      });

      // Brief hold at 100% when fully decrypted
      masterTl.to({}, { duration: 0.12 });

      // Subtle fade of center terminal content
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
      aria-label="Initializing portfolio"
      className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-paper-light dark:bg-carbon-dark text-neutral-900 dark:text-neutral-100 select-none overflow-hidden"
    >
      <div
        ref={contentRef}
        className="flex flex-col items-center text-center space-y-4 max-w-xl w-full"
      >
        {/* Terminal Header Prompt */}
        <div className="flex items-center gap-2 text-xs font-mono text-neutral-500 dark:text-neutral-400">
          <span className="text-emerald-500 font-bold">&gt;</span>
          <span>adm.dev --init</span>
        </div>

        {/* Decrypting Main Title */}
        <h1 className="font-mono text-2xl sm:text-4xl md:text-5xl font-bold tracking-wider sm:tracking-widest text-neutral-900 dark:text-neutral-100 select-none uppercase">
          {displayText}
        </h1>

        {/* Terminal Progress Readout */}
        <div className="flex items-center gap-3 text-xs font-mono text-neutral-500 dark:text-neutral-400 mt-2">
          <span className="tabular-nums">[{String(progress).padStart(3, '0')}%]</span>
          <div className="w-28 sm:w-40 h-[1.5px] bg-neutral-200 dark:bg-neutral-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-neutral-900 dark:bg-neutral-100 transition-all duration-75"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span
            className={
              progress === 100
                ? 'text-emerald-500 font-semibold'
                : 'text-neutral-500 dark:text-neutral-400'
            }
          >
            {progress === 100 ? 'READY' : 'DECRYPTING'}
          </span>
        </div>
      </div>
    </aside>
  );
}
