import { useEffect, useLayoutEffect, useRef, memo } from 'react';

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const AnimatedContent = ({
  children,
  container,
  distance = 100,
  direction = 'vertical',
  reverse = false,
  duration = 0.8,
  initialOpacity = 0,
  animateOpacity = true,
  scale = 1,
  threshold = 0,
  delay = 0,
  stagger = 0,
  staggerFrom = 'start',
  trigger = 'scroll',
  active = true,
  onStart,
  onComplete,
  className = '',
  style,
  ...props
}) => {
  const ref = useRef(null);
  const callbacksRef = useRef({ onStart, onComplete });
  callbacksRef.current = { onStart, onComplete };

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    let scroller = container || null;
    if (typeof scroller === 'string') scroller = document.querySelector(scroller);

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const targets = stagger > 0 && el.children.length ? Array.from(el.children) : [el];
    const horizontal = direction === 'horizontal';
    const sign = reverse ? -1 : 1;

    if (reduce) {
      targets.forEach((node) => {
        node.style.opacity = '';
        node.style.transform = '';
        node.style.willChange = '';
      });
      if (active) callbacksRef.current.onComplete?.();
      return undefined;
    }

    const offset = distance * sign;
    const fromTransform = horizontal
      ? `translate3d(${offset}px, 0, 0) scale(${scale})`
      : `translate3d(0, ${offset}px, 0) scale(${scale})`;
    const fromOpacity = animateOpacity ? initialOpacity : 1;

    if (!active) {
      targets.forEach((node) => {
        node.style.opacity = String(fromOpacity);
        node.style.transform = fromTransform;
      });
      return undefined;
    }

    let cancelled = false;
    let observer = null;
    let animations = [];

    const runAnimations = () => {
      callbacksRef.current.onStart?.();
      const baseDelayMs = Math.max(0, delay) * 1000;
      const durationMs = Math.max(1, duration * 1000);
      const staggerMs = Math.max(0, stagger) * 1000;
      const count = targets.length;

      animations = targets.map((node, index) => {
        const orderIndex =
          staggerFrom === 'end'
            ? count - 1 - index
            : staggerFrom === 'center'
              ? Math.abs(index - (count - 1) / 2)
              : index;
        node.style.willChange = 'transform, opacity';
        node.style.opacity = '';
        node.style.transform = '';
        return node.animate(
          [
            { transform: fromTransform, opacity: fromOpacity },
            { transform: 'translate3d(0, 0, 0) scale(1)', opacity: 1 }
          ],
          {
            duration: durationMs,
            delay: baseDelayMs + orderIndex * staggerMs,
            easing: 'cubic-bezier(0.215, 0.61, 0.355, 1)',
            fill: 'both'
          }
        );
      });

      Promise.all(animations.map((anim) => anim.finished.catch(() => {}))).then(() => {
        if (cancelled) return;
        targets.forEach((node) => {
          node.style.willChange = '';
        });
        animations.forEach((anim) => anim.cancel());
        callbacksRef.current.onComplete?.();
      });
    };

    if (trigger === 'mount' || typeof IntersectionObserver === 'undefined') {
      runAnimations();
    } else {
      targets.forEach((node) => {
        node.style.opacity = String(fromOpacity);
        node.style.transform = fromTransform;
      });

      // Compensate for downward pre-translation when observing the target itself so intersection is never delayed
      const verticalPreOffset =
        !horizontal && !reverse && stagger === 0 ? Math.max(0, distance) : 0;
      const bottomMargin = Math.max(80, verticalPreOffset + 60);

      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (entry && entry.isIntersecting) {
            observer.disconnect();
            observer = null;
            runAnimations();
          }
        },
        {
          root: scroller instanceof HTMLElement ? scroller : null,
          threshold: Math.max(0, Math.min(1, threshold)),
          rootMargin: `0px 0px ${bottomMargin}px 0px`
        }
      );
      observer.observe(el);
    }

    return () => {
      cancelled = true;
      observer?.disconnect();
      animations.forEach((anim) => anim.cancel());
      targets.forEach((node) => {
        node.style.willChange = '';
      });
    };
  }, [
    container,
    distance,
    direction,
    reverse,
    duration,
    initialOpacity,
    animateOpacity,
    scale,
    threshold,
    delay,
    stagger,
    staggerFrom,
    trigger,
    active
  ]);

  return (
    <div ref={ref} className={className} style={style} {...props}>
      {children}
    </div>
  );
};

export default memo(AnimatedContent);
