import { useEffect, useLayoutEffect, useRef, memo } from 'react';

let useIsomorphicLayoutEffect = useEffect;
if (typeof window !== 'undefined') {
  useIsomorphicLayoutEffect = useLayoutEffect;
}

const AnimatedContent = ({
  children,
  distance = 100,
  duration = 0.8,
  threshold = 0,
  delay = 0,
  stagger = 0,
  className = '',
}) => {
  const ref = useRef(null);

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    let targets = [el];
    if (stagger > 0 && el.children.length) {
      targets = Array.from(el.children);
    }

    if (reduce) {
      targets.forEach((node) => {
        node.style.opacity = '';
        node.style.transform = '';
        node.style.willChange = '';
      });
      return undefined;
    }

    const fromTransform = `translate3d(0, ${distance}px, 0)`;

    let cancelled = false;
    let observer = null;
    let animations = [];

    const runAnimations = () => {
      const baseDelayMs = Math.max(0, delay) * 1000;
      const durationMs = Math.max(1, duration * 1000);
      const staggerMs = Math.max(0, stagger) * 1000;

      animations = targets.map((node, index) => {
        node.style.willChange = 'transform, opacity';
        node.style.opacity = '';
        node.style.transform = '';
        return node.animate(
          [
            { transform: fromTransform, opacity: 0 },
            { transform: 'translate3d(0, 0, 0)', opacity: 1 }
          ],
          {
            duration: durationMs,
            delay: baseDelayMs + index * staggerMs,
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
      });
    };

    if (typeof IntersectionObserver === 'undefined') {
      runAnimations();
    } else {
      targets.forEach((node) => {
        node.style.opacity = '0';
        node.style.transform = fromTransform;
      });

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
          threshold: Math.max(0, Math.min(1, threshold)),
          rootMargin: '0px'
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
  }, [distance, duration, threshold, delay, stagger]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
};

export default memo(AnimatedContent);
