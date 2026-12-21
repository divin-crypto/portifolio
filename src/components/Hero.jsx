import { useLayoutEffect, useRef } from 'react';
import { gsap, canHover, reducedMotion } from '../lib/motion';
import { PaintBlob } from './Paint';
import { SparkleArt } from './VectorArt';

const LETTERS = ['O', 'N', 'E'];

/**
 * Orange hero: giant interactive ONE. Each letter reveals a white paint patch
 * with an orange halo behind it and shifts to orange on hover / tap.
 */
export default function Hero({ ready }) {
  const rootRef = useRef(null);
  const wordRef = useRef(null);

  // Entrance — runs when the preloader hands over.
  useLayoutEffect(() => {
    if (!ready) return;
    const ctx = gsap.context(() => {
      if (reducedMotion()) return;
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
      tl.from('.hero-letter .char', { yPercent: 120, duration: 1.1, stagger: 0.09 })
        .from('.hero-studio', { yPercent: 70, opacity: 0, duration: 0.9 }, '-=0.62')
        .from('.hero-splat', { scale: 0, opacity: 0, duration: 1.1, ease: 'elastic.out(1, 0.62)' }, '-=0.75')
        .from(
          '.hero-pill',
          { scale: 0.5, opacity: 0, duration: 0.6, stagger: 0.14, ease: 'back.out(2.2)' },
          '-=0.9'
        )
        .from('.hero-meta > *', { y: 26, opacity: 0, duration: 0.7, stagger: 0.08 }, '-=0.7');
    }, rootRef);
    return () => ctx.revert();
  }, [ready]);

  // Subtle wordmark parallax following the pointer (desktop only).
  useLayoutEffect(() => {
    if (!canHover() || reducedMotion()) return;
    const el = rootRef.current;
    const xTo = gsap.quickTo(wordRef.current, 'x', { duration: 0.9, ease: 'power3' });
    const yTo = gsap.quickTo(wordRef.current, 'y', { duration: 0.9, ease: 'power3' });
    const onMove = (e) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      xTo(((e.clientX - cx) / cx) * 14);
      yTo(((e.clientY - cy) / cy) * 10);
    };
    el.addEventListener('mousemove', onMove, { passive: true });
    return () => el.removeEventListener('mousemove', onMove);
  }, []);

  const paintIn = (letter) => {
    if (reducedMotion()) return;
    const patch = letter.querySelector('.letter-patch');
    const halo = letter.querySelector('.letter-halo');
    const char = letter.querySelector('.char');
    gsap.to(char, { y: -14, color: '#FF6B00', duration: 0.45, ease: 'power3.out', overwrite: 'auto' });
    gsap.fromTo(
      patch,
      { scale: 0, rotate: gsap.utils.random(-30, 30) },
      { scale: 1, rotate: gsap.utils.random(-8, 8), duration: 0.55, ease: 'elastic.out(1, 0.62)', overwrite: 'auto' }
    );
    gsap.fromTo(
      halo,
      { scale: 0, rotate: gsap.utils.random(-40, 40) },
      { scale: 1, rotate: gsap.utils.random(-12, 12), duration: 0.6, ease: 'elastic.out(1, 0.55)', overwrite: 'auto' }
    );
  };

  const paintOut = (letter) => {
    if (reducedMotion()) return;
    const patch = letter.querySelector('.letter-patch');
    const halo = letter.querySelector('.letter-halo');
    const char = letter.querySelector('.char');
    gsap.to(char, { y: 0, color: '#FFFFFF', duration: 0.5, ease: 'power3.out', overwrite: 'auto' });
    gsap.to([patch, halo], { scale: 0, duration: 0.4, ease: 'power3.in', overwrite: 'auto' });
  };

  const tap = (e) => {
    // Touch: toggle the paint effect briefly.
    const letter = e.currentTarget;
    paintIn(letter);
    window.clearTimeout(letter._tapTimer);
    letter._tapTimer = window.setTimeout(() => paintOut(letter), 1100);
  };

  return (
    <section
      id="home"
      data-nav-theme="light"
      ref={rootRef}
      className="relative flex min-h-[100vh] min-h-[100svh] flex-col justify-center overflow-hidden bg-brand-orange"
    >
      {/* Decorative splashes */}
      <PaintBlob
        color="#E85D00"
        className="hero-splat pointer-events-none absolute -right-[6vw] top-[12vh] h-[26vw] w-[26vw] max-h-[340px] max-w-[340px] opacity-40"
      />
      <PaintBlob
        color="#FFFFFF"
        className="hero-splat pointer-events-none absolute -left-[4vw] bottom-[8vh] h-[16vw] w-[16vw] max-h-[200px] max-w-[200px] opacity-20"
      />
      <SparkleArt
        color="#FFFFFF"
        className="hero-splat pointer-events-none absolute right-[14vw] top-[18vh] hidden h-14 w-14 rotate-12 opacity-90 lg:block"
      />

      <div className="relative z-10 px-4 pb-24 pt-28 md:pb-28 md:pt-32">
        <div ref={wordRef} className="relative mx-auto max-w-[1680px] will-change-transform">
          <h1
            aria-label="ONE studio"
            className="flex justify-center font-display font-black uppercase leading-[0.82] tracking-[-0.035em] text-white"
            style={{ fontStretch: '125%' }}
          >
            <span className="sr-only">ONE</span>
            {LETTERS.map((ch, i) => (
              <span
                key={ch + i}
                className="hero-letter relative inline-block cursor-pointer select-none"
                aria-hidden="true"
                onMouseEnter={(e) => paintIn(e.currentTarget)}
                onMouseLeave={(e) => paintOut(e.currentTarget)}
                onPointerDown={(e) => e.pointerType !== 'mouse' && tap(e)}
              >
                {/* Orange paint halo + white patch behind the letter */}
                <span className="letter-halo pointer-events-none absolute inset-[-14%] z-0 scale-0">
                  <PaintBlob color="#E85D00" className="h-full w-full" />
                </span>
                <span className="letter-patch pointer-events-none absolute inset-[-9%] z-0 scale-0">
                  <PaintBlob color="#FFFFFF" className="h-full w-full" />
                </span>
                <span
                  className="char relative z-10 block text-[clamp(5.5rem,33vw,46rem)] transition-none"
                  style={{ willChange: 'transform' }}
                >
                  {ch}
                </span>
              </span>
            ))}
          </h1>

          <div className="hero-studio relative -mt-[1vw] flex items-center justify-center gap-4 md:-mt-[1.2vw]">
            <svg viewBox="0 0 120 20" className="hidden h-4 w-28 sm:block" aria-hidden="true">
              <path
                d="M4 13 C34 5, 70 17, 116 6"
                stroke="#FFFFFF"
                strokeWidth="6"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
            <p className="font-editorial text-[clamp(2.4rem,8vw,7rem)] italic leading-none text-white">
              studio
            </p>
            <svg viewBox="0 0 120 20" className="hidden h-4 w-28 sm:block" aria-hidden="true">
              <path
                d="M4 8 C40 16, 78 4, 116 12"
                stroke="#FFFFFF"
                strokeWidth="6"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
          </div>

          {/* two26-style floating pill badges */}
          <span className="hero-pill pointer-events-none absolute left-[3%] top-[1%] hidden -rotate-2 rounded-full bg-brand-ink px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white shadow-[0_14px_34px_-14px_rgba(0,0,0,0.55)] lg:block">
            Design &amp; motion
          </span>
          <span className="hero-pill pointer-events-none absolute right-[5%] top-[36%] hidden rotate-2 rounded-full bg-white px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-ink shadow-[0_14px_34px_-14px_rgba(0,0,0,0.35)] lg:block">
            Kigali — worldwide
          </span>
          <span className="hero-pill pointer-events-none absolute bottom-[2%] left-[16%] hidden -rotate-1 rounded-full bg-brand-ink px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white shadow-[0_14px_34px_-14px_rgba(0,0,0,0.55)] lg:block">
            No templates, ever
          </span>
        </div>
      </div>

      {/* Meta bar */}
      <div className="hero-meta absolute inset-x-0 bottom-0 z-30 flex items-end justify-between px-5 pb-6 text-[10px] uppercase tracking-[0.26em] text-white/90 md:px-10 md:pb-8 md:text-[11px]">
        <a href="#work" className="group flex items-center gap-3" aria-label="Scroll to work">
          <span className="relative block h-10 w-px overflow-hidden bg-white/40">
            <span className="scroll-hint-line absolute inset-0 block bg-white" />
          </span>
          <span className="transition-colors group-hover:text-brand-ink">Scroll to explore</span>
        </a>
        <span className="hidden md:block">Creative agency — zero fluff</span>
        <span className="flex items-center gap-2">
          <span className="hidden sm:inline">Kigali — Worldwide</span>
          <span className="tabular-nums">(01)</span>
        </span>
      </div>
    </section>
  );
}
