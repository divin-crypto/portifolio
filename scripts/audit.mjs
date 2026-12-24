/**
 * Structural audit of the built site: section map, sizes, colors, fonts,
 * overflow, illustration rects. Text output — no image pipeline needed.
 * Usage: npm run build && node scripts/audit.mjs
 */
import http from 'node:http';
import { mkdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import chromium from '@sparticuz/chromium';
import puppeteer from 'puppeteer-core';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const dist = path.join(root, 'dist');
const MIME = {
  '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.webm': 'video/webm',
  '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.json': 'application/json',
};
const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://x');
    let file = path.join(dist, decodeURIComponent(url.pathname));
    try {
      const s = await stat(file);
      if (s.isDirectory()) file = path.join(file, 'index.html');
    } catch {
      file = path.join(dist, 'index.html');
    }
    res.writeHead(200, { 'content-type': MIME[path.extname(file)] || 'application/octet-stream' });
    res.end(await readFile(file));
  } catch (e) {
    res.writeHead(500);
    res.end(String(e));
  }
});
await new Promise((r) => server.listen(4199, '127.0.0.1', r));

const browser = await puppeteer.launch({
  args: [...chromium.args, '--no-sandbox', '--disable-setuid-sandbox'],
  executablePath: await chromium.executablePath(),
  headless: 'shell',
  defaultViewport: { width: 1440, height: 900, deviceScaleFactor: 1 },
});

const route = process.argv[2] || '/';
const page = await browser.newPage();
await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
await page.goto(`http://127.0.0.1:4199${route}`, { waitUntil: 'load', timeout: 30000 });
await new Promise((r) => setTimeout(r, 1500));

const report = await page.evaluate(() => {
  const out = { sections: [], fonts: {}, overflow: [], arts: [], doc: {} };
  out.doc = {
    w: document.documentElement.clientWidth,
    scrollW: document.documentElement.scrollWidth,
    h: document.documentElement.scrollHeight,
  };
  // Font application check
  const h1 = document.querySelector('h1');
  out.fonts.h1Family = h1 ? getComputedStyle(h1).fontFamily : 'no-h1';
  out.fonts.status = document.fonts.status;
  out.fonts.checkSG = document.fonts.check('700 40px "Space Grotesk Variable"');
  out.fonts.checkInter = document.fonts.check('400 16px "Inter Variable"');
  out.fonts.checkIS = document.fonts.check('400 40px "Instrument Serif"');
  out.fonts.loaded = [...document.fonts].map(f => `${f.family}:${f.status}`).slice(0, 12);

  // Section map
  const secs = document.querySelectorAll('main section, main > div > section, footer, header');
  secs.forEach((s, i) => {
    const r = s.getBoundingClientRect();
    const cs = getComputedStyle(s);
    out.sections.push({
      i,
      id: s.id || '',
      cls: (s.className || '').toString().split(' ').filter(c => !c.startsWith('bg-') && !c.startsWith('text-')).slice(0, 6).join(' '),
      y: Math.round(r.top + window.scrollY),
      h: Math.round(r.height),
      bg: cs.backgroundColor,
      textLen: (s.innerText || '').replace(/\s+/g, ' ').trim().length,
      textHead: (s.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 90),
      imgs: s.querySelectorAll('img').length,
    });
  });

  // Horizontal overflow culprits
  document.querySelectorAll('body *').forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.right > document.documentElement.clientWidth + 2 && r.width > 40 && getComputedStyle(el).position !== 'fixed') {
      out.overflow.push({ cls: (el.className || '').toString().slice(0, 60), right: Math.round(r.right), w: Math.round(r.width) });
    }
  });
  out.overflow = out.overflow.slice(0, 8);

  // Illustrations & floating art
  document.querySelectorAll('img[src*="ill-"], svg[class*="Art"], [class*="Art"]' ).forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.width < 8) return;
    out.arts.push({
      tag: el.tagName,
      src: (el.getAttribute('src') || el.getAttribute('class') || '').slice(0, 50),
      y: Math.round(r.top + window.scrollY),
      x: Math.round(r.left),
      w: Math.round(r.width),
      h: Math.round(r.height),
    });
  });
  out.arts = out.arts.slice(0, 20);
  return out;
});

console.log(JSON.stringify(report, null, 1));
await browser.close();
server.close();
