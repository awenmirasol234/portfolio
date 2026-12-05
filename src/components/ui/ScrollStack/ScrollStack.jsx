/**
 * Sticky stacked card scroller with perspective scaling, progressive shade dimming,
 * and defensive mobile Safari address bar collapse filtering.
 */

import { Children, Fragment, isValidElement, useLayoutEffect, useRef, memo } from 'react';
import { calculateStackDepths } from './scroll-stack-math';
import './ScrollStack.css';

const resolveOffset = (value, size) => {
  if (typeof value === 'number') return value;
  const text = String(value).trim();
  if (text.endsWith('%')) return (parseFloat(text) / 100) * size;
  if (text.endsWith('vh') || text.endsWith('dvh') || text.endsWith('svh')) {
    return (parseFloat(text) / 100) * (typeof window !== 'undefined' ? window.innerHeight : size);
  }
  return parseFloat(text) || 0;
};

const toLength = value => (typeof value === 'number' ? `${value}px` : value);

export const ScrollStackItem = ({ children, itemClassName = '', style }) => (
  <div className={`scroll-stack-card ${itemClassName}`.trim()} style={style}>
    {children}
    <span className="scroll-stack-card__shade" aria-hidden="true" />
  </div>
);

const ScrollStack = ({
  children,
  className = '',
  itemDistance = 100,
  itemStackDistance = 24,
  stackPosition = '15%',
  itemScale = 0.03,
  baseScale,
  dimAmount = 0.2,
  blurAmount = 0,
  tiltAmount = 0,
  rotationAmount = 0,
  holdDistance = 200,
  useWindowScroll = true,
  onStackComplete
}) => {
  const rootRef = useRef(null);
  const innerRef = useRef(null);
  const endRef = useRef(null);
  const settingsRef = useRef(null);
  const scheduleRef = useRef(null);
  const items = Children.toArray(children);

  const resolvedBaseScale =
    baseScale !== undefined
      ? baseScale
      : Math.max(0.5, 1 - (items.length - 1) * itemScale);

  useLayoutEffect(() => {
    settingsRef.current = {
      itemDistance,
      itemStackDistance,
      stackPosition,
      itemScale,
      baseScale: resolvedBaseScale,
      dimAmount,
      blurAmount,
      tiltAmount,
      rotationAmount,
      holdDistance,
      onStackComplete
    };
    scheduleRef.current?.();
  }, [
    itemDistance,
    itemStackDistance,
    stackPosition,
    itemScale,
    resolvedBaseScale,
    dimAmount,
    blurAmount,
    tiltAmount,
    rotationAmount,
    holdDistance,
    onStackComplete
  ]);

  useLayoutEffect(() => {
    const root = rootRef.current;
    const inner = innerRef.current;
    const end = endRef.current;
    if (!root || !inner || !end) return undefined;

    const windowed = useWindowScroll;
    const target = windowed ? window : root;
    const cache = new Map();
    let measureFrame = 0;
    let scrollFrame = 0;
    let complete = false;
    let cachedPoints = [];
    let cachedHeights = [];
    let cachedCards = [];
    let cachedShades = [];
    let cachedOffset = 24;
    let lastWidth = typeof window !== 'undefined' ? window.innerWidth : 0;
    let lastMeasuredHeight = typeof window !== 'undefined' ? window.innerHeight : 0;
    let lastAppliedScroll = Number.NaN;
    let isActive = typeof IntersectionObserver === 'undefined';
    const reduceMotion =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    const readScroll = () => (windowed ? window.scrollY : root.scrollTop);

    const write = (key, value, apply) => {
      if (cache.get(key) === value) return false;
      cache.set(key, value);
      apply(value);
      return true;
    };

    const applyScroll = () => {
      scrollFrame = 0;
      const settings = settingsRef.current;
      const count = cachedCards.length;
      if (!settings || !count || !cachedPoints.length) return;

      const currentScroll = readScroll();
      if (currentScroll === lastAppliedScroll) return;
      lastAppliedScroll = currentScroll;

      const depths = calculateStackDepths(currentScroll, cachedPoints, cachedHeights, cachedOffset);
      const lastCover = depths[count - 2] ?? 0;
      const dimStep = Math.min(Math.max(settings.dimAmount, 0), 1);
      const hasTilt = !reduceMotion && (settings.tiltAmount !== 0 || settings.rotationAmount !== 0);

      for (let i = 0; i < count; i++) {
        const card = cachedCards[i];
        if (!card) continue;
        const depth = depths[i];
        const lean = Math.min(depth, 1);
        const scale = reduceMotion
          ? 1
          : Math.max(Math.min(settings.baseScale, 1), 1 - depth * settings.itemScale);
        const tilt = -lean * settings.tiltAmount;
        const turn = lean * settings.rotationAmount * (i % 2 ? -1 : 1);
        const blur = reduceMotion ? 0 : depth * settings.blurAmount;
        const dim = 1 - Math.pow(1 - dimStep, depth);
        const transform = reduceMotion
          ? ''
          : hasTilt
          ? (depth < 0.0005
              ? ''
              : `perspective(1200px) rotateX(${tilt.toFixed(2)}deg) rotate(${turn.toFixed(2)}deg) scale3d(${scale.toFixed(4)}, ${scale.toFixed(4)}, 1)`)
          : (depth < 0.0005
              ? ''
              : `scale3d(${scale.toFixed(4)}, ${scale.toFixed(4)}, 1)`);

        write(`transform${i}`, transform, value => {
          card.style.transform = value;
        });
        if (settings.blurAmount > 0) {
          write(`filter${i}`, blur > 0.01 ? `blur(${blur.toFixed(2)}px)` : '', value => {
            card.style.filter = value;
          });
        }
        write(`dim${i}`, dim.toFixed(3), value => {
          const shade = cachedShades[i];
          if (shade) {
            shade.style.opacity = value;
          } else {
            card.style.setProperty('--scroll-stack-dim', value);
          }
        });
      }

      const done = count > 1 && lastCover >= 0.999;
      if (done !== complete) {
        complete = done;
        if (done) settings.onStackComplete?.();
      }
    };

    const measureLayout = () => {
      measureFrame = 0;
      const settings = settingsRef.current;
      const slots = Array.from(inner.children).filter(child => child.hasAttribute('data-stack-slot'));
      if (!settings || !slots.length) return;

      // Batch all DOM geometry reads before style writes to avoid forced synchronous reflow
      const viewHeight = windowed ? window.innerHeight : root.clientHeight;
      const viewTop = windowed ? 0 : root.getBoundingClientRect().top + root.clientTop;
      const heights = slots.map(slot => slot.offsetHeight);
      const currentScroll = readScroll();
      const innerRect = inner.getBoundingClientRect();

      const stackTop = Math.round(resolveOffset(settings.stackPosition, viewHeight));
      const offset = settings.itemStackDistance;
      const lastPin = stackTop + (slots.length - 1) * offset;
      const padTop = windowed ? 0 : stackTop;
      const endHeight =
        settings.holdDistance + (windowed ? 0 : Math.max(0, viewHeight - lastPin - heights[heights.length - 1]));

      // Update sticky slot top positions in exact integer pixels to prevent subpixel jitter
      slots.forEach((slot, index) => {
        const topPx = `${Math.round(stackTop + index * offset)}px`;
        write(`slotTop${index}`, topPx, value => {
          slot.style.top = value;
        });
      });

      write('padTop', padTop, value => {
        inner.style.paddingTop = `${value}px`;
      });
      write('endHeight', endHeight, value => {
        end.style.height = `${value}px`;
      });

      cachedCards = slots.map(slot => slot.firstElementChild);
      cachedShades = cachedCards.map(card => card?.querySelector('.scroll-stack-card__shade') ?? null);

      const innerDocTop = (windowed ? innerRect.top + currentScroll : innerRect.top - viewTop + currentScroll) + padTop;

      let flow = innerDocTop;
      cachedPoints = heights.map((height, i) => {
        const point = flow - stackTop - i * offset;
        flow += height + settings.itemDistance;
        return point;
      });
      cachedHeights = heights;
      cachedOffset = offset;

      lastAppliedScroll = Number.NaN;
      applyScroll();
    };

    const scheduleMeasure = () => {
      const currentWidth = window.innerWidth;
      const currentHeight = window.innerHeight;
      // On mobile Safari, address bar collapse triggers vertical-only resize during scroll.
      // Ignore minor vertical-only resizes (< 120px) while the page is scrolled to prevent trigger jump.
      if (
        currentWidth === lastWidth &&
        Math.abs(currentHeight - lastMeasuredHeight) < 120 &&
        readScroll() > 0
      ) {
        return;
      }
      lastWidth = currentWidth;
      lastMeasuredHeight = currentHeight;
      if (!measureFrame) measureFrame = requestAnimationFrame(measureLayout);
    };

    const scheduleScroll = () => {
      if (!isActive) return;
      if (!scrollFrame) scrollFrame = requestAnimationFrame(applyScroll);
    };

    const observer = new ResizeObserver(scheduleMeasure);
    observer.observe(root);
    observer.observe(inner);

    let intersectionObserver = null;
    if (typeof IntersectionObserver !== 'undefined') {
      intersectionObserver = new IntersectionObserver(
        entries => {
          const nextActive = entries[entries.length - 1]?.isIntersecting ?? true;
          if (nextActive === isActive) return;
          isActive = nextActive;
          if (isActive) {
            root.setAttribute('data-stack-active', '');
            scheduleScroll();
          } else {
            applyScroll();
            root.removeAttribute('data-stack-active');
          }
        },
        { rootMargin: '0px' }
      );
      intersectionObserver.observe(root);
    } else {
      root.setAttribute('data-stack-active', '');
    }

    target.addEventListener('scroll', scheduleScroll, { passive: true });
    window.addEventListener('resize', scheduleMeasure);
    scheduleRef.current = scheduleMeasure;
    measureLayout();

    return () => {
      cancelAnimationFrame(measureFrame);
      cancelAnimationFrame(scrollFrame);
      observer.disconnect();
      intersectionObserver?.disconnect();
      target.removeEventListener('scroll', scheduleScroll);
      window.removeEventListener('resize', scheduleMeasure);
      scheduleRef.current = null;
    };
  }, [useWindowScroll, items.length]);

  return (
    <div
      ref={rootRef}
      className={`scroll-stack ${useWindowScroll ? 'scroll-stack--window' : 'scroll-stack--contained'} ${className}`.trim()}
    >
      <div ref={innerRef} className="scroll-stack__inner">
        {items.map((child, index) => {
          const gap = itemDistance - (items.length - index) * itemStackDistance;
          return (
            <Fragment key={isValidElement(child) ? (child.key ?? index) : index}>
              {index > 0 ? (
                <div aria-hidden="true" style={{ height: Math.max(0, gap), marginTop: Math.min(0, gap) }} />
              ) : null}
              <div
                data-stack-slot=""
                className="scroll-stack__slot"
                style={{
                  top: `calc(${toLength(stackPosition)} + ${index * itemStackDistance}px)`,
                  marginBottom: (items.length - 1 - index) * itemStackDistance,
                  zIndex: index + 1
                }}
              >
                {child}
              </div>
            </Fragment>
          );
        })}
        <div ref={endRef} className="scroll-stack__end" aria-hidden="true" />
      </div>
    </div>
  );
};

export default memo(ScrollStack);
