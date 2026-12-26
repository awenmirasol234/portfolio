import test from 'node:test';
import assert from 'node:assert/strict';
import { projects } from '../src/data/projects.js';
import {
  findProjectBySlug,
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

test('finds a project by slug or returns null', () => {
  const list = [{ slug: 'alpha' }, { slug: 'beta' }];
  assert.deepEqual(findProjectBySlug(list, 'beta'), { slug: 'beta' });
  assert.equal(findProjectBySlug(list, 'missing'), null);
  assert.equal(findProjectBySlug(list, null), null);
});

test('all portfolio projects have unique non-empty slugs', () => {
  const seen = new Set();
  for (let i = 0; i < projects.length; i += 1) {
    const slug = projects[i].slug;
    assert.equal(typeof slug, 'string');
    assert.ok(slug.length > 0);
    assert.equal(seen.has(slug), false);
    seen.add(slug);
  }
});
