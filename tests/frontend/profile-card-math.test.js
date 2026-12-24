import test from 'node:test';
import assert from 'node:assert/strict';
import { clamp } from '../../src/lib/clamp.js';
import {
  getTiltAngle,
  getParallaxShift,
  resolvePalette,
  stepAxis,
  isStillMoving,
} from '../../src/components/ui/ProfileCard/profile-card-math.js';

test('clamp bounds values', () => {
  assert.equal(clamp(5, 0, 10), 5);
  assert.equal(clamp(-1, 0, 10), 0);
  assert.equal(clamp(11, 0, 10), 10);
});

test('tilt angle honors enable flag reduced motion', () => {
  assert.equal(getTiltAngle(true, false, 12), 12);
  assert.equal(getTiltAngle(false, false, 12), 0);
  assert.equal(getTiltAngle(true, true, 12), 0);
});

test('parallax shift zero under reduced motion', () => {
  assert.equal(getParallaxShift(0.5, false, 8), 4);
  assert.equal(getParallaxShift(0.5, true, 8), 0);
});

test('palette resolution falls back to dark', () => {
  assert.equal(resolvePalette('light'), 'light');
  assert.equal(resolvePalette('dark'), 'dark');
  assert.equal(resolvePalette(undefined), 'dark');
});

test('stepAxis moves position toward target', () => {
  const axis = { p: 0, v: 0, target: 1 };
  stepAxis(axis, 1 / 60);
  assert.ok(axis.p > 0);
  assert.ok(axis.p < 1);
});

test('isStillMoving reports motion above thresholds', () => {
  const still = { p: 0, v: 0, target: 0 };
  const light = { p: 0, target: 0 };
  assert.equal(isStillMoving(still, still, light), false);
  assert.equal(isStillMoving({ p: 0, v: 0, target: 0.01 }, still, light), true);
});
