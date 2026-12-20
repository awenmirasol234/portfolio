import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { previewFileName, needsPreview, removeOrphanPreviews } from '../../scripts/certificates/cert-preview-policy.js';

test('preview keeps webp names and converts other extensions', () => {
  assert.equal(previewFileName('cert.webp'), 'cert.webp');
  assert.equal(previewFileName('cert.png'), 'cert.webp');
  assert.equal(previewFileName('cert.final.jpg'), 'cert.final.webp');
  assert.equal(previewFileName('cert.WEBP'), 'cert.WEBP');
});

test('preview is regenerated only when older than its source', () => {
  assert.equal(needsPreview(2000, 1000), true);
  assert.equal(needsPreview(1000, 2000), false);
  assert.equal(needsPreview(1000, 1000), false);
});

test('orphan previews for removed certificates are deleted', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cert-previews-'));
  fs.writeFileSync(path.join(dir, 'kept.webp'), 'x');
  fs.writeFileSync(path.join(dir, 'removed.webp'), 'x');

  const removed = removeOrphanPreviews(dir, ['kept.png']);

  assert.deepEqual(removed, ['removed.webp']);
  assert.equal(fs.existsSync(path.join(dir, 'kept.webp')), true);
  assert.equal(fs.existsSync(path.join(dir, 'removed.webp')), false);
  fs.rmSync(dir, { recursive: true, force: true });
});
