import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getProjectPagePath,
  getRelatedProjects,
} from '../../src/lib/projectPage.js';

test('builds project page paths', () => {
  assert.equal(getProjectPagePath('empower'), '/projects/empower/');
});

test('excludes the current project from related projects', () => {
  const projects = [{ slug: 'alpha' }, { slug: 'beta' }];
  assert.deepEqual(getRelatedProjects(projects[0], projects), [{ slug: 'beta' }]);
});
