import test from 'node:test';
import assert from 'node:assert/strict';
import {
  mimeTypeFor,
  buildBrowserCandidates,
  selectBrowserPath,
} from '../../scripts/certificates/cert-browser.js';

test('mimeTypeFor maps known extensions and defaults to webp', () => {
  assert.equal(mimeTypeFor('.png'), 'image/png');
  assert.equal(mimeTypeFor('.jpg'), 'image/jpeg');
  assert.equal(mimeTypeFor('.jpeg'), 'image/jpeg');
  assert.equal(mimeTypeFor('.webp'), 'image/webp');
  assert.equal(mimeTypeFor('.gif'), 'image/webp');
});

test('browser candidates include the per-user Chrome path', () => {
  const candidates = buildBrowserCandidates('/home/tester');
  assert.ok(candidates.some((candidate) => candidate.includes('tester')));
  assert.ok(candidates.length >= 9);
});

test('selectBrowserPath prefers env override, then first existing candidate', () => {
  const candidates = ['/a/chrome', '/b/chrome'];
  assert.equal(selectBrowserPath('/env/chrome', candidates, () => true), '/env/chrome');
  assert.equal(
    selectBrowserPath('/missing', candidates, (candidate) => candidate === '/b/chrome'),
    '/b/chrome'
  );
  assert.equal(selectBrowserPath(null, candidates, () => false), null);
});
