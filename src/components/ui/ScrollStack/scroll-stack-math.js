export function calculateStackDepths(currentScroll, points, heights, offset) {
  const depths = new Array(points.length).fill(0);
  let accumulatedDepth = 0;

  for (let index = points.length - 1; index >= 0; index -= 1) {
    if (index < points.length - 1) {
      const span = Math.max(1, (heights[index] ?? 400) - offset);
      const cover = Math.min(
        1,
        Math.max(0, (currentScroll - (points[index + 1] - span)) / span)
      );
      accumulatedDepth += cover;
    }

    depths[index] = accumulatedDepth;
  }

  return depths;
}

export function resolveOffset(value, size) {
  if (typeof value === 'number') return value;
  const text = String(value).trim();
  if (text.endsWith('%')) return (parseFloat(text) / 100) * size;
  if (text.endsWith('vh') || text.endsWith('dvh') || text.endsWith('svh')) {
    let viewportHeight = size;
    if (typeof window !== 'undefined') {
      viewportHeight = window.innerHeight;
    }
    return (parseFloat(text) / 100) * viewportHeight;
  }
  return parseFloat(text) || 0;
}

export function toLength(value) {
  if (typeof value === 'number') {
    return `${value}px`;
  }
  return value;
}

export function buildCardTransform({ depth, scale, tilt, turn, hasTilt, reduceMotion }) {
  if (reduceMotion) return '';
  if (depth < 0.0005) return '';
  if (hasTilt) {
    return `perspective(1200px) rotateX(${tilt.toFixed(2)}deg) rotate(${turn.toFixed(2)}deg) scale3d(${scale.toFixed(4)}, ${scale.toFixed(4)}, 1)`;
  }
  return `scale3d(${scale.toFixed(4)}, ${scale.toFixed(4)}, 1)`;
}
