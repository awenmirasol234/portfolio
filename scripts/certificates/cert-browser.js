import fs from 'fs';
import os from 'os';
import path from 'path';

const MIME_TYPES = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
};

export function mimeTypeFor(extension) {
  if (MIME_TYPES[extension]) {
    return MIME_TYPES[extension];
  }
  return 'image/webp';
}

export function buildBrowserCandidates(homeDir) {
  return [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    path.join(homeDir, 'AppData\\Local\\Google\\Chrome\\Application\\chrome.exe'),
    '/usr/bin/google-chrome',
    '/usr/bin/chromium-browser',
    '/usr/bin/chromium',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  ];
}

export function selectBrowserPath(envPath, candidates, exists) {
  if (envPath && exists(envPath)) {
    return envPath;
  }
  for (const candidate of candidates) {
    if (exists(candidate)) {
      return candidate;
    }
  }
  return null;
}

export function findBrowser() {
  const candidates = buildBrowserCandidates(os.homedir());
  return selectBrowserPath(process.env.CHROME_BIN, candidates, (candidate) => fs.existsSync(candidate));
}
