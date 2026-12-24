/**
 * Screenshot the built site with a real (npm-bundled) headless Chromium.
 * Usage: npm run build && node scripts/shot.mjs   → shots/{home,work,contact}.png
 */
import http from 'node:http';
import { mkdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import chromium from '@sparticuz/chromium';
import puppeteer from 'puppeteer-core';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const dist = path.join(root, 'dist');
const shotsDir = path.join(root, 'shots');
await mkdir(shotsDir, { recursive: true });

const MIME = {
  '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.webm': 'video/webm',
  '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.json': 'application/json',
  '.ico': 'image/x-icon',
};

// Tiny static server with SPA fallback (mirrors the Render rewrite rule).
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
    const buf = await readFile(file);
    res.writeHead(200, { 'content-type': MIME[path.extname(file)] || 'application/octet-stream' });
    res.end(buf);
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

const routes = [
  ['home', '/'],
  ['work', '/work'],
  ['contact', '/contact'],
];

for (const [name, route] of routes) {
  const page = await browser.newPage();
  // Resting state: no preloader, no mid-animation elements.
  await page.emulateMediaFeatures([
    { name: 'prefers-reduced-motion', value: 'reduce' },
  ]);
  await page.goto(`http://127.0.0.1:4199${route}`, { waitUntil: 'load', timeout: 30000 });
  await new Promise((r) => setTimeout(r, 1800));
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  await page.screenshot({ path: path.join(shotsDir, `${name}.png`), fullPage: true });
  console.log(`${name}: ${route} — page height ${height}px`);
  await page.close();
}

await browser.close();
server.close();
console.log('DONE →', shotsDir);
