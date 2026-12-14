export function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

export function isDarkColor(color) {
  const match = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(color).trim());
  if (!match) return null;

  const hexPart = match[1];
  let hex = hexPart;
  if (hexPart.length === 3) {
    hex = hexPart.replace(/./g, (digit) => digit + digit);
  }

  const channels = [0, 2, 4].map((index) => parseInt(hex.slice(index, index + 2), 16) / 255);
  const luminance = 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
  return luminance < 0.5;
}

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

export function resolveFoil(backdropColor, palette) {
  if (!backdropColor) {
    return palette;
  }

  let dark = isDarkColor(backdropColor);
  if (dark === null) {
    dark = palette === 'dark';
  }

  if (dark) {
    return 'dark';
  }
  return 'light';
}

export function buildBackdrop(backdropColor) {
  if (backdropColor) {
    return `linear-gradient(180deg, color-mix(in srgb, ${backdropColor}, #ffffff 12%) 0%, color-mix(in srgb, ${backdropColor}, #000000 18%) 100%)`;
  }
  return 'var(--pc-tile)';
}

export function resolvePatternSource(iconUrl, iconPattern, defaultPattern) {
  if (iconUrl) {
    return iconUrl;
  }
  if (!iconPattern) {
    return null;
  }
  if (typeof iconPattern === 'string') {
    return iconPattern;
  }
  return defaultPattern;
}

export function stepAxis(axis, dt, slow) {
  let stiffness = 120;
  let damping = 16;
  if (slow) {
    stiffness = 24;
    damping = 9;
  }

  const steps = Math.max(1, Math.ceil(dt / (1 / 120)));
  const h = dt / steps;
  axis.v += (stiffness * (axis.target - axis.p) - damping * axis.v) * h;
  axis.p += axis.v * h;
}

export function isStillMoving(x, y, light) {
  if (Math.abs(x.target - x.p) > 0.0005) return true;
  if (Math.abs(y.target - y.p) > 0.0005) return true;
  if (Math.abs(x.v) > 0.0005) return true;
  if (Math.abs(y.v) > 0.0005) return true;
  return Math.abs(light.target - light.p) > 0.002;
}
