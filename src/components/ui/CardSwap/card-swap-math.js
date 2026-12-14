const PERSPECTIVE = 900;
const STEP = 1 / 240;
const AXES = ['x', 'y', 'z', 'r', 'p'];

export const DOWN = { x: 0, y: 1 };

export function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

export function toNumeric(value, fallback = 0) {
  if (typeof value === 'number') {
    if (isNaN(value)) {
      return fallback;
    }
    return value;
  }
  if (typeof value === 'string') {
    const parsed = parseFloat(value);
    if (isNaN(parsed)) {
      return fallback;
    }
    return parsed;
  }
  return fallback;
}

/**
 * Calculates 3D bounding box accounting for perspective projection,
 * card elevation offsets, skew angle, and hover spread padding.
 */
export function stackBounds({ width, height, cardDistance, verticalDistance, depth, skewAmount, visible, hoverSpread, pad }) {
  const slope = Math.tan((skewAmount * Math.PI) / 180);
  const spread = 1 + Math.max(0, hoverSpread);

  let padding = 32;
  if (width <= 400) {
    padding = 12;
  }
  if (pad !== undefined && pad !== null) {
    padding = pad;
  }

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
}

export function slotOf(position, settings, spread) {
  const q = Math.min(position, settings.visible);
  return { x: q * settings.dx * spread, y: -q * settings.dy * spread, z: -q * settings.dz, r: 0, p: q };
}

export function clearanceOf(settings, dir) {
  return Math.abs(dir.x) * settings.width + Math.abs(dir.y) * settings.height + 12;
}

export function layerOfCard(card, count) {
  if (card.top) return 1000 + card.top;
  if (card.under) return 1;
  return 10 + (count - card.pos) * 2;
}

export function buildCardTransform(card, settings) {
  let skewSuffix = '';
  if (settings.skew !== 0) {
    skewSuffix = ` skewY(${settings.skew}deg)`;
  }
  return `translate3d(${card.x.toFixed(2)}px, ${card.y.toFixed(2)}px, ${card.z.toFixed(2)}px) rotate(${card.r.toFixed(3)}deg)${skewSuffix}`;
}

export function resolveCursor(card, settings) {
  if (card.phase === 'drag') {
    return 'grabbing';
  }
  if (card.pos > 0) {
    return 'pointer';
  }
  if (settings.draggable) {
    return 'grab';
  }
  return '';
}

export function integrateCard(card, target, omega, zeta, dt) {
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
}

export function scalarStep(value, velocity, target, omega, zeta, dt) {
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
}

export function calculateFitScale(containerWidth, containerHeight, bounds) {
  let heightScale = 1;
  if (containerHeight > 0) {
    heightScale = containerHeight / bounds.height;
  }

  const scale = Math.min(1, containerWidth / bounds.width, heightScale);
  if (scale > 0) {
    return scale;
  }
  return 1;
}

export function getDragThreshold(pointerType) {
  if (pointerType === 'touch') {
    return 12;
  }
  return 5;
}

export function calculateDragVelocity(samples) {
  const first = samples[0];
  const lastSample = samples[samples.length - 1];

  if (!first || !lastSample || lastSample === first) {
    return { x: 0, y: 0 };
  }

  const span = Math.max(0.016, (lastSample.t - first.t) / 1000);
  return {
    x: (lastSample.x - first.x) / span,
    y: (lastSample.y - first.y) / span,
  };
}
