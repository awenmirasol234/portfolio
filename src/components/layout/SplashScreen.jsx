import React, { useEffect, useState, useRef } from 'react';
import { gsap } from 'gsap';
import { bio } from '@/data/bio';

const TARGET_TEXT = (bio.name || 'AL DUANE MIRASOL').toUpperCase();
const TARGET_TEXT_CHARS = TARGET_TEXT.split('');
const ASCII_GLYPHS = '=+xX0S8#@!/\\{}[]*~:;?%&';

/**
 * Returns text with resolved characters up to current progress,
 * and scrambled ASCII glyphs for the remaining characters.
 */
function getDecryptedText(progress) {
  if (progress >= 100) return TARGET_TEXT;

  const resolvedCount = Math.floor((progress / 100) * TARGET_TEXT.length);
  return TARGET_TEXT_CHARS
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
  const [isVisible, setIsVisible] = useState(true);
  const containerRef = useRef(null);
  const contentRef = useRef(null);
  const displayTextRef = useRef(null);
  const progressNumRef = useRef(null);
  const progressBarRef = useRef(null);
  const statusLabelRef = useRef(null);
  const callbacksRef = useRef({ onReveal, onComplete });
  callbacksRef.current = { onReveal, onComplete };

  useEffect(() => {
    const prefersReducedMotion =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    if (prefersReducedMotion) {
      setIsVisible(false);
      callbacksRef.current.onReveal?.();
      callbacksRef.current.onComplete?.();
      return;
    }

    const progressObj = { value: 0 };
    let lastProgressInt = -1;
    let lastScrambleAt = 0;
    let readyApplied = false;

    const ctx = gsap.context(() => {
      const masterTl = gsap.timeline();

      // Progressive character decryption and progress interpolation via direct DOM mutation
      masterTl.to(progressObj, {
        value: 100,
        duration: 1.15,
        ease: 'power2.out',
        onUpdate: () => {
          const curVal = Math.floor(progressObj.value);
          const now = performance.now();
          if (displayTextRef.current && (curVal === 100 || now - lastScrambleAt >= 45)) {
            lastScrambleAt = now;
            displayTextRef.current.textContent = getDecryptedText(curVal);
          }
          if (progressNumRef.current && curVal !== lastProgressInt) {
            lastProgressInt = curVal;
            progressNumRef.current.textContent = `[${String(curVal).padStart(3, '0')}%]`;
          }
          if (progressBarRef.current) {
            progressBarRef.current.style.transform = `scaleX(${progressObj.value / 100})`;
          }
          if (statusLabelRef.current && curVal === 100 && !readyApplied) {
            readyApplied = true;
            statusLabelRef.current.textContent = 'READY';
            statusLabelRef.current.className = 'text-emerald-500 font-semibold';
          }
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
      className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-paper-light dark:bg-carbon-dark text-neutral-900 dark:text-neutral-100 select-none overflow-hidden will-change-transform"
    >
      <div
        ref={contentRef}
        className="flex flex-col items-center text-center space-y-4 max-w-xl w-full"
      >
        <div className="flex items-center gap-2 text-xs font-mono text-neutral-600 dark:text-neutral-400">
          <span className="text-emerald-500 font-bold">&gt;</span>
          <span>adm.dev --init</span>
        </div>

        <h1
          ref={displayTextRef}
          className="font-mono text-2xl sm:text-4xl md:text-5xl font-bold tracking-wider sm:tracking-widest text-neutral-900 dark:text-neutral-100 select-none uppercase"
          style={{ contain: 'layout style' }}
        >
          {getDecryptedText(0)}
        </h1>

        <div className="flex items-center gap-3 text-xs font-mono text-neutral-600 dark:text-neutral-400 mt-2">
          <span ref={progressNumRef} className="tabular-nums">[000%]</span>
          <div className="w-28 sm:w-40 h-[1.5px] bg-neutral-200 dark:bg-neutral-800 rounded-full overflow-hidden">
            <div
              ref={progressBarRef}
              className="h-full w-full bg-neutral-900 dark:bg-neutral-100 origin-left will-change-transform"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>
          <span
            ref={statusLabelRef}
            className="text-neutral-600 dark:text-neutral-400"
          >
            DECRYPTING
          </span>
        </div>
      </div>
    </aside>
  );
}
