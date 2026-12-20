import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clamp,
  toNumeric,
  stackBounds,
  slotOf,
  clearanceOf,
  layerOfCard,
  buildCardTransform,
  resolveCursor,
  integrateCard,
  scalarStep,
  calculateFitScale,
  getDragThreshold,
  calculateDragVelocity,
} from '../../src/components/ui/CardSwap/card-swap-math.js';

test('clamp and toNumeric normalize inputs', () => {
  assert.equal(clamp(15, 0, 10), 10);
  assert.equal(toNumeric('42', 1), 42);
  assert.equal(toNumeric('nope', 7), 7);
  assert.equal(toNumeric(Number.NaN, 3), 3);
  assert.equal(toNumeric(undefined, 9), 9);
});

test('stackBounds grow with visible cards', () => {
  const base = {
    width: 400, height: 300, cardDistance: 60, verticalDistance: 70,
    depth: 90, skewAmount: 0, hoverSpread: 0, pad: 10,
  };
  const one = stackBounds({ ...base, visible: 1 });
  const three = stackBounds({ ...base, visible: 3 });
  assert.equal(one.width, 420);
  assert.ok(three.width > one.width);
  assert.ok(three.height > one.height);
});

test('slotOf clamps position to visible count and applies spread', () => {
  const settings = { visible: 2, dx: 60, dy: 70, dz: 90 };
  assert.deepEqual(slotOf(10, settings, 1), { x: 120, y: -140, z: -180, r: 0, p: 2 });
  assert.deepEqual(slotOf(1, settings, 1.5), { x: 90, y: -105, z: -90, r: 0, p: 1 });
});

test('clearance and layers follow deck rules', () => {
  const settings = { width: 400, height: 300 };
  assert.equal(clearanceOf(settings, { x: 1, y: 0 }), 412);
  assert.equal(clearanceOf(settings, { x: 0, y: 1 }), 312);
  assert.equal(layerOfCard({ top: 2, under: false, pos: 0 }, 5), 1002);
  assert.equal(layerOfCard({ top: 0, under: true, pos: 0 }, 5), 1);
  assert.equal(layerOfCard({ top: 0, under: false, pos: 2 }, 5), 16);
});

test('buildCardTransform formats position, rotation, and skew', () => {
  const card = { x: 1, y: 2, z: 3, r: 4 };
  assert.equal(
    buildCardTransform(card, { skew: 0 }),
    'translate3d(1.00px, 2.00px, 3.00px) rotate(4.000deg)'
  );
  assert.match(buildCardTransform(card, { skew: 6 }), / skewY\(6deg\)$/);
});

test('resolveCursor reflects drag, position, and draggable setting', () => {
  assert.equal(resolveCursor({ phase: 'drag', pos: 0 }, { draggable: true }), 'grabbing');
  assert.equal(resolveCursor({ phase: 'rest', pos: 1 }, { draggable: true }), 'pointer');
  assert.equal(resolveCursor({ phase: 'rest', pos: 0 }, { draggable: true }), 'grab');
  assert.equal(resolveCursor({ phase: 'rest', pos: 0 }, { draggable: false }), '');
});

test('spring integration moves cards and scalars toward targets', () => {
  const card = { x: 0, y: 0, z: 0, r: 0, p: 0, v: { x: 0, y: 0, z: 0, r: 0, p: 0 } };
  integrateCard(card, { x: 100, y: 0, z: 0, r: 0, p: 0 }, 10, 1, 1 / 60);
  assert.ok(card.x > 0);

  const [nextX, nextV] = scalarStep(0, 0, 10, 8, 1, 1 / 60);
  assert.ok(nextX > 0);
  assert.ok(nextV > 0);
});

test('fit scale never exceeds 1 and falls back to 1 when degenerate', () => {
  assert.equal(calculateFitScale(1000, 1000, { width: 500, height: 500 }), 1);
  assert.equal(calculateFitScale(250, 1000, { width: 500, height: 500 }), 0.5);
  assert.equal(calculateFitScale(0, 0, { width: 500, height: 500 }), 1);
});

test('drag threshold differs for touch and velocity needs two distinct samples', () => {
  assert.equal(getDragThreshold('touch'), 12);
  assert.equal(getDragThreshold('mouse'), 5);
  assert.deepEqual(calculateDragVelocity([{ x: 0, y: 0, t: 0 }]), { x: 0, y: 0 });
  const velocity = calculateDragVelocity([
    { x: 0, y: 0, t: 0 },
    { x: 100, y: 50, t: 1000 },
  ]);
  assert.equal(velocity.x, 100);
  assert.equal(velocity.y, 50);
});
