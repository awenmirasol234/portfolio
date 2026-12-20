import test from 'node:test';
import assert from 'node:assert/strict';
import { getProjectSlugFromPath } from '../../src/lib/projectRoute.js';

test('extracts the project slug from project paths', () => {
  assert.equal(getProjectSlugFromPath('/projects/empower/'), 'empower');
  assert.equal(getProjectSlugFromPath('/projects/empower'), 'empower');
});

test('returns null for non-project paths', () => {
  assert.equal(getProjectSlugFromPath('/'), null);
  assert.equal(getProjectSlugFromPath('/projects/'), null);
  assert.equal(getProjectSlugFromPath('/projects/empower/extra'), null);
  assert.equal(getProjectSlugFromPath(undefined), null);
});
