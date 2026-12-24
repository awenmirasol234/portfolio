import { memo, useRef, useCallback, useEffect, useMemo } from 'react';
import {
  buildGlowVars,
  buildGradientVars,
  isLightColor,
  getEdgeProximity,
  getCursorAngle,
} from './border-glow-math';
import './BorderGlow.css';

const DEFAULT_GLOW_COLORS = ['#c084fc', '#f472b6', '#38bdf8'];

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

    const handleScroll = () => {
      rectRef.current = null;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, [measureRect]);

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
        '--glow-radius': `${glowRadius}px`,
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
