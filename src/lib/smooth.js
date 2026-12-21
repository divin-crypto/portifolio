import Lenis from 'lenis';
import { gsap, ScrollTrigger, reducedMotion } from './motion';

let lenis = null;

/**
 * Initialise smooth scrolling. Called once at boot (before React renders)
 * so scroll locks are available to every component.
 */
export function initSmoothScroll() {
  if (reducedMotion() || lenis) return;

  lenis = new Lenis({
    duration: 1.15,
    smoothWheel: true,
    wheelMultiplier: 1,
    touchMultiplier: 1.6,
  });

  lenis.on('scroll', ScrollTrigger.update);

  const raf = (time) => lenis.raf(time * 1000);
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);

  // Smooth in-page anchors (router links preventDefault first — those are skipped).
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest?.('a[href^="#"]');
    if (!a || a.hasAttribute('data-skip')) return;
    const href = a.getAttribute('href');
    // Skip hash-router links (e.g. "#/work") and bare hashes.
    if (!href || href === '#' || href.startsWith('#/')) return;
    let el = null;
    try {
      el = document.querySelector(href);
    } catch {
      return;
    }
    if (!el) return;
    e.preventDefault();
    scrollTo(el, -10);
  });
}

export const getLenis = () => lenis;

/**
 * Scroll lock that works for wheel, touch and keyboard without touching
 * overflow (avoids scrollbar layout shift). Reference-counted for safety.
 */
let locks = 0;

const preventWheel = (e) => e.preventDefault();
const preventTouch = (e) => e.preventDefault();
const preventKeys = (e) => {
  const t = e.target;
  if (t?.closest?.('button, a, input, textarea, select, [role="button"], [contenteditable]')) return;
  if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(e.key)) {
    e.preventDefault();
  }
};

export function stopScroll() {
  locks += 1;
  if (locks > 1) return;
  lenis?.stop();
  window.addEventListener('wheel', preventWheel, { passive: false });
  window.addEventListener('touchmove', preventTouch, { passive: false });
  window.addEventListener('keydown', preventKeys, { passive: false });
}

export function startScroll() {
  locks = Math.max(0, locks - 1);
  if (locks > 0) return;
  lenis?.start();
  window.removeEventListener('wheel', preventWheel);
  window.removeEventListener('touchmove', preventTouch);
  window.removeEventListener('keydown', preventKeys);
}

/** Smooth-scroll back to the top of the page. */
export function scrollToTop() {
  if (lenis) lenis.scrollTo(0, { duration: 1.2 });
  else window.scrollTo({ top: 0, behavior: 'smooth' });
}

/** Smooth-scroll to an element, selector or pixel offset, with optional offset. */
export function scrollTo(target, offset = 0) {
  if (typeof target === 'number') {
    if (lenis) lenis.scrollTo(target, { duration: 1.2 });
    else window.scrollTo({ top: target, behavior: 'smooth' });
    return;
  }
  const el = typeof target === 'string' ? document.querySelector(target) : target;
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset, duration: 1.4 });
  else el.scrollIntoView({ behavior: 'smooth' });
}
