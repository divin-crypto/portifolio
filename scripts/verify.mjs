/**
 * Ground-truth probe: fresh full-page shot + what element actually paints
 * each y-coordinate + why two illustrations have height 0.
 */
import http from 'node:http';
import { readFile, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import chromium from '@sparticuz/chromium';
import puppeteer from 'puppeteer-core';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const dist = path.join(root, 'dist');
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

// 1. Fresh screenshot
await page.screenshot({ path: path.join(root, 'shots', 'home-v2.png'), fullPage: true });

// 2. What paints each y?
const probes = [1100, 1600, 9100, 10600, 12400, 13100];
const paintReport = [];
for (const y of probes) {
  await page.evaluate((yy) => window.scrollTo(0, yy - 450), y);
  await new Promise((r) => setTimeout(r, 350));
  const info = await page.evaluate((yy) => {
    const el = document.elementFromPoint(720, yy - (window.scrollY));
    if (!el) return { y: yy, el: 'none' };
    const chain = [];
    let n = el;
    while (n && n !== document.body && chain.length < 6) {
      const cs = getComputedStyle(n);
      chain.push({
        tag: n.tagName.toLowerCase(),
        id: n.id || '',
        cls: (n.className?.baseVal ?? n.className ?? '').toString().split(' ').slice(0, 4).join(' '),
        bg: cs.backgroundColor,
        pos: cs.position,
        z: cs.zIndex,
        op: cs.opacity,
      });
      n = n.parentElement;
    }
    return { y: yy, top: chain };
  }, y);
  paintReport.push(info);
}
console.log('=== PAINT PROBES ===');
console.log(JSON.stringify(paintReport, null, 1));

// 3. Section-top arc SVGs: full class + actual rendered size
const svgInfo = await page.evaluate(() => {
  const out = [];
  document.querySelectorAll('main section > svg, main section > div > svg, footer > svg, section svg.absolute').forEach((s) => {
    const r = s.getBoundingClientRect();
    if (r.width < 50) return;
    const sec = s.closest('section, footer');
    out.push({
      in: sec ? (sec.id || sec.tagName.toLowerCase()) : '?',
      cls: s.getAttribute('class') || '',
      y: Math.round(r.top + window.scrollY),
      w: Math.round(r.width),
      h: Math.round(r.height),
      vb: s.getAttribute('viewBox'),
      pathFill: s.querySelector('path')?.getAttribute('fill') || '',
    });
  });
  return out;
});
console.log('=== ARC SVGs ===');
console.log(JSON.stringify(svgInfo, null, 1));

// 4. Why are the illustrations height 0?
const artInfo = await page.evaluate(() => {
  const out = [];
  for (const src of ['ill-highfive', 'ill-finger']) {
    const img = document.querySelector(`img[src*="${src}"]`);
    if (!img) { out.push({ src, found: false }); continue; }
    const cs = getComputedStyle(img);
    const r = img.getBoundingClientRect();
    const parent = img.parentElement;
    const pcs = getComputedStyle(parent);
    const pr = parent.getBoundingClientRect();
    out.push({
      src,
      found: true,
      img: { w: Math.round(r.width), h: Math.round(r.height), display: cs.display, height: cs.height, maxH: cs.maxHeight, pos: cs.position, natural: img.naturalWidth + 'x' + img.naturalHeight, complete: img.complete },
      parent: { tag: parent.tagName.toLowerCase(), cls: (parent.className || '').toString().slice(0, 80), w: Math.round(pr.width), h: Math.round(pr.height), display: pcs.display, hCss: pcs.height, maxH: pcs.maxHeight, overflow: pcs.overflow },
      snippet: img.outerHTML.slice(0, 220),
    });
  }
  return out;
});
console.log('=== ART INFO ===');
console.log(JSON.stringify(artInfo, null, 1));

await browser.close();
server.close();
