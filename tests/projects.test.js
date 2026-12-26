import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getProjectPagePath,
  getRelatedProjects,
  getProjectSlugFromPath,
} from '../src/lib/projects.js';

test('builds project page paths', () => {
  assert.equal(getProjectPagePath('empower'), '/projects/empower/');
});

test('excludes the current project from related projects', () => {
  const projects = [{ slug: 'alpha' }, { slug: 'beta' }];
  assert.deepEqual(getRelatedProjects(projects[0], projects), [{ slug: 'beta' }]);
});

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
