export function getTiltAngle(enableTilt, reduced, strength) {
  if (enableTilt && !reduced) {
    return strength;
  }
  return 0;
}

export function getParallaxShift(position, reduced, depth) {
  if (reduced) {
    return 0;
  }
  return position * depth;
}

export function resolvePalette(theme) {
  if (theme === 'light') {
    return 'light';
  }
  return 'dark';
}

export function stepAxis(axis, dt) {
  const stiffness = 120;
  const damping = 16;
  const steps = Math.max(1, Math.ceil(dt / (1 / 120)));
  const h = dt / steps;
  for (let i = 0; i < steps; i++) {
    axis.v += (stiffness * (axis.target - axis.p) - damping * axis.v) * h;
    axis.p += axis.v * h;
  }
}

export function isStillMoving(x, y, light) {
  if (Math.abs(x.target - x.p) > 0.0005) return true;
  if (Math.abs(y.target - y.p) > 0.0005) return true;
  if (Math.abs(x.v) > 0.0005) return true;
  if (Math.abs(y.v) > 0.0005) return true;
  return Math.abs(light.target - light.p) > 0.002;
}
