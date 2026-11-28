/**
 * GSAP-powered entrance stagger and scroll trigger wrapper.
 * Coordinates entrance distance, direction, opacity, blur, and wipe animations
 * either on component mount or as elements enter the viewport.
 */

import { useEffect, useLayoutEffect, useRef, memo } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const WIPES = {
  up: 'linear-gradient(to top, #000 calc(var(--ac-wipe) * 140% - 40%), transparent calc(var(--ac-wipe) * 140%))',
  down: 'linear-gradient(to bottom, #000 calc(var(--ac-wipe) * 140% - 40%), transparent calc(var(--ac-wipe) * 140%))',
  left: 'linear-gradient(to left, #000 calc(var(--ac-wipe) * 140% - 40%), transparent calc(var(--ac-wipe) * 140%))',
  right: 'linear-gradient(to right, #000 calc(var(--ac-wipe) * 140% - 40%), transparent calc(var(--ac-wipe) * 140%))',
  center:
    'radial-gradient(farthest-corner at 50% 50%, #000 calc(var(--ac-wipe) * 140% - 40%), transparent calc(var(--ac-wipe) * 140%))'
};

const AnimatedContent = ({
  children,
  container,
  distance = 100,
  direction = 'vertical',
  reverse = false,
  duration = 0.8,
  ease = 'power3.out',
  initialOpacity = 0,
  animateOpacity = true,
  scale = 1,
  blur = 0,
  rotate = 0,
  tilt = 0,
  wipe = 'none',
  threshold = 0,
  delay = 0,
  stagger = 0,
  staggerFrom = 'start',
  trigger = 'scroll',
  active = true,
  once = true,
  scrub = false,
  disappearAfter = 0,
  disappearDuration = 0.5,
  disappearEase = 'power3.in',
  onStart,
  onComplete,
  onDisappearanceComplete,
  className = '',
  style,
  ...props
}) => {
  const ref = useRef(null);
  const callbacksRef = useRef({ onStart, onComplete, onDisappearanceComplete });
  callbacksRef.current = { onStart, onComplete, onDisappearanceComplete };

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    let scroller = container || null;
    if (typeof scroller === 'string') scroller = document.querySelector(scroller);

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    const isSimpleWaapiCandidate =
      !scrub &&
      wipe === 'none' &&
      blur <= 0 &&
      !rotate &&
      !tilt &&
      disappearAfter <= 0;

    const canUseWaapiMount = trigger === 'mount' && isSimpleWaapiCandidate;
    const canUseWaapiScroll =
      trigger === 'scroll' &&
      once &&
      isSimpleWaapiCandidate &&
      typeof IntersectionObserver !== 'undefined';

    if (canUseWaapiMount || canUseWaapiScroll) {
      const targets = stagger > 0 && el.children.length ? Array.from(el.children) : [el];
      const horizontal = direction === 'horizontal';
      const sign = reverse ? -1 : 1;
      const offset = distance * sign;
      const fromTransform = horizontal
        ? `translate3d(${offset}px, 0, 0) scale(${scale})`
        : `translate3d(0, ${offset}px, 0) scale(${scale})`;
      const fromOpacity = animateOpacity ? initialOpacity : 1;

      if (reduce) {
        targets.forEach((node) => {
          node.style.opacity = '';
          node.style.transform = '';
          node.style.willChange = '';
        });
        if (active) callbacksRef.current.onComplete?.();
        return undefined;
      }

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

      if (canUseWaapiMount) {
        runAnimations();
      } else {
        // Initial state before intersection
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
    }

    const ctx = gsap.context(() => {
      const targets = stagger > 0 && el.children.length ? Array.from(el.children) : [el];
      const horizontal = direction === 'horizontal';
      const axis = horizontal ? 'x' : 'y';
      const sign = reverse ? -1 : 1;
      const mask = WIPES[wipe];

      if (reduce) {
        callbacksRef.current.onComplete?.();
        return;
      }

      const safeBlur = Math.min(Math.max(0, blur), 16);
      const from = {
        [axis]: distance * sign,
        scale,
        opacity: animateOpacity ? initialOpacity : 1,
        force3D: true
      };
      const to = {
        [axis]: 0,
        scale: 1,
        opacity: 1,
        duration,
        ease,
        force3D: true
      };

      if (safeBlur > 0) {
        from.filter = `blur(${safeBlur}px)`;
        to.filter = 'blur(0px)';
      }
      if (rotate) {
        from.rotation = rotate * sign;
        to.rotation = 0;
      }
      if (tilt) {
        const tiltAxis = horizontal ? 'rotationY' : 'rotationX';
        from[tiltAxis] = horizontal ? -tilt * sign : tilt * sign;
        to[tiltAxis] = 0;
        from.transformPerspective = 900;
        to.transformPerspective = 900;
      }
      if (mask) {
        gsap.set(targets, { maskImage: mask, webkitMaskImage: mask });
        from['--ac-wipe'] = 0;
        to['--ac-wipe'] = 1;
      }
      if (stagger > 0) to.stagger = { each: stagger, from: staggerFrom };

      const settle = () => {
        if (scrub) return;
        gsap.set(targets, {
          clearProps: mask ? 'filter,transform,willChange,maskImage,webkitMaskImage' : 'filter,transform,willChange'
        });
      };

      const disappear = () => {
        if (disappearAfter <= 0) return;
        const out = {
          [axis]: -distance * sign,
          scale: 0.8,
          opacity: animateOpacity ? initialOpacity : 0,
          delay: disappearAfter,
          duration: disappearDuration,
          ease: disappearEase,
          force3D: true,
          onComplete: () => callbacksRef.current.onDisappearanceComplete?.()
        };
        if (safeBlur > 0) out.filter = `blur(${safeBlur}px)`;
        if (stagger > 0) out.stagger = { each: stagger, from: staggerFrom };
        gsap.to(targets, out);
      };

      const tl = gsap.timeline({
        paused: true,
        onStart: () => {
          gsap.set(targets, { willChange: 'transform, opacity' });
          callbacksRef.current.onStart?.();
        },
        onComplete: () => {
          callbacksRef.current.onComplete?.();
          settle();
          if (once && !scrub) disappear();
        }
      });
      tl.fromTo(targets, from, to, scrub ? 0 : Math.max(delay, 0));

      if (trigger === 'mount') {
        if (active) tl.play();
        return;
      }

      const start = threshold <= 0 ? 'top 100%' : `top ${(1 - threshold) * 100}%`;

      if (scrub) {
        ScrollTrigger.create({
          trigger: el,
          scroller,
          start,
          end: `top ${Math.max((1 - threshold) * 100 - 45, 5)}%`,
          scrub: scrub === true ? true : Math.max(Number(scrub) || 0, 0.01),
          animation: tl
        });
        return;
      }

      ScrollTrigger.create({
        trigger: el,
        scroller,
        start,
        once,
        onEnter: () => tl.play(),
        onLeaveBack: once
          ? undefined
          : () => {
              if (mask) gsap.set(targets, { maskImage: mask, webkitMaskImage: mask });
              tl.reverse();
            }
      });
    }, el);

    return () => ctx.revert();
  }, [
    container,
    distance,
    direction,
    reverse,
    duration,
    ease,
    initialOpacity,
    animateOpacity,
    scale,
    blur,
    rotate,
    tilt,
    wipe,
    threshold,
    delay,
    stagger,
    staggerFrom,
    trigger,
    active,
    once,
    scrub,
    disappearAfter,
    disappearDuration,
    disappearEase
  ]);

  return (
    <div ref={ref} className={className} style={style} {...props}>
      {children}
    </div>
  );
};

export default memo(AnimatedContent);

