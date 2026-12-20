import { useLayoutEffect, useRef, useState } from 'react';
import { gsap, reducedMotion } from '../lib/motion';
import { stopScroll, startScroll } from '../lib/smooth';

const SEEN_KEY = 'one-agencies-intro-seen';

function hasSeenIntro() {
  try {
    return sessionStorage.getItem(SEEN_KEY) === '1';
  } catch {
    return false;
  }
}

function markSeen() {
  try {
    sessionStorage.setItem(SEEN_KEY, '1');
  } catch {
    /* ignore */
  }
}

/**
 * Animated orange paint intro: a brush stroke sweeps across a white screen,
 * revealing ONE, with a loading counter. Plays once per session and is
 * skipped entirely for reduced-motion visitors.
 */
export default function Preloader({ onReady }) {
  const [skip] = useState(() => {
    const skipIt = hasSeenIntro() || reducedMotion();
    markSeen();
    return skipIt;
  });
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    if (skip) {
      onReady();
      return;
    }

    stopScroll();
    const counter = { v: 0 };
    const numEl = rootRef.current.querySelector('[data-count]');
    const barEl = rootRef.current.querySelector('[data-bar]');

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => startScroll(),
      });

      tl.fromTo(
        '[data-paint]',
        { clipPath: 'inset(0 100% 0 0)' },
        { clipPath: 'inset(0 0% 0 0)', duration: 1.35, ease: 'power2.inOut' },
        0.15
      )
        .fromTo(
          '[data-word]',
          { clipPath: 'inset(0 100% 0 0)' },
          { clipPath: 'inset(0 0% 0 0)', duration: 1.05, ease: 'power2.out' },
          0.55
        )
        .fromTo(
          '[data-brush]',
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 1, duration: 0.55, ease: 'power2.out' },
          1.15
        )
        .to(
          counter,
          {
            v: 100,
            duration: 1.95,
            ease: 'power1.inOut',
            onUpdate: () => {
              numEl.textContent = String(Math.round(counter.v)).padStart(2, '0');
            },
          },
          0
        )
        .to(barEl, { scaleX: 1, duration: 1.95, ease: 'power1.inOut' }, 0)
        .to('.loader-meta', { opacity: 0, y: -12, duration: 0.4, ease: 'power2.in' }, 2.05)
        .to('[data-stage]', { opacity: 0, scale: 0.97, duration: 0.45, ease: 'power2.in' }, 2.1)
        .to('.loader-fill', { scaleY: 1, duration: 0.55, ease: 'power3.inOut' }, 2.2)
        // Hand over to the hero entrance while the curtain lifts.
        .add(() => onReady(), 2.62)
        .to(rootRef.current, { yPercent: -100, duration: 0.9, ease: 'power4.inOut' }, 2.78)
        .set(rootRef.current, { pointerEvents: 'none' }, '>');
    }, rootRef);

    return () => {
      ctx.revert();
      startScroll();
    };
  }, [skip, onReady]);

  if (skip) return null;

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[110] overflow-hidden bg-white"
      aria-hidden="true"
    >
      <div data-stage className="absolute inset-0 flex flex-col">
        <div className="relative flex flex-1 items-center justify-center">
          <div className="relative w-[min(88vw,760px)]">
            {/* Orange paint stroke sweeping across */}
            <svg
              data-paint
              viewBox="0 0 1000 340"
              preserveAspectRatio="none"
              className="absolute inset-x-[-7%] top-1/2 w-[114%] -translate-y-1/2"
              aria-hidden="true"
            >
              <path
                fill="#FF6B00"
                d="M42,178 C86,108 172,232 264,152 C334,92 396,206 488,144 C566,90 628,202 720,140 C798,88 858,190 952,124 C978,112 992,146 974,172 C932,236 842,212 760,244 C662,280 572,224 472,256 C372,288 282,242 182,266 C112,283 48,256 32,230 C20,210 26,204 42,178 Z"
              />
            </svg>

            {/* ONE revealed by the stroke */}
            <h1
              data-word
              className="relative text-center font-display text-[clamp(4.5rem,26vw,17rem)] font-black uppercase leading-[0.85] tracking-[-0.03em] text-brand-ink"
              style={{ fontStretch: '125%' }}
            >
              ONE
            </h1>
          </div>
        </div>

        <div className="loader-meta absolute inset-x-0 bottom-0 flex items-end justify-between px-6 pb-7 text-[10px] uppercase tracking-[0.3em] text-brand-ink/60 md:px-10 md:text-[11px]">
          <span>ONE Agencies</span>
          <span className="flex items-baseline gap-1.5">
            <span
              data-count
              className="font-display text-2xl font-black tabular-nums tracking-tight text-brand-ink md:text-3xl"
            >
              00
            </span>
            <span>/100 — loading</span>
          </span>
        </div>

        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-brand-ink/10">
          <div data-bar className="h-full origin-left scale-x-0 bg-brand-orange" />
        </div>

        {/* Decorative brush dash */}
        <svg
          data-brush
          viewBox="0 0 120 24"
          className="absolute bottom-16 left-6 h-4 w-24 origin-left md:left-10"
          aria-hidden="true"
        >
          <path
            d="M4 16 C30 6, 60 20, 116 8"
            stroke="#FF6B00"
            strokeWidth="7"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </div>

      {/* Full-screen orange fill for the exit transition */}
      <div className="loader-fill absolute inset-0 origin-bottom scale-y-0 bg-brand-orange" />
    </div>
  );
}
