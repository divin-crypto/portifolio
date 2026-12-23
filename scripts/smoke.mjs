/**
 * Boot smoke test — runs the built bundle inside happy-dom and reports
 * whether React actually mounts (#root children) and what threw if not.
 * Usage: npm run build && node scripts/smoke.mjs
 */
import { Window } from 'happy-dom';
import { readFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const rootDir = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const html = readFileSync(path.join(rootDir, 'dist', 'index.html'), 'utf8');
const asset = (html.match(/assets\/index-[\w-]+\.js/) || [])[0];
if (!asset) {
  console.log('SMOKE: no bundle referenced in dist/index.html');
  process.exit(1);
}

const window = new Window({ url: 'https://portifolio-d5fh.onrender.com/' });
const doc = window.document;
const define = (k, v) => {
  try {
    Object.defineProperty(globalThis, k, { value: v, configurable: true, writable: true });
  } catch {
    /* read-only global — skip */
  }
};

define('window', window);
define('document', doc);
define('navigator', window.navigator);
define('Window', Window);
define('self', window);
try {
  define('parent', window.parent ?? window);
  define('top', window.top ?? window);
} catch {
  /* ignore */
}
// Copy anything the happy-dom window exposes that node lacks (CSS, Range, …).
for (const k of Object.getOwnPropertyNames(window)) {
  if (k in globalThis) continue;
  try {
    define(k, window[k]);
  } catch {
    /* skip */
  }
}
for (const k of [
  'location', 'history', 'HTMLElement', 'SVGElement', 'Element', 'Node',
  'Event', 'CustomEvent', 'MouseEvent', 'KeyboardEvent', 'WheelEvent',
  'PointerEvent', 'MutationObserver', 'IntersectionObserver', 'ResizeObserver',
  'getComputedStyle', 'localStorage', 'performance',
]) {
  if (window[k] !== undefined) define(k, window[k]);
}

window.requestAnimationFrame =
  window.requestAnimationFrame || ((cb) => setTimeout(() => cb(Date.now()), 16));
window.cancelAnimationFrame = window.cancelAnimationFrame || clearTimeout;
define('requestAnimationFrame', window.requestAnimationFrame);
define('cancelAnimationFrame', window.cancelAnimationFrame);

// Mirror guarantees real browsers give us:
doc.fonts = { ready: Promise.resolve() }; // Layout waits on document.fonts.ready
window.scrollTo = () => {};
const origMM = window.matchMedia ? window.matchMedia.bind(window) : null;
window.matchMedia = (q) => {
  const r = origMM ? origMM(q) : { matches: false };
  r.addEventListener = r.addEventListener || (() => {});
  r.removeEventListener = r.removeEventListener || (() => {});
  r.addListener = r.addListener || (() => {});
  r.removeListener = r.removeListener || (() => {});
  return r;
};
define('matchMedia', window.matchMedia);

const errors = [];
process.on('uncaughtException', (e) =>
  errors.push('uncaught: ' + String(e?.stack || e).split('\n').slice(0, 6).join('\n'))
);
process.on('unhandledRejection', (e) =>
  errors.push('rejection: ' + String(e).slice(0, 400))
);

// In a real browser the HTML parses before the module runs — mirror that.
doc.body.innerHTML = '<div id="root"></div>';

try {
  await import(pathToFileURL(path.join(rootDir, 'dist', asset)).href);
} catch (e) {
  errors.push('import: ' + String(e?.stack || e).split('\n').slice(0, 8).join('\n'));
}

await new Promise((r) => setTimeout(r, 1500));

const rootEl = doc.getElementById('root');
console.log('ROOT_CHILDREN:', rootEl ? rootEl.childNodes.length : 'no-root');
console.log(
  'BODY_SNIPPET:',
  doc.body.innerHTML.slice(0, 240).replace(/\s+/g, ' ')
);
console.log('ERRORS:', errors.length ? '\n  ' + errors.join('\n  ') : 'none');
process.exit(0);
