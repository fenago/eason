// Generates PNG social share images (1200x630) into public/og/ and the 180x180 apple-touch-icon.
// Social platforms (Facebook, LinkedIn, X, iMessage, Slack) do not render SVG og:images, so we ship PNGs.
//
// Run manually when titles or branding change, then commit the PNGs:
//   node scripts/og-images.mjs
//
// Uses Playwright + Chromium. Resolves `playwright` from the project first, then from the global
// npm root (Playwright is pre-installed globally in the dev container; it is NOT a project dependency
// and is never needed by `npm run build` or by Netlify).
import { mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execSync } from 'node:child_process';
import { createRequire } from 'node:module';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'public', 'og');

async function loadPlaywright() {
  try {
    return await import('playwright');
  } catch {
    const globalRoot = execSync('npm root -g', { encoding: 'utf8' }).trim();
    const req = createRequire(join(globalRoot, 'noop.js'));
    return await import(pathToFileURL(req.resolve('playwright')).href);
  }
}

/** One entry per share image. `file` is written to public/og/<file>.png and referenced as /og/<file>.png. */
const images = [
  { file: 'default', eyebrow: 'Liberté Globale Holdings', title: 'Turning local dreams into global realities.' },
  { file: 'home', eyebrow: 'Liberté Globale Holdings', title: 'Turning local dreams into global realities.' },
  { file: 'vision', eyebrow: 'Liberté Globale Holdings', title: 'Our Vision' },
  { file: 'companies', eyebrow: 'Liberté Globale Holdings', title: 'Our Companies' },
  { file: 'services', eyebrow: 'Liberté Globale Holdings', title: 'Services' },
  { file: 'donate', eyebrow: 'Liberté Globale Holdings', title: 'Donate' },
  { file: 'gemach', eyebrow: 'Liberté Globale Holdings', title: 'Gemach Loans' },
  { file: 'bank', eyebrow: 'Liberté Globale Holdings', title: 'Bank & Payments' },
];

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function ogHtml({ eyebrow, title }) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>
  * { margin: 0; box-sizing: border-box; }
  html, body { width: 1200px; height: 630px; }
  body {
    font-family: Inter, 'Inter Display', -apple-system, Arial, sans-serif; color: #fff;
    background: radial-gradient(900px 500px at 85% 10%, rgba(255,255,255,.18), transparent 60%),
                linear-gradient(135deg, #0071e3 0%, #7d5cff 100%);
    padding: 72px 88px; display: flex; flex-direction: column; justify-content: space-between;
  }
  .brand { display: flex; align-items: center; gap: 20px; font-size: 30px; font-weight: 600; letter-spacing: -0.01em; }
  .mark { width: 64px; height: 64px; border-radius: 16px; background: rgba(255,255,255,.18);
          border: 1px solid rgba(255,255,255,.35); display: grid; place-items: center; font-weight: 800; font-size: 28px; }
  h1 { font-size: 84px; line-height: 1.06; font-weight: 800; letter-spacing: -0.03em; max-width: 980px; }
  .url { font-size: 26px; font-weight: 500; opacity: .85; }
</style></head><body>
  <div class="brand"><div class="mark">LG</div>${esc(eyebrow)}</div>
  <h1>${esc(title)}</h1>
  <p class="url">liberteglobaleonline.com</p>
</body></html>`;
}

const iconHtml = `<!doctype html><html><head><meta charset="utf-8"><style>
  * { margin: 0; } html, body { width: 180px; height: 180px; }
  body { display: grid; place-items: center; background: linear-gradient(135deg, #0071e3, #7d5cff);
         font-family: Inter, -apple-system, Arial, sans-serif; color: #fff; font-weight: 800; font-size: 78px; letter-spacing: -0.02em; }
</style></head><body>LG</body></html>`;

const pw = await loadPlaywright();
const chromium = pw.chromium ?? pw.default?.chromium;
const browser = await chromium.launch();
try {
  mkdirSync(outDir, { recursive: true });
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  for (const img of images) {
    await page.setContent(ogHtml(img), { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    const path = join(outDir, `${img.file}.png`);
    await page.screenshot({ path, type: 'png' });
    console.log('wrote', path);
  }
  // Apple touch icon: full-bleed square (iOS applies its own rounded mask).
  const icon = await browser.newPage({ viewport: { width: 180, height: 180 }, deviceScaleFactor: 1 });
  await icon.setContent(iconHtml, { waitUntil: 'load' });
  await icon.evaluate(() => document.fonts.ready);
  const iconPath = join(root, 'public', 'apple-touch-icon.png');
  await icon.screenshot({ path: iconPath, type: 'png' });
  console.log('wrote', iconPath);
} finally {
  await browser.close();
}
