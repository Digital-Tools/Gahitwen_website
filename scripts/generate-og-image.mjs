import puppeteer from 'puppeteer';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');

// Chat apps cache share images by URL. When the design changes, bump the file
// name here and in src/components/ui/Seo.tsx. Leave the old file in public/ so
// links shared earlier keep their picture.
const fileName = 'og-image-v3.png';
const outPath = resolve(root, 'public', fileName);

const logo = `<svg viewBox="0 0 32 32">
  <circle cx="16" cy="16" r="16" fill="#FFC200"/>
  <circle cx="16" cy="16" r="8" fill="#1d140f"/>
  <circle cx="16" cy="16" r="4" fill="#FFC200"/>
</svg>`;

const html = `<!DOCTYPE html>
<html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet">
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { width: 1200px; height: 630px; overflow: hidden; }
  svg { display: block; width: 100%; height: 100%; }
  .card {
    width: 1200px; height: 630px; position: relative; overflow: hidden;
    background: #1d140f; color: #fff; font-family: Geist, system-ui, sans-serif;
  }
  .grid {
    position: absolute; inset: 0;
    background-image:
      linear-gradient(to right, rgba(255,255,255,.06) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(255,255,255,.06) 1px, transparent 1px);
    background-size: 60px 60px;
    -webkit-mask-image: linear-gradient(to right, transparent 10%, #000 80%);
  }
  .mark { position: absolute; width: 640px; height: 640px; right: -210px; top: -5px; }
  .brand {
    position: absolute; left: 72px; top: 64px; display: flex; align-items: center; gap: 20px;
    font-size: 44px; font-weight: 600; letter-spacing: -.03em;
  }
  .brand svg { width: 64px; height: 64px; }
  h1 {
    position: absolute; left: 72px; top: 196px;
    font-size: 92px; line-height: 1; font-weight: 600; letter-spacing: -.045em;
  }
  h1 i {
    font-family: 'Instrument Serif', serif; font-weight: 400; font-size: 1.1em;
    letter-spacing: -.015em; color: #FFC200;
  }
  .services {
    position: absolute; left: 72px; bottom: 60px;
    font-size: 38px; font-weight: 500; letter-spacing: -.02em; color: #dcd2bf;
  }
</style></head>
<body>
  <div class="card">
    <div class="grid"></div>
    <div class="mark">${logo}</div>
    <div class="brand">${logo}<span>The Gahitwen</span></div>
    <h1>Business systems,<br><i>owned by you</i></h1>
    <div class="services">Custom systems for East African companies</div>
  </div>
</body></html>`;

const browser = await puppeteer.launch({
  headless: true,
  args: ['--no-sandbox', '--disable-setuid-sandbox'],
});

try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 });
  await page.setContent(html, { waitUntil: 'load' });
  const loadedFonts = await page.evaluate(async () => {
    await document.fonts.ready;
    return [...document.fonts]
      .filter((f) => f.status === 'loaded')
      .map((f) => f.family.replace(/["']/g, ''));
  });

  if (loadedFonts.includes('Geist') && loadedFonts.includes('Instrument Serif')) {
    await page.screenshot({ path: outPath, type: 'png' });
    console.log(`og-image written -> public/${fileName} (1200x630)`);
  } else {
    // Don't replace the committed image with one in fallback fonts.
    console.warn(`og-image: web fonts did not load, keeping the existing public/${fileName}`);
  }
} finally {
  await browser.close();
}
