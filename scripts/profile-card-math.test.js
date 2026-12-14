import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clamp,
  isDarkColor,
  getTiltAngle,
  getParallaxShift,
  resolvePalette,
  resolveFoil,
  buildBackdrop,
  resolvePatternSource,
  stepAxis,
  isStillMoving,
} from '../src/components/ui/ProfileCard/profile-card-math.js';

test('clamp bounds values', () => {
  assert.equal(clamp(5, 0, 10), 5);
  assert.equal(clamp(-1, 0, 10), 0);
  assert.equal(clamp(11, 0, 10), 10);
});

test('isDarkColor reads hex luminance and rejects invalid input', () => {
  assert.equal(isDarkColor('#000000'), true);
  assert.equal(isDarkColor('#ffffff'), false);
  assert.equal(isDarkColor('#fff'), false);
  assert.equal(isDarkColor('#000'), true);
  assert.equal(isDarkColor('blue-ish'), null);
});

test('tilt angle honors enable flag and reduced motion', () => {
  assert.equal(getTiltAngle(true, false, 12), 12);
  assert.equal(getTiltAngle(false, false, 12), 0);
  assert.equal(getTiltAngle(true, true, 12), 0);
});

test('parallax shift is zero under reduced motion', () => {
  assert.equal(getParallaxShift(0.5, false, 8), 4);
  assert.equal(getParallaxShift(0.5, true, 8), 0);
});

test('palette and foil resolution fall back to palette for unknown colors', () => {
  assert.equal(resolvePalette('light'), 'light');
  assert.equal(resolvePalette('dark'), 'dark');
  assert.equal(resolvePalette(undefined), 'dark');
  assert.equal(resolveFoil(null, 'light'), 'light');
  assert.equal(resolveFoil('#000000', 'light'), 'dark');
  assert.equal(resolveFoil('#ffffff', 'dark'), 'light');
  assert.equal(resolveFoil('bogus', 'dark'), 'dark');
  assert.equal(resolveFoil('bogus', 'light'), 'light');
});

test('backdrop builds gradient only when a color is given', () => {
  assert.equal(buildBackdrop(null), 'var(--pc-tile)');
  assert.match(buildBackdrop('#123456'), /color-mix\(in srgb, #123456/);
});

test('pattern source prefers iconUrl, then string pattern, then default', () => {
  assert.equal(resolvePatternSource('a.svg', true, 'def'), 'a.svg');
  assert.equal(resolvePatternSource(null, 'custom.svg', 'def'), 'custom.svg');
  assert.equal(resolvePatternSource(null, true, 'def'), 'def');
  assert.equal(resolvePatternSource(null, false, 'def'), null);
});

test('stepAxis moves position toward target', () => {
  const axis = { p: 0, v: 0, target: 1 };
  stepAxis(axis, 1 / 60, false);
  assert.ok(axis.p > 0);
  assert.ok(axis.p < 1);
});

test('isStillMoving reports motion above thresholds', () => {
  const still = { p: 0, v: 0, target: 0 };
  const light = { p: 0, target: 0 };
  assert.equal(isStillMoving(still, still, light), false);
  assert.equal(isStillMoving({ p: 0, v: 0, target: 0.01 }, still, light), true);
});
