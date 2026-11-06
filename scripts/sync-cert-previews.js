import { spawn } from 'child_process';
import fs from 'fs';
import path from 'path';
import http from 'http';
import os from 'os';

const CERT_DIR = path.resolve('public/images/certificates');
const PREVIEWS_DIR = path.resolve('public/images/certificates/previews');
const SUPPORTED_EXTS = ['.webp', '.png', '.jpg', '.jpeg'];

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

async function getJson(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      let data = '';
      res.on('data', (chunk) => (data += chunk));
      res.on('end', () => resolve(JSON.parse(data)));
    }).on('error', reject);
  });
}

async function main() {
  if (!fs.existsSync(CERT_DIR)) {
    console.error(`Error: Certificates directory not found: ${CERT_DIR}`);
    process.exit(1);
  }

  if (!fs.existsSync(PREVIEWS_DIR)) {
    fs.mkdirSync(PREVIEWS_DIR, { recursive: true });
  }

  // Scan for certificate images (excluding subdirectories)
  const allEntries = fs.readdirSync(CERT_DIR, { withFileTypes: true });
  const certFiles = allEntries
    .filter((entry) => entry.isFile() && SUPPORTED_EXTS.includes(path.extname(entry.name).toLowerCase()))
    .map((entry) => entry.name);

  if (certFiles.length === 0) {
    console.log('No certificate images found in public/images/certificates/');
    return;
  }

  // Identify files that need preview generation
  const toProcess = [];
  const upToDate = [];

  for (const file of certFiles) {
    const srcPath = path.join(CERT_DIR, file);
    // Target preview filename is always .webp
    const outFileName = path.extname(file).toLowerCase() === '.webp' ? file : `${path.parse(file).name}.webp`;
    const destPath = path.join(PREVIEWS_DIR, outFileName);

    if (fs.existsSync(destPath)) {
      const srcStat = fs.statSync(srcPath);
      const destStat = fs.statSync(destPath);
      if (destStat.mtimeMs >= srcStat.mtimeMs) {
        upToDate.push(file);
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
    await new Promise((r) => setTimeout(r, 1500));
    const targets = await getJson(`http://127.0.0.1:${port}/json/list`);
    const pageTarget = targets.find((t) => t.type === 'page');
    if (!pageTarget) throw new Error('Could not find active browser page');

    const ws = new WebSocket(pageTarget.webSocketDebuggerUrl);
    await new Promise((resolve, reject) => {
      ws.onopen = resolve;
      ws.onerror = reject;
    });

    const sendCDP = (method, params = {}) =>
      new Promise((resolve) => {
        const id = Math.floor(Math.random() * 1000000);
        const onMsg = (event) => {
          const data = JSON.parse(event.data);
          if (data.id === id) {
            ws.removeEventListener('message', onMsg);
            resolve(data.result);
          }
        };
        ws.addEventListener('message', onMsg);
        ws.send(JSON.stringify({ id, method, params }));
      });

    const results = [];

    for (const item of toProcess) {
      const b64 = fs.readFileSync(item.srcPath).toString('base64');
      const ext = path.extname(item.file).toLowerCase();
      const mime = ext === '.png' ? 'image/png' : ext === '.jpg' || ext === '.jpeg' ? 'image/jpeg' : 'image/webp';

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

            const dataUrl = canvas.toDataURL('image/webp', 0.88);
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
