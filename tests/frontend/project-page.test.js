import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getProjectImageUrls,
  getProjectMetaDescription,
  getProjectPagePath,
  getRelatedProjects,
  truncateDescription,
} from '../../src/lib/projectPage.js';

test('builds project page paths', () => {
  assert.equal(getProjectPagePath('empower'), '/projects/empower/');
});

test('excludes the current project from related projects', () => {
  const projects = [{ slug: 'alpha' }, { slug: 'beta' }];
  assert.deepEqual(getRelatedProjects(projects[0], projects), [{ slug: 'beta' }]);
});

test('builds relative and absolute project image URLs', () => {
  const project = { images: ['/images/a.webp', '/images/b.webp'] };
  assert.deepEqual(getProjectImageUrls(project), ['/images/a.webp', '/images/b.webp']);
  assert.deepEqual(getProjectImageUrls(project, 'https://example.com'), [
    'https://example.com/images/a.webp',
    'https://example.com/images/b.webp',
  ]);
});

test('truncates descriptions at a word boundary', () => {
  assert.equal(truncateDescription('short text', 160), 'short text');
  assert.equal(truncateDescription('one two three four', 14), 'one two...');
  assert.equal(getProjectMetaDescription({ description: 'one two three four' }, 14), 'one two...');
  assert.equal(getProjectMetaDescription(null), '');
});
