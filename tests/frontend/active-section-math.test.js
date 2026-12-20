import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateReadingOffset,
  pickActiveSection,
} from '../../src/hooks/active-section-math.js';

test('reading offset uses the larger of top offset and 20% viewport, capped at 160', () => {
  assert.equal(calculateReadingOffset(16, 1000), 160);
  assert.equal(calculateReadingOffset(16, 400), 80);
  assert.equal(calculateReadingOffset(200, 400), 216);
});

test('picks the last section whose heading passed the activation line', () => {
  const ids = ['projects', 'about', 'skills'];
  const tops = [100, 900, 1800];
  assert.equal(pickActiveSection(ids, tops, 0, 200), 'projects');
  assert.equal(pickActiveSection(ids, tops, 800, 200), 'about');
  assert.equal(pickActiveSection(ids, tops, 5000, 200), 'skills');
  assert.equal(pickActiveSection(ids, tops, 0, 50), '');
});

test('skips missing headings and stops at the first unreached section', () => {
  const ids = ['projects', 'about', 'skills'];
  assert.equal(pickActiveSection(ids, [Infinity, 100, 200], 0, 500), 'skills');
  assert.equal(pickActiveSection(ids, [100, 900, 200], 0, 500), 'projects');
});
