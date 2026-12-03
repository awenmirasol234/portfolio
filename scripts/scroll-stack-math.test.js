import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateStackDepths } from '../src/components/ui/ScrollStack/scroll-stack-math.js';

test('calculates cumulative card depth for a stack of ten items', () => {
  const points = Array.from({ length: 10 }, (_, index) => index * 100);
  const heights = new Array(10).fill(100);

  assert.deepEqual(
    calculateStackDepths(900, points, heights, 24),
    [9, 8, 7, 6, 5, 4, 3, 2, 1, 0]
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
