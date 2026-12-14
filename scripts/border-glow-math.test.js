import test from 'node:test';
import assert from 'node:assert/strict';
import {
  parseHSL,
  buildGlowVars,
  buildGradientVars,
  isLightColor,
  getEdgeProximity,
  getCursorAngle,
  easeOutCubic,
  easeInCubic,
} from '../src/components/ui/BorderGlow/border-glow-math.js';

test('parses HSL strings and falls back for invalid input', () => {
  assert.deepEqual(parseHSL('240 5% 40%'), { h: 240, s: 5, l: 40 });
  assert.deepEqual(parseHSL('nope'), { h: 40, s: 80, l: 80 });
});

test('builds glow vars scaled by intensity', () => {
  const vars = buildGlowVars('40 80 80', 0.5);
  assert.equal(vars['--glow-color'], 'hsl(40deg 80% 80% / 50%)');
  assert.equal(vars['--glow-color-50'], 'hsl(40deg 80% 80% / 25%)');
  assert.equal(vars['--glow-color-30'], 'hsl(40deg 80% 80% / 15%)');
});

test('builds gradient vars from the color list', () => {
  const vars = buildGradientVars(['#aaa', '#bbb', '#ccc']);
  assert.equal(vars['--gradient-base'], 'linear-gradient(#aaa 0 100%)');
  assert.match(vars['--gradient-one'], /radial-gradient\(at 80% 55%, #aaa 0px, transparent 50%\)/);
  assert.match(vars['--gradient-three'], /#ccc/);
});

test('detects light colors by luminance', () => {
  assert.equal(isLightColor('#ffffff'), true);
  assert.equal(isLightColor('#fff'), true);
  assert.equal(isLightColor('#141416'), false);
  assert.equal(isLightColor('not-a-color'), false);
});

test('edge proximity is 0 at center and 1 at edge', () => {
  assert.equal(getEdgeProximity(100, 100, 50, 50), 0);
  assert.equal(getEdgeProximity(100, 100, 100, 50), 1);
  assert.equal(getEdgeProximity(100, 100, 75, 50), 0.5);
});

test('cursor angle points up at top, right at right, and 0 at center', () => {
  assert.equal(getCursorAngle(100, 100, 50, 50), 0);
  assert.equal(getCursorAngle(100, 100, 50, 0), 0);
  assert.equal(getCursorAngle(100, 100, 100, 50), 90);
  assert.equal(getCursorAngle(100, 100, 50, 100), 180);
});

test('easing curves hit their endpoints', () => {
  assert.equal(easeOutCubic(0), 0);
  assert.equal(easeOutCubic(1), 1);
  assert.equal(easeInCubic(0), 0);
  assert.equal(easeInCubic(1), 1);
  assert.equal(easeInCubic(0.5), 0.125);
});
