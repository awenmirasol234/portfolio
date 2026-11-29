/**
 * Automatically syncs 0.5x WebP thumbnail previews for certificates.
 * Uses headless Chrome/Edge via Chrome DevTools Protocol (CDP) and HTML5 Canvas
 * to perform high-quality image downscaling without external native dependencies.
 */

import { spawn } from 'child_process';
import fs from 'fs';
import path from 'path';
import os from 'os';
import { SUPPORTED_EXTS, previewFileName, needsPreview, removeOrphanPreviews } from './cert-preview-policy.js';

const CERT_DIR = path.resolve('public/images/certificates');
const PREVIEWS_DIR = path.resolve('public/images/certificates/previews');
const MIME_TYPES = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
};

function findBrowser() {
  if (process.env.CHROME_BIN && fs.existsSync(process.env.CHROME_BIN)) {
    return process.env.CHROME_BIN;
  }

  const candidates = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    path.join(os.homedir(), 'AppData\\Local\\Google\\Chrome\\Application\\chrome.exe'),
    '/usr/bin/google-chrome',
    '/usr/bin/chromium-browser',
    '/usr/bin/chromium',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  ];

  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) return candidate;
  }
  return null;
}

function wait(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

async function getJson(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(1000) });
  if (!res.ok) {
    throw new Error(`Browser debugging endpoint returned HTTP ${res.status}`);
  }
  return res.json();
}

async function getPageTarget(port) {
  let lastError = null;

  for (let attempt = 0; attempt < 20; attempt += 1) {
    try {
      const targets = await getJson(`http://127.0.0.1:${port}/json/list`);
      const pageTarget = targets.find((target) => target.type === 'page');
      if (pageTarget) return pageTarget;
    } catch (error) {
      lastError = error;
    }

    await wait(250);
  }

  if (lastError) throw lastError;
  throw new Error('Could not find active browser page');
}

async function main() {
  if (!fs.existsSync(CERT_DIR)) {
    console.error(`Error: Certificates directory not found: ${CERT_DIR}`);
    process.exit(1);
  }

  if (!fs.existsSync(PREVIEWS_DIR)) {
    fs.mkdirSync(PREVIEWS_DIR, { recursive: true });
  }

  const allEntries = fs.readdirSync(CERT_DIR, { withFileTypes: true });
  const certFiles = allEntries
    .filter((entry) => entry.isFile() && SUPPORTED_EXTS.includes(path.extname(entry.name).toLowerCase()))
    .map((entry) => entry.name);

  const removedPreviews = removeOrphanPreviews(PREVIEWS_DIR, certFiles);
  if (removedPreviews.length > 0) {
    console.log(`Removed ${removedPreviews.length} orphan preview(s): ${removedPreviews.join(', ')}`);
  }

  if (certFiles.length === 0) {
    console.log('No certificate images found in public/images/certificates/');
    return;
  }

  const toProcess = [];

  for (const file of certFiles) {
    const srcPath = path.join(CERT_DIR, file);
    const outFileName = previewFileName(file);
    const destPath = path.join(PREVIEWS_DIR, outFileName);

    if (fs.existsSync(destPath)) {
      const srcStat = fs.statSync(srcPath);
      const destStat = fs.statSync(destPath);
      if (!needsPreview(srcStat.mtimeMs, destStat.mtimeMs)) {
        continue;
      }
    }
    toProcess.push({ file, srcPath, destPath, outFileName });
  }

  if (toProcess.length === 0) {
    console.log(`\x1b[32m✓ All ${certFiles.length} certificate preview(s) are up to date in public/images/certificates/previews/\x1b[0m`);
    return;
  }

  console.log(`Found ${toProcess.length} certificate(s) needing 0.5x preview generation...`);

  const browserPath = findBrowser();
  if (!browserPath) {
    console.error('Error: Could not locate Chrome or Edge executable on this system.');
    process.exit(1);
  }

  const port = 9240 + Math.floor(Math.random() * 50);
  const tempProfile = path.join(os.tmpdir(), `cert-sync-profile-${Date.now()}`);

  const browserProcess = spawn(browserPath, [
    '--headless=new',
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${tempProfile}`,
    'about:blank',
  ]);

  try {
    const pageTarget = await getPageTarget(port);

    const ws = new WebSocket(pageTarget.webSocketDebuggerUrl);
    await new Promise((resolve, reject) => {
      ws.onopen = resolve;
      ws.onerror = reject;
    });

    let nextCdpId = 1;
    const sendCDP = (method, params = {}) =>
      new Promise((resolve, reject) => {
        const id = nextCdpId++;
        const onMsg = (event) => {
          const data = JSON.parse(event.data);
          if (data.id === id) {
            ws.removeEventListener('message', onMsg);
            if (data.error) {
              reject(new Error(data.error.message));
            } else {
              resolve(data.result);
            }
          }
        };
        ws.addEventListener('message', onMsg);
        ws.send(JSON.stringify({ id, method, params }));
      });

    const results = [];

    for (const item of toProcess) {
      const b64 = fs.readFileSync(item.srcPath).toString('base64');
      const ext = path.extname(item.file).toLowerCase();
      const mime = MIME_TYPES[ext] || 'image/webp';

      const evalRes = await sendCDP('Runtime.evaluate', {
        expression: `
          (async () => {
            const img = new Image();
            img.src = 'data:${mime};base64,${b64}';
            await new Promise((resolve, reject) => {
              img.onload = resolve;
              img.onerror = reject;
            });

            const canvas = document.createElement('canvas');
            canvas.width = Math.round(img.naturalWidth * 0.5);
            canvas.height = Math.round(img.naturalHeight * 0.5);
            const ctx = canvas.getContext('2d');
            ctx.imageSmoothingEnabled = true;
            ctx.imageSmoothingQuality = 'high';
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

            const dataUrl = canvas.toDataURL('image/webp', 0.80);
            return {
              origW: img.naturalWidth,
              origH: img.naturalHeight,
              newW: canvas.width,
              newH: canvas.height,
              dataUrl
            };
          })()
        `,
        awaitPromise: true,
        returnByValue: true,
      });

      const resData = evalRes.result.value;
      const outBuffer = Buffer.from(resData.dataUrl.split(',')[1], 'base64');
      fs.writeFileSync(item.destPath, outBuffer);

      results.push({
        File: item.file,
        Original: `${resData.origW}×${resData.origH} (${(fs.statSync(item.srcPath).size / 1024).toFixed(1)} KB)`,
        '0.5x Preview': `${resData.newW}×${resData.newH} (${(outBuffer.length / 1024).toFixed(1)} KB)`,
      });
    }

    ws.close();
    console.table(results);
    console.log(`\x1b[32m✓ Successfully generated ${results.length} 0.5x preview(s) in public/images/certificates/previews/\x1b[0m`);
  } finally {
    browserProcess.kill();
    try {
      fs.rmSync(tempProfile, { recursive: true, force: true });
    } catch {}
  }
}

main().catch((err) => {
  console.error('Failed to sync previews:', err);
  process.exit(1);
});
