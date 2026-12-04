// Renders the share image, app icons and resume PDF with headless Chrome.
// Usage: npm run assets   (needs Google Chrome installed; macOS uses `sips` to resize)
import { spawn, execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const OUT = new URL('../public/', import.meta.url).pathname;
const CHROME =
  process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const ASTRO = new URL('../node_modules/.bin/astro', import.meta.url).pathname;

async function up(base) {
  try {
    return (await fetch(`${base}/render/og`)).ok;
  } catch {
    return false;
  }
}

// Astro allows one dev server per project, so reuse `npm run dev` if it's already running.
let BASE = 'http://localhost:4321';
let server;
if (!(await up(BASE))) {
  BASE = 'http://localhost:4399';
  server = spawn(ASTRO, ['dev', '--port', '4399'], { stdio: ['ignore', 'ignore', 'inherit'] });
}

async function waitForServer() {
  for (let i = 0; i < 60; i++) {
    if (await up(BASE)) return;
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error('astro dev did not start (is another dev server running on a port other than 4321?)');
}

const profile = mkdtempSync(join(tmpdir(), 'dl-chrome-'));
function chrome(args) {
  execFileSync(
    CHROME,
    [
      '--headless',
      '--disable-gpu',
      '--hide-scrollbars',
      '--no-first-run',
      '--no-default-browser-check',
      `--user-data-dir=${profile}`,
      '--force-device-scale-factor=1',
      '--virtual-time-budget=4000',
      '--run-all-compositor-stages-before-draw',
      ...args,
    ],
    { stdio: 'ignore' }
  );
}

const resize = (src, size, dest) =>
  execFileSync('sips', ['-z', String(size), String(size), src, '--out', dest], { stdio: 'ignore' });

// A .ico file can hold a PNG directly: 6-byte header + one 16-byte directory entry.
function pngToIco(pngPath, icoPath, size) {
  const png = readFileSync(pngPath);
  const header = Buffer.alloc(22);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(1, 4);
  header.writeUInt8(size, 6);
  header.writeUInt8(size, 7);
  header.writeUInt16LE(1, 10);
  header.writeUInt16LE(32, 12);
  header.writeUInt32LE(png.length, 14);
  header.writeUInt32LE(22, 18);
  writeFileSync(icoPath, Buffer.concat([header, png]));
}

try {
  await waitForServer();

  chrome([`--screenshot=${OUT}og.png`, '--window-size=1200,630', `${BASE}/render/og`]);
  console.log('✓ og.png');

  chrome([`--screenshot=${OUT}icon-512.png`, '--window-size=512,512', `${BASE}/render/icon`]);
  resize(`${OUT}icon-512.png`, 192, `${OUT}icon-192.png`);
  resize(`${OUT}icon-512.png`, 180, `${OUT}apple-touch-icon.png`);
  resize(`${OUT}icon-512.png`, 32, `${OUT}favicon-32.png`);
  pngToIco(`${OUT}favicon-32.png`, `${OUT}favicon.ico`, 32);
  rmSync(`${OUT}favicon-32.png`);
  console.log('✓ icons');

  chrome([`--print-to-pdf=${OUT}daren-larson-resume.pdf`, '--no-pdf-header-footer', `${BASE}/resume`]);
  console.log('✓ daren-larson-resume.pdf');
} finally {
  if (server) {
    server.kill();
    // Without a terminal, Astro 7 runs `astro dev` as a detached background
    // server, which kill() doesn't reach. Stop it the way Astro expects.
    try {
      execFileSync(ASTRO, ['dev', 'stop'], { stdio: 'ignore' });
    } catch {}
  }
  rmSync(profile, { recursive: true, force: true });
}
