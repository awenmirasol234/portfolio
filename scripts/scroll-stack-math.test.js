import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateStackDepths,
  resolveOffset,
  toLength,
  buildCardTransform,
} from '../src/components/ui/ScrollStack/scroll-stack-math.js';

test('calculates cumulative card depth for a stack of ten items', () => {
  const points = Array.from({ length: 10 }, (_, index) => index * 100);
  const heights = new Array(10).fill(100);

  assert.deepEqual(
    calculateStackDepths(900, points, heights, 24),
    [9, 8, 7, 6, 5, 4, 3, 2, 1, 0]
  );
});

test('resolves numeric, percent, viewport, and pixel offsets', () => {
  assert.equal(resolveOffset(42, 800), 42);
  assert.equal(resolveOffset('15%', 800), 120);
  assert.equal(resolveOffset('50vh', 800), 400);
  assert.equal(resolveOffset('24px', 800), 24);
  assert.equal(resolveOffset('bogus', 800), 0);
});

test('formats numeric lengths with px and passes strings through', () => {
  assert.equal(toLength(12), '12px');
  assert.equal(toLength('17%'), '17%');
});

test('builds card transforms for scale, tilt, and reduced motion', () => {
  assert.equal(
    buildCardTransform({ depth: 1, scale: 0.9, tilt: 0, turn: 0, hasTilt: false, reduceMotion: false }),
    'scale3d(0.9000, 0.9000, 1)'
  );
  assert.equal(
    buildCardTransform({ depth: 1, scale: 0.9, tilt: -2, turn: 3, hasTilt: true, reduceMotion: false }),
    'perspective(1200px) rotateX(-2.00deg) rotate(3.00deg) scale3d(0.9000, 0.9000, 1)'
  );
  assert.equal(
    buildCardTransform({ depth: 0, scale: 0.9, tilt: 0, turn: 0, hasTilt: false, reduceMotion: false }),
    ''
  );
  assert.equal(
    buildCardTransform({ depth: 1, scale: 0.9, tilt: 0, turn: 0, hasTilt: false, reduceMotion: true }),
    ''
  );
});

test('clamps each card cover between zero and one', () => {
  assert.deepEqual(
    calculateStackDepths(1000, [0, 100, 200], [100, 100, 100], 24),
    [2, 1, 0]
  );
  assert.deepEqual(
    calculateStackDepths(-100, [0, 100, 200], [100, 100, 100], 24),
    [0, 0, 0]
  );
});
