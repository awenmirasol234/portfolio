import { memo, useRef, useCallback, useEffect, useMemo } from 'react';
import {
  buildGlowVars,
  buildGradientVars,
  isLightColor,
  easeOutCubic,
  easeInCubic,
  getEdgeProximity,
  getCursorAngle,
} from './border-glow-math';
import './BorderGlow.css';

const DEFAULT_GLOW_COLORS = ['#c084fc', '#f472b6', '#38bdf8'];

function animateValue({ start = 0, end = 100, duration = 1000, delay = 0, ease = easeOutCubic, onUpdate, onEnd }) {
  const t0 = performance.now() + delay;
  let rafId = 0;
  let cancelled = false;
  function tick() {
    if (cancelled) return;
    const elapsed = performance.now() - t0;
    const t = Math.min(elapsed / duration, 1);
    onUpdate(start + (end - start) * ease(t));
    if (t < 1) rafId = requestAnimationFrame(tick);
    else if (onEnd) onEnd();
  }
  const timeoutId = setTimeout(() => {
    if (!cancelled) rafId = requestAnimationFrame(tick);
  }, delay);
  return () => {
    cancelled = true;
    clearTimeout(timeoutId);
    if (rafId) cancelAnimationFrame(rafId);
  };
}

const BorderGlow = ({
  children,
  className = '',
  edgeSensitivity = 30,
  glowColor = '40 80 80',
  backgroundColor = '#120F17',
  borderRadius = 28,
  glowRadius = 40,
  glowIntensity = 1.0,
  coneSpread = 25,
  animated = false,
  colors = DEFAULT_GLOW_COLORS,
  fillOpacity = 0.5,
}) => {
  const cardRef = useRef(null);
  const rectRef = useRef(null);
  const rafIdRef = useRef(0);
  const pendingEventRef = useRef(null);

  const measureRect = useCallback(() => {
    if (cardRef.current) {
      rectRef.current = cardRef.current.getBoundingClientRect();
    }
  }, []);

  const updateGlow = useCallback(() => {
    rafIdRef.current = 0;
    const card = cardRef.current;
    const event = pendingEventRef.current;
    if (!card || !event) return;

    if (!rectRef.current) {
      rectRef.current = card.getBoundingClientRect();
    }
    const rect = rectRef.current;
    if (!rect.width || !rect.height) return;

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const edge = getEdgeProximity(rect.width, rect.height, x, y);
    const angle = getCursorAngle(rect.width, rect.height, x, y);

    card.style.setProperty('--edge-proximity', `${(edge * 100).toFixed(2)}`);
    card.style.setProperty('--cursor-angle', `${angle.toFixed(2)}deg`);
  }, []);

  const handlePointerEnter = useCallback((e) => {
    if (e.pointerType === 'touch') return;
    measureRect();
  }, [measureRect]);

  const handlePointerMove = useCallback((e) => {
    if (e.pointerType === 'touch') return;
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    pendingEventRef.current = e;
    if (!rafIdRef.current) {
      rafIdRef.current = requestAnimationFrame(updateGlow);
    }
  }, [updateGlow]);

  const handlePointerLeave = useCallback(() => {
    if (rafIdRef.current) {
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = 0;
    }
    rectRef.current = null;
  }, []);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return undefined;
    if (typeof window !== 'undefined' && window.matchMedia?.('(hover: none) and (pointer: coarse)').matches) {
      return undefined;
    }

    const observer = new ResizeObserver(() => {
      measureRect();
    });
    observer.observe(card);

    return () => {
      observer.disconnect();
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, [measureRect]);

  useEffect(() => {
    if (!animated || !cardRef.current) return undefined;
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }
    const card = cardRef.current;
    let observer = null;
    let cancels = [];

    const startSweep = () => {
      const angleStart = 110;
      const angleEnd = 465;
      card.classList.add('sweep-active');
      card.style.setProperty('--cursor-angle', `${angleStart}deg`);

      cancels = [
        animateValue({ duration: 500, onUpdate: v => card.style.setProperty('--edge-proximity', v) }),
        animateValue({ ease: easeInCubic, duration: 1500, end: 50, onUpdate: v => {
          card.style.setProperty('--cursor-angle', `${(angleEnd - angleStart) * (v / 100) + angleStart}deg`);
        }}),
        animateValue({ ease: easeOutCubic, delay: 1500, duration: 2250, start: 50, end: 100, onUpdate: v => {
          card.style.setProperty('--cursor-angle', `${(angleEnd - angleStart) * (v / 100) + angleStart}deg`);
        }}),
        animateValue({ ease: easeInCubic, delay: 2500, duration: 1500, start: 100, end: 0,
          onUpdate: v => card.style.setProperty('--edge-proximity', v),
          onEnd: () => card.classList.remove('sweep-active'),
        }),
      ];
    };

    if (typeof IntersectionObserver === 'undefined') {
      startSweep();
    } else {
      observer = new IntersectionObserver(
        entries => {
          if (!entries.some(entry => entry.isIntersecting)) return;
          observer?.disconnect();
          observer = null;
          startSweep();
        },
        { rootMargin: '0px' }
      );
      observer.observe(card);
    }

    return () => {
      observer?.disconnect();
      cancels.forEach(cancel => cancel());
      card.classList.remove('sweep-active');
    };
  }, [animated]);

  const glowVars = useMemo(() => buildGlowVars(glowColor, glowIntensity), [glowColor, glowIntensity]);
  const gradientVars = useMemo(() => buildGradientVars(colors), [colors]);
  const lightSurface = useMemo(() => isLightColor(backgroundColor), [backgroundColor]);

  return (
    <div
      ref={cardRef}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={['border-glow-card', lightSurface && 'border-glow-card--light', className].filter(Boolean).join(' ')}
      style={{
        '--card-bg': backgroundColor,
        '--edge-sensitivity': edgeSensitivity,
        '--border-radius': `${borderRadius}px`,
        '--glow-padding': `${glowRadius}px`,
        '--cone-spread': coneSpread,
        '--fill-opacity': fillOpacity,
        ...glowVars,
        ...gradientVars,
      }}
    >
      <span className="edge-light" />
      <div className="border-glow-inner">
        {children}
      </div>
    </div>
  );
};

export default memo(BorderGlow);
