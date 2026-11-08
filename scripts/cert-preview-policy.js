import fs from 'fs';
import path from 'path';

export const SUPPORTED_EXTS = ['.webp', '.png', '.jpg', '.jpeg'];

export function previewFileName(fileName) {
  if (path.extname(fileName).toLowerCase() === '.webp') return fileName;
  return `${path.parse(fileName).name}.webp`;
}

export function needsPreview(sourceMtimeMs, previewMtimeMs) {
  return previewMtimeMs < sourceMtimeMs;
}

/**
 * Deletes previews whose source certificate no longer exists.
 * Without this, renamed or removed certificates keep shipping stale thumbnails.
 */
export function removeOrphanPreviews(previewsDir, certFileNames) {
  const removed = [];
  if (!fs.existsSync(previewsDir)) return removed;

  const expected = new Set(certFileNames.map(previewFileName));
  for (const entry of fs.readdirSync(previewsDir, { withFileTypes: true })) {
    if (!entry.isFile() || expected.has(entry.name)) continue;
    fs.rmSync(path.join(previewsDir, entry.name));
    removed.push(entry.name);
  }
  return removed;
}
