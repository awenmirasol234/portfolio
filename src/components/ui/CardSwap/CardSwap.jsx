/**
 * Physics-based 3D card swapping deck with spring-mass-damping Euler integration,
 * perspective projection, gesture dragging, and autoplay rotation.
 * Exposes imperative next() and prev() methods via forwarded ref.
 */

import {
  Children,
  forwardRef,
  isValidElement,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useMemo,
  useRef,
  memo
} from 'react';
import './CardSwap.css';

const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

const THEMES = {
  dark: {
    '--swap-tile': 'linear-gradient(180deg, #1a1a1d 0%, #141416 100%)',
    '--swap-tile-edge': 'rgba(255, 255, 255, 0.08)',
    '--swap-tile-highlight': 'rgba(255, 255, 255, 0.12)',
    '--swap-shadow': '0 30px 60px -24px rgba(0, 0, 0, 0.8), 0 10px 24px -12px rgba(0, 0, 0, 0.55)',
    '--swap-media-edge': 'rgba(255, 255, 255, 0.06)',
    '--swap-ink': '#f4f4f5',
    '--swap-badge': 'rgba(255, 255, 255, 0.08)',
    '--swap-shade': '#0C0C0D'
  },
  light: {
    '--swap-tile': 'linear-gradient(180deg, #ffffff 0%, #f9f9f8 100%)',
    '--swap-tile-edge': 'rgba(24, 24, 27, 0.08)',
    '--swap-tile-highlight': 'rgba(255, 255, 255, 1)',
    '--swap-shadow': '0 30px 60px -28px rgba(24, 24, 27, 0.35), 0 10px 24px -14px rgba(24, 24, 27, 0.2)',
    '--swap-media-edge': 'rgba(24, 24, 27, 0.06)',
    '--swap-ink': '#27272a',
    '--swap-badge': 'rgba(24, 24, 27, 0.05)',
    '--swap-shade': '#F8F8F7'
  }
};

const PERSPECTIVE = 900;
const TAU = Math.PI * 2;
const STEP = 1 / 240;
const AXES = ['x', 'y', 'z', 'r', 'p'];
const DOWN = { x: 0, y: 1 };

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

/**
 * Calculates 3D bounding box accounting for perspective projection,
 * card elevation offsets, skew angle, and hover spread padding.
 */
const stackBounds = ({ width, height, cardDistance, verticalDistance, depth, skewAmount, visible, hoverSpread, pad }) => {
  const slope = Math.tan((skewAmount * Math.PI) / 180);
  const spread = 1 + Math.max(0, hoverSpread);
  const padding = pad ?? (width <= 400 ? 12 : 32);
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  for (let i = 0; i < visible; i++) {
    const scale = PERSPECTIVE / (PERSPECTIVE + i * depth);
    for (const u of [-width / 2, width / 2]) {
      for (const v of [-height / 2, height / 2]) {
        const x = (i * cardDistance * spread + u) * scale;
        const y = (-i * verticalDistance * spread + v + u * slope) * scale;
        minX = Math.min(minX, x);
        maxX = Math.max(maxX, x);
        minY = Math.min(minY, y);
        maxY = Math.max(maxY, y);
      }
    }
  }
  return {
    width: Math.ceil(maxX - minX + padding * 2),
    height: Math.ceil(maxY - minY + padding * 2),
    originX: padding - minX,
    originY: padding - minY
  };
};

export const Card = forwardRef(({ customClass, className, children, ...rest }, ref) => (
  <div ref={ref} {...rest} className={['card-swap-card', customClass, className].filter(Boolean).join(' ')}>
    {children}
    <span className="card-swap-card-rim" aria-hidden="true" />
  </div>
));
Card.displayName = 'Card';

const toNumeric = (val, fallback = 0) => {
  if (typeof val === 'number') return isNaN(val) ? fallback : val;
  if (typeof val === 'string') {
    const parsed = parseFloat(val);
    return isNaN(parsed) ? fallback : parsed;
  }
  return fallback;
};

const CardSwap = forwardRef(
  (
    {
      width = 460,
      height = 340,
      cardDistance: propCardDistance,
      verticalDistance: propVerticalDistance,
      depth: propDepth,
      skewAmount: propSkewAmount,
      skew: propSkew,
      visibleCards = 4,
      delay: propDelay,
      autoplay = true,
      pauseOnHover = true,
      draggable = true,
      speed: propSpeed,
      bounce: propBounce,
      parallax = 0.5,
      hoverSpread: propHoverSpread,
      dim = 0.5,
      cardRadius = 18,
      pad: propPad,
      intro = true,
      theme = 'dark',
      onSelectActiveCard,
      onChange,
      className = '',
      children
    },
    ref
  ) => {
    const cardDistance = toNumeric(propCardDistance, 60);
    const verticalDistance = toNumeric(propVerticalDistance, 70);
    const depth = toNumeric(propDepth, 90);
    const skewAmount = toNumeric(propSkewAmount ?? propSkew, 6);
    const delay = toNumeric(propDelay, 4000);
    const speed = toNumeric(propSpeed, 1);
    const bounce = toNumeric(propBounce, 0.35);
    const hoverSpread = toNumeric(propHoverSpread, 0.12);
    const parsedVisibleCards = toNumeric(visibleCards, 4);
    const parsedParallax = toNumeric(parallax, 0.5);
    const parsedDim = toNumeric(dim, 0.5);
    const parsedRadius = toNumeric(cardRadius, 18);

    const rootRef = useRef(null);
    const stageRef = useRef(null);
    const slotRefs = useRef([]);
    const shadeRefs = useRef([]);
    const apiRef = useRef(null);
    const settingsRef = useRef(null);

    const cards = useMemo(() => Children.toArray(children).filter(isValidElement), [children]);
    const count = cards.length;
    const cardWidth = Math.max(40, Number(width) || 460);
    const cardHeight = Math.max(40, Number(height) || 340);
    const visible = clamp(Math.round(parsedVisibleCards), 1, Math.max(1, count));

    const bounds = useMemo(
      () =>
        stackBounds({
          width: cardWidth,
          height: cardHeight,
          cardDistance,
          verticalDistance,
          depth: Math.max(0, depth),
          skewAmount,
          visible,
          hoverSpread,
          pad: propPad
        }),
      [cardWidth, cardHeight, cardDistance, verticalDistance, depth, skewAmount, visible, hoverSpread, propPad]
    );

    settingsRef.current = {
      width: cardWidth,
      height: cardHeight,
      dx: cardDistance,
      dy: verticalDistance,
      dz: Math.max(0, depth),
      skew: skewAmount,
      visible,
      delay,
      autoplay,
      pauseOnHover,
      draggable,
      speed: clamp(speed, 0.1, 4),
      bounce: clamp(bounce, 0, 1),
      parallax: clamp(parsedParallax, 0, 1),
      hoverSpread: Math.max(0, hoverSpread),
      dim: clamp(parsedDim, 0, 1),
      bounds,
      onSelectActiveCard,
      onChange
    };

    useImperativeHandle(
      ref,
      () => ({
        next: () => apiRef.current?.next(),
        prev: () => apiRef.current?.prev()
      }),
      []
    );

    useIsomorphicLayoutEffect(() => {
      const root = rootRef.current;
      const stage = stageRef.current;
      if (!root || !stage || !count) return undefined;
      const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
      const hasHover = window.matchMedia?.('(hover: hover)').matches ?? true;
      const s0 = settingsRef.current;

      const deck = Array.from({ length: count }, (_, index) => ({
        el: slotRefs.current[index],
        shade: shadeRefs.current[index],
        index,
        pos: index,
        from: index,
        hold: 0,
        nudge: 0,
        phase: 'rest',
        dir: { x: 0, y: 1 },
        tilt: 0,
        top: 0,
        under: false,
        settled: true,
        lastTransform: '',
        lastShadeHidden: null,
        lastDeep: null,
        x: 0,
        y: 0,
        z: 0,
        r: 0,
        p: 0,
        v: { x: 0, y: 0, z: 0, r: 0, p: 0 }
      }));
      const state = {
        order: deck.map(card => card.index),
        raf: 0,
        last: 0,
        timer: 0,
        queue: [],
        layers: 0,
        scale: 1,
        hovered: false,
        overCard: false,
        inView: false,
        introPending: Boolean(intro && !reduce),
        lastPerspectiveOrigin: '',
        drag: null,
        spread: 0,
        spreadV: 0,
        px: 0,
        py: 0,
        pvx: 0,
        pvy: 0,
        tx: 0,
        ty: 0,
        dragged: false,
        autoplay: s0.autoplay,
        delay: s0.delay
      };

      const slot = (position, s) => {
        const q = Math.min(position, s.visible);
        const spread = 1 + state.spread;
        return { x: q * s.dx * spread, y: -q * s.dy * spread, z: -q * s.dz, r: 0, p: q };
      };

      const clearance = (s, dir) => Math.abs(dir.x) * s.width + Math.abs(dir.y) * s.height + 12;

      const targetOf = (card, s, time) => {
        if (card.phase === 'exit') {
          const base = slot(0, s);
          const reach = clearance(s, card.dir) * 1.3;
          return { x: base.x + card.dir.x * reach, y: base.y + card.dir.y * reach, z: base.z, r: card.tilt, p: 0 };
        }
        if (card.phase === 'enter') {
          const base = slot(0, s);
          return { x: base.x, y: base.y + clearance(s, DOWN) * 1.3, z: base.z, r: 0, p: card.p };
        }
        const position = (time < card.hold ? card.from : card.pos) + card.nudge;
        return slot(Math.max(0, position), s);
      };

      const layerOf = card => {
        if (card.top) return 1000 + card.top;
        if (card.under) return 1;
        return 10 + (count - card.pos) * 2;
      };

      const write = (card, s) => {
        const { el, shade } = card;
        if (!el) return;
        const skew = s.skew !== 0 ? ` skewY(${s.skew}deg)` : '';
        const transform = `translate3d(${card.x.toFixed(2)}px, ${card.y.toFixed(2)}px, ${card.z.toFixed(2)}px) rotate(${card.r.toFixed(3)}deg)${skew}`;
        if (card.lastTransform !== transform) {
          el.style.transform = transform;
          card.lastTransform = transform;
        }

        const z = layerOf(card);
        if (card.lastZ !== z) {
          el.style.zIndex = String(z);
          card.lastZ = z;
        }

        const fade = clamp(s.visible - card.p, 0, 1);
        const opacity = fade < 1 ? fade.toFixed(3) : '';
        if (card.lastOpacity !== opacity) {
          el.style.opacity = opacity;
          card.lastOpacity = opacity;
        }

        const isHidden = fade <= 0.001;
        if (card.lastHidden !== isHidden) {
          el.style.visibility = isHidden ? 'hidden' : '';
          card.lastHidden = isHidden;
        }

        if (shade) {
          const depthT = clamp(card.p / Math.max(1, s.visible - 1), 0, 1);
          const shadeOpacity = (s.dim * 0.62 * depthT).toFixed(3);
          const shadeHidden = shadeOpacity === '0.000';
          if (card.lastShadeHidden !== shadeHidden) {
            shade.style.visibility = shadeHidden ? 'hidden' : '';
            card.lastShadeHidden = shadeHidden;
          }
          if (!shadeHidden && card.lastShadeOpacity !== shadeOpacity) {
            shade.style.opacity = shadeOpacity;
            card.lastShadeOpacity = shadeOpacity;
          }
        }

        const cursor = card.phase === 'drag' ? 'grabbing' : card.pos > 0 ? 'pointer' : s.draggable ? 'grab' : '';
        if (card.lastCursor !== cursor) {
          el.style.cursor = cursor;
          card.lastCursor = cursor;
        }

        const isFront = card.pos === 0;
        if (card.lastFront !== isFront) {
          if (isFront) el.setAttribute('data-front', '');
          else el.removeAttribute('data-front');
          card.lastFront = isFront;
        }

        const isDeep = card.pos >= 3;
        if (card.lastDeep !== isDeep) {
          if (isDeep) el.setAttribute('data-deep', '');
          else el.removeAttribute('data-deep');
          card.lastDeep = isDeep;
        }
      };

      const writeStage = s => {
        const ox = Math.round((s.bounds.originX + state.px) * 2) / 2;
        const oy = Math.round((s.bounds.originY + state.py) * 2) / 2;
        const origin = `${ox}px ${oy}px`;
        if (state.lastPerspectiveOrigin !== origin) {
          stage.style.perspectiveOrigin = origin;
          state.lastPerspectiveOrigin = origin;
        }
      };

      const integrate = (card, target, omega, zeta, dt) => {
        const k = omega * omega;
        const d = 2 * zeta * omega;
        const steps = Math.max(1, Math.ceil(dt / STEP));
        const h = dt / steps;
        for (let i = 0; i < steps; i++) {
          for (const axis of AXES) {
            const velocity = card.v[axis] + (k * (target[axis] - card[axis]) - d * card.v[axis]) * h;
            card.v[axis] = velocity;
            card[axis] += velocity * h;
          }
        }
      };

      const scalar = (value, velocity, target, omega, zeta, dt) => {
        const k = omega * omega;
        const d = 2 * zeta * omega;
        const steps = Math.max(1, Math.ceil(dt / STEP));
        const h = dt / steps;
        let x = value;
        let v = velocity;
        for (let i = 0; i < steps; i++) {
          v += (k * (target - x) - d * v) * h;
          x += v * h;
        }
        return [x, v];
      };

      const frame = time => {
        state.raf = 0;
        const s = settingsRef.current;
        const dt = state.last ? Math.min(0.05, (time - state.last) / 1000) : 1 / 60;
        state.last = time;
        const speed = s.speed;
        const restOmega = TAU * 1.7 * speed;
        const restZeta = reduce ? 1 : 1 - 0.72 * s.bounce;
        const exitOmega = TAU * 1.9 * speed;
        let busy = false;

        const prevSpread = state.spread;
        const spreadTarget = state.hovered && !reduce ? s.hoverSpread : 0;
        const spreadMoving =
          Math.abs(state.spread - spreadTarget) > 0.0005 || Math.abs(state.spreadV) > 0.0005;
        if (spreadMoving) {
          [state.spread, state.spreadV] = scalar(state.spread, state.spreadV, spreadTarget, TAU * 1.4, 0.9, dt);
          busy = true;
        } else {
          state.spread = spreadTarget;
          state.spreadV = 0;
        }
        const spreadChanged = Math.abs(state.spread - prevSpread) > 1e-6;

        const targetPx = reduce ? 0 : state.tx;
        const targetPy = reduce ? 0 : state.ty;
        const parallaxMoving =
          Math.abs(state.px - targetPx) > 0.05 ||
          Math.abs(state.py - targetPy) > 0.05 ||
          Math.abs(state.pvx) + Math.abs(state.pvy) > 0.05;
        if (parallaxMoving) {
          [state.px, state.pvx] = scalar(state.px, state.pvx, targetPx, TAU * 1.1, 1, dt);
          [state.py, state.pvy] = scalar(state.py, state.pvy, targetPy, TAU * 1.1, 1, dt);
          busy = true;
          writeStage(s);
        } else if (state.px !== targetPx || state.py !== targetPy || state.pvx !== 0 || state.pvy !== 0) {
          state.px = targetPx;
          state.py = targetPy;
          state.pvx = 0;
          state.pvy = 0;
          writeStage(s);
        }

        for (const card of deck) {
          if (card.phase === 'drag') {
            busy = true;
            card.settled = false;
            write(card, s);
            continue;
          }
          if (card.settled && !spreadChanged && card.hold <= time) {
            continue;
          }
          const target = targetOf(card, s, time);
          if (reduce) {
            Object.assign(card, target);
            card.v = { x: 0, y: 0, z: 0, r: 0, p: 0 };
            card.phase = 'rest';
            card.top = 0;
            card.under = false;
            card.hold = 0;
            card.settled = true;
            write(card, s);
            continue;
          }
          const moving = card.phase === 'exit' || card.phase === 'enter';
          integrate(card, target, moving ? exitOmega : restOmega, moving ? 1 : restZeta, dt);
          if (card.phase === 'exit') {
            const base = slot(0, s);
            const travelled = (card.x - base.x) * card.dir.x + (card.y - base.y) * card.dir.y;
            if (travelled >= clearance(s, card.dir)) {
              card.phase = 'rest';
              card.top = 0;
              card.hold = 0;
            }
          } else if (card.phase === 'enter') {
            const base = slot(0, s);
            if (card.y - base.y >= clearance(s, DOWN)) {
              card.phase = 'rest';
              card.under = false;
              card.hold = 0;
            }
          }
          let cardBusy = card.hold > time || card.phase !== 'rest';
          if (!cardBusy) {
            for (const axis of AXES) {
              const limit = axis === 'p' ? 0.005 : 0.08;
              if (Math.abs(target[axis] - card[axis]) > limit || Math.abs(card.v[axis]) > limit) {
                cardBusy = true;
                break;
              }
            }
          }
          if (cardBusy) {
            busy = true;
            card.settled = false;
          } else {
            Object.assign(card, target);
            card.v = { x: 0, y: 0, z: 0, r: 0, p: 0 };
            card.settled = true;
          }
          write(card, s);
        }

        if (busy) {
          state.raf = requestAnimationFrame(frame);
        } else {
          state.last = 0;
          stage.removeAttribute('data-animating');
          for (const card of deck) {
            if (card.top && card.phase === 'rest') card.top = 0;
          }
        }
      };

      const wake = () => {
        if (state.raf || !state.inView || document.visibilityState === 'hidden') return;
        stage.setAttribute('data-animating', '');
        state.raf = requestAnimationFrame(frame);
      };

      const pauseMotion = () => {
        if (state.raf) {
          cancelAnimationFrame(state.raf);
          state.raf = 0;
        }
        state.last = 0;
        stage.removeAttribute('data-animating');
        state.queue.forEach(clearTimeout);
        state.queue = [];
        if (state.introPending) return;
        const s = settingsRef.current;
        state.spread = 0;
        state.spreadV = 0;
        state.px = 0;
        state.py = 0;
        state.pvx = 0;
        state.pvy = 0;
        writeStage(s);
        for (const card of deck) {
          if (card.phase === 'drag') continue;
          card.phase = 'rest';
          card.top = 0;
          card.under = false;
          card.hold = 0;
          card.nudge = 0;
          card.v = { x: 0, y: 0, z: 0, r: 0, p: 0 };
          Object.assign(card, slot(card.pos, s));
          card.settled = true;
          write(card, s);
        }
      };

      const paused = () => {
        const s = settingsRef.current;
        return (
          !s.autoplay ||
          reduce ||
          count < 2 ||
          (s.pauseOnHover && state.overCard) ||
          state.drag ||
          !state.inView ||
          document.visibilityState === 'hidden'
        );
      };

      const schedule = () => {
        clearTimeout(state.timer);
        state.timer = 0;
        if (paused()) return;
        state.timer = window.setTimeout(
          () => {
            state.timer = 0;
            shift(1);
          },
          Math.max(400, settingsRef.current.delay)
        );
      };

      const settleOrder = (time, stagger) => {
        state.order.forEach((index, position) => {
          const card = deck[index];
          if (card.pos === position) return;
          card.from = card.pos;
          card.pos = position;
          card.hold = time + Math.max(0, position) * stagger;
          card.settled = false;
        });
      };

      const shift = (direction, options = {}) => {
        if (count < 2) return;
        const s = settingsRef.current;
        const time = performance.now();
        const stagger = 0.05 / s.speed;
        if (direction > 0) {
          const front = deck[state.order[0]];
          state.order = [...state.order.slice(1), front.index];
          settleOrder(time, stagger * 1000);
          front.phase = 'exit';
          front.dir = options.dir ?? DOWN;
          front.tilt = options.tilt ?? 0;
          front.top = ++state.layers;
          front.under = false;
          front.nudge = 0;
          front.hold = 0;
          front.settled = false;
          if (options.velocity) {
            front.v.x = options.velocity.x;
            front.v.y = options.velocity.y;
          }
        } else {
          const back = deck[state.order[count - 1]];
          state.order = [back.index, ...state.order.slice(0, count - 1)];
          settleOrder(time, stagger * 1000);
          back.phase = 'enter';
          back.top = 0;
          back.under = true;
          back.nudge = 0;
          back.hold = 0;
          back.settled = false;
        }
        deck.forEach(card => {
          if (card.phase === 'rest') {
            if (card.nudge !== 0) card.settled = false;
            card.nudge = 0;
          }
        });
        s.onChange?.(state.order[0]);
        wake();
        schedule();
      };

      const goTo = position => {
        state.queue.forEach(clearTimeout);
        state.queue = [];
        const gap = 110 / settingsRef.current.speed;
        for (let i = 0; i < position; i++) {
          state.queue.push(window.setTimeout(() => shift(1), i * gap));
        }
      };

      let cachedBox = null;
      const invalidateBox = () => {
        if (cachedBox) cachedBox = null;
      };
      const getBox = () => {
        if (!cachedBox) {
          cachedBox = root.getBoundingClientRect();
        }
        return cachedBox;
      };

      const fit = () => {
        cachedBox = null;
        const s = settingsRef.current;
        const w = root.clientWidth;
        const h = root.clientHeight;
        const scale = Math.min(1, w / s.bounds.width, h > 0 ? h / s.bounds.height : 1);
        state.scale = scale > 0 ? scale : 1;
        stage.style.transform = `translate(-50%, -50%) scale(${state.scale.toFixed(4)})`;
      };

      const local = event => {
        const box = getBox();
        return { x: event.clientX - box.left, y: event.clientY - box.top, w: box.width, h: box.height };
      };

      const onMove = event => {
        const s = settingsRef.current;
        if (event.pointerType !== 'touch' && hasHover) {
          const point = local(event);
          const nx = clamp((point.x / Math.max(1, point.w)) * 2 - 1, -1, 1);
          const ny = clamp((point.y / Math.max(1, point.h)) * 2 - 1, -1, 1);
          state.tx = nx * s.parallax * 0.35 * s.bounds.width;
          state.ty = ny * s.parallax * 0.35 * s.bounds.height;
          state.hovered = true;
          const overCard = Boolean(event.target.closest?.('[data-swap-index]'));
          if (overCard !== state.overCard) {
            state.overCard = overCard;
            schedule();
          }
          wake();
        }
        const drag = state.drag;
        if (!drag || drag.id !== event.pointerId) return;
        const dx = (event.clientX - drag.startX) / state.scale;
        const dy = (event.clientY - drag.startY) / state.scale;
        if (!drag.active) {
          const dragThreshold = event.pointerType === 'touch' ? 12 : 5;
          if (Math.hypot(dx, dy) < dragThreshold) return;
          drag.active = true;
          state.dragged = true;
          const card = deck[drag.index];
          card.phase = 'drag';
          card.v = { x: 0, y: 0, z: 0, r: 0, p: 0 };
          root.setPointerCapture?.(event.pointerId);
          root.style.cursor = 'grabbing';
        }
        const card = deck[drag.index];
        const base = slot(0, s);
        card.x = base.x + dx;
        card.y = base.y + dy;
        card.z = base.z;
        card.r = clamp(dx * 0.035, -9, 9);
        card.p = 0;
        const time = performance.now();
        drag.samples.push({ x: card.x, y: card.y, t: time });
        while (drag.samples.length > 2 && time - drag.samples[0].t > 90) drag.samples.shift();
        const progress = clamp(Math.hypot(dx, dy) / (Math.min(s.width, s.height) * 0.3), 0, 1);
        const next = deck[state.order[1]];
        if (next && next.phase === 'rest') {
          next.nudge = -0.22 * progress;
          next.settled = false;
        }
        wake();
      };

      const onLeave = event => {
        if (event.pointerType === 'touch') return;
        if (state.drag?.active) return;
        state.hovered = false;
        state.overCard = false;
        state.tx = 0;
        state.ty = 0;
        schedule();
        wake();
      };

      const onDown = event => {
        const s = settingsRef.current;
        state.dragged = false;
        if (!s.draggable || event.button > 0 || count < 2) return;
        const target = event.target.closest?.('[data-swap-index]');
        if (!target || !root.contains(target)) return;
        const index = Number(target.getAttribute('data-swap-index'));
        if (index !== state.order[0] || deck[index].phase !== 'rest') return;
        state.drag = {
          id: event.pointerId,
          index,
          startX: event.clientX,
          startY: event.clientY,
          active: false,
          samples: []
        };
        schedule();
      };

      const onUp = event => {
        const drag = state.drag;
        if (!drag || drag.id !== event.pointerId) return;
        state.drag = null;
        root.style.cursor = '';
        if (!drag.active) {
          schedule();
          return;
        }
        root.releasePointerCapture?.(event.pointerId);
        const s = settingsRef.current;
        const card = deck[drag.index];
        const base = slot(0, s);
        const first = drag.samples[0];
        const lastSample = drag.samples[drag.samples.length - 1];
        const span = first && lastSample ? Math.max(0.016, (lastSample.t - first.t) / 1000) : 1;
        const velocity =
          first && lastSample && lastSample !== first
            ? { x: (lastSample.x - first.x) / span, y: (lastSample.y - first.y) / span }
            : { x: 0, y: 0 };
        const offset = { x: card.x - base.x, y: card.y - base.y };
        const distance = Math.hypot(offset.x, offset.y);
        const fling = Math.hypot(velocity.x, velocity.y);
        const next = deck[state.order[1]];
        if (next) {
          next.nudge = 0;
          next.settled = false;
        }
        if (event.type !== 'pointercancel' && (distance > Math.min(s.width, s.height) * 0.3 || fling > 700)) {
          const aim = { x: offset.x + velocity.x * 0.12, y: offset.y + velocity.y * 0.12 };
          const length = Math.hypot(aim.x, aim.y) || 1;
          card.phase = 'rest';
          card.settled = false;
          shift(1, {
            dir: { x: aim.x / length, y: aim.y / length },
            tilt: card.r,
            velocity
          });
        } else {
          card.phase = 'rest';
          card.settled = false;
          card.v.x = velocity.x;
          card.v.y = velocity.y;
          wake();
          schedule();
        }
      };

      const onClick = event => {
        if (state.dragged) {
          state.dragged = false;
          return;
        }
        const target = event.target.closest?.('[data-swap-index]');
        if (!target || !root.contains(target)) return;
        const index = Number(target.getAttribute('data-swap-index'));
        const position = state.order.indexOf(index);
        if (position === 0) {
          settingsRef.current.onSelectActiveCard?.(index);
        } else if (position > 0) {
          goTo(position);
        }
      };

      const onVisibility = () => {
        if (document.visibilityState === 'hidden') pauseMotion();
        schedule();
      };

      const startIntro = () => {
        if (!state.introPending) return;
        state.introPending = false;
        const s = settingsRef.current;
        const t = performance.now();
        deck.forEach(card => {
          card.from = 0;
          card.hold = t + (card.pos * 70) / s.speed;
          Object.assign(card, slot(0, s));
          card.settled = false;
          write(card, s);
        });
        stage.style.opacity = '';
        stage.animate?.([{ opacity: 0 }, { opacity: 1 }], { duration: 420, easing: 'ease-out' });
        wake();
      };

      apiRef.current = {
        next: () => shift(1),
        prev: () => shift(-1),
        refresh: () => {
          const s = settingsRef.current;
          let changed = false;
          deck.forEach(card => {
            const el = slotRefs.current[card.index];
            const shade = shadeRefs.current[card.index];
            if (el === card.el && shade === card.shade) return;
            card.el = el;
            card.shade = shade;
            card.lastTransform = '';
            card.settled = false;
            write(card, s);
            changed = true;
          });
          if (s.autoplay !== state.autoplay || s.delay !== state.delay) {
            state.autoplay = s.autoplay;
            state.delay = s.delay;
            schedule();
          }
          if (changed) wake();
        }
      };

      deck.forEach(card => {
        Object.assign(card, slot(card.pos, s0));
        card.settled = true;
      });
      fit();
      writeStage(s0);
      deck.forEach(card => write(card, s0));
      if (state.introPending) {
        stage.style.opacity = '0';
      }

      const resizeObserver = new ResizeObserver(fit);
      resizeObserver.observe(root);
      let intersectionObserver = null;
      if (typeof IntersectionObserver !== 'undefined') {
        intersectionObserver = new IntersectionObserver(
          entries => {
            const inView = entries[entries.length - 1]?.isIntersecting ?? true;
            state.inView = inView;
            if (inView) {
              if (state.introPending) startIntro();
              schedule();
            } else {
              pauseMotion();
              schedule();
            }
          },
          { rootMargin: '0px' }
        );
        intersectionObserver.observe(root);
      } else {
        state.inView = true;
        if (state.introPending) startIntro();
      }
      root.addEventListener('pointerenter', invalidateBox, { passive: true });
      root.addEventListener('pointermove', onMove, { passive: true });
      root.addEventListener('pointerleave', onLeave, { passive: true });
      root.addEventListener('pointerdown', onDown, { passive: true });
      root.addEventListener('pointerup', onUp, { passive: true });
      root.addEventListener('pointercancel', onUp, { passive: true });
      root.addEventListener('click', onClick);
      window.addEventListener('scroll', invalidateBox, { passive: true });
      document.addEventListener('visibilitychange', onVisibility);
      schedule();

      return () => {
        cancelAnimationFrame(state.raf);
        clearTimeout(state.timer);
        state.queue.forEach(clearTimeout);
        resizeObserver.disconnect();
        intersectionObserver?.disconnect();
        root.removeEventListener('pointerenter', invalidateBox);
        root.removeEventListener('pointermove', onMove);
        root.removeEventListener('pointerleave', onLeave);
        root.removeEventListener('pointerdown', onDown);
        root.removeEventListener('pointerup', onUp);
        root.removeEventListener('pointercancel', onUp);
        root.removeEventListener('click', onClick);
        window.removeEventListener('scroll', invalidateBox);
        document.removeEventListener('visibilitychange', onVisibility);
        apiRef.current = null;
      };
    }, [count]);

    useIsomorphicLayoutEffect(() => {
      apiRef.current?.refresh();
    }, [cards]);

    const onKeyDown = event => {
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
        event.preventDefault();
        apiRef.current?.next();
      } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
        event.preventDefault();
        apiRef.current?.prev();
      } else if (event.key === 'Enter' || event.key === ' ') {
        const target = event.target.closest?.('[data-swap-index]');
        if (target) {
          event.preventDefault();
          target.click();
        }
      }
    };

    const rootStyle = {
      ...(THEMES[theme] ?? THEMES.dark),
      '--swap-w': `${cardWidth}px`,
      '--swap-h': `${cardHeight}px`,
      '--swap-ox': `${bounds.originX}px`,
      '--swap-oy': `${bounds.originY}px`,
      '--swap-stage-w': `${bounds.width}px`,
      '--swap-stage-h': `${bounds.height}px`,
      '--swap-ratio': `${bounds.width} / ${bounds.height}`,
      '--swap-radius': `${Math.max(0, parsedRadius)}px`
    };

    return (
      <div
        ref={rootRef}
        className={`card-swap${className ? ` ${className}` : ''}`}
        style={rootStyle}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Card stack"
        onKeyDown={onKeyDown}
      >
        <div className="card-swap-sizer" aria-hidden="true">
          <span />
        </div>
        <div ref={stageRef} className="card-swap-stage">
          {cards.map((card, index) => (
            <div
              key={index}
              ref={node => {
                slotRefs.current[index] = node;
              }}
              className="card-swap-slot"
              data-swap-index={index}
              role="button"
              tabIndex={0}
              aria-label={`Card ${index + 1} of ${cards.length}`}
            >
              {card}
              <span
                ref={node => {
                  shadeRefs.current[index] = node;
                }}
                className="card-swap-shade"
                aria-hidden="true"
              />
            </div>
          ))}
        </div>
      </div>
    );
  }
);
CardSwap.displayName = 'CardSwap';

export default memo(CardSwap);
