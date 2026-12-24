/**
 * Viewport tiles — what a user actually sees at each scroll position
 * (full-page captures contain fixed-element artifacts; these don't).
 * Also prints section-vs-arc positions and key computed backgrounds.
 */
import http from 'node:http';
import { mkdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import chromium from '@sparticuz/chromium';
import puppeteer from 'puppeteer-core';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const dist = path.join(root, 'dist');
const tiles = path.join(root, 'shots', 'tiles');
await mkdir(tiles, { recursive: true });

const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.webm': 'video/webm', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' };
const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://x');
    let file = path.join(dist, decodeURIComponent(url.pathname));
    try { const s = await stat(file); if (s.isDirectory()) file = path.join(file, 'index.html'); }
    catch { file = path.join(dist, 'index.html'); }
    res.writeHead(200, { 'content-type': MIME[path.extname(file)] || 'application/octet-stream' });
    res.end(await readFile(file));
  } catch (e) { res.writeHead(500); res.end(String(e)); }
});
await new Promise((r) => server.listen(4199, '127.0.0.1', r));

const browser = await puppeteer.launch({
  args: [...chromium.args, '--no-sandbox'],
  executablePath: await chromium.executablePath(),
  headless: 'shell',
  defaultViewport: { width: 1440, height: 900, deviceScaleFactor: 1 },
});
const page = await browser.newPage();
await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
await page.goto('http://127.0.0.1:4199/', { waitUntil: 'load' });
await new Promise((r) => setTimeout(r, 1500));

const meta = await page.evaluate(() => {
  const out = { sections: [], bodyBg: getComputedStyle(document.body).backgroundColor };
  document.querySelectorAll('main section, footer').forEach((s) => {
    const r = s.getBoundingClientRect();
    const arc = s.querySelector(':scope > svg, :scope > div > svg[viewBox="0 0 1440 160"]');
    const ar = arc ? arc.getBoundingClientRect() : null;
    out.sections.push({
      id: s.id || s.tagName.toLowerCase(),
      y: Math.round(r.top + scrollY),
      h: Math.round(r.height),
      bg: getComputedStyle(s).backgroundColor,
      cls: (s.className || '').toString().split(' ').filter(c => c.startsWith('bg-')).join(' ') || '(no bg class)',
      arcY: ar ? Math.round(ar.top + scrollY) : null,
      arcH: ar ? Math.round(ar.height) : null,
    });
  });
  const mq = document.querySelector('[class*="marquee"]')?.closest('section, div[data-page-top], div');
  if (mq) {
    const r = mq.getBoundingClientRect();
    out.marquee = { y: Math.round(r.top + scrollY), h: Math.round(r.height), bg: getComputedStyle(mq).backgroundColor, cls: (mq.className||'').toString().slice(0,80) };
  }
  return out;
});
console.log(JSON.stringify(meta, null, 1));

const H = meta.sections.at(-1).y + meta.sections.at(-1).h;
let n = 0;
for (let y = 0; y < H; y += 900) {
  await page.evaluate((yy) => window.scrollTo(0, yy), y);
  await new Promise((r) => setTimeout(r, 300));
  await page.screenshot({ path: path.join(tiles, `t${String(n).padStart(2, '0')}-y${y}.png`) });
  n++;
}
console.log('TILES:', n);
await browser.close();
server.close();
