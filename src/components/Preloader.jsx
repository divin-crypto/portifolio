import { useLayoutEffect, useRef } from 'react';
import { gsap, reducedMotion } from '../lib/motion';
import { stopScroll, startScroll } from '../lib/smooth';

/**
 * Pen-writing intro: a marker hand-writes ONE — stroke by stroke — with a
 * pen nib following the path, then signs "studio". Pure inline SVG: it renders
 * instantly and offline, no fonts or network needed.
 */
export default function Preloader({ onReady }) {
  const rootRef = useRef(null);
  const skip = reducedMotion();

  useLayoutEffect(() => {
    if (skip) {
      onReady();
      return;
    }

    stopScroll();
    const root = rootRef.current;
    const pen = root.querySelector('[data-pen]');
    const counter = { v: 0 };
    const numEl = root.querySelector('[data-count]');
    const barEl = root.querySelector('[data-bar]');

    const ctx = gsap.context(() => {
      const paths = Array.from(root.querySelectorAll('[data-ink]'));
      // Prepare every stroke.
      paths.forEach((p) => {
        const total = p.getTotalLength();
        p.dataset.total = String(total);
        p.style.strokeDasharray = String(total);
        p.style.strokeDashoffset = String(total);
      });

      const setPen = (x, y, ang) => {
        pen.setAttribute('transform', `translate(${x} ${y}) rotate(${ang})`);
      };

      // Draw one stroke while the pen follows it.
      const draw = (path, duration, ease = 'power1.inOut') => {
        const total = Number(path.dataset.total);
        const st = { l: 0 };
        return gsap.to(st, {
          l: total,
          duration,
          ease,
          onUpdate: () => {
            path.style.strokeDashoffset = String(total - st.l);
            const pt = path.getPointAtLength(st.l);
            const ahead = path.getPointAtLength(Math.min(total, st.l + 2));
            const ang = (Math.atan2(ahead.y - pt.y, ahead.x - pt.x) * 180) / Math.PI;
            setPen(pt.x, pt.y, ang);
          },
        });
      };

      const penDown = () => gsap.to(pen, { opacity: 1, duration: 0.08, ease: 'none' });
      const penUp = () => gsap.to(pen, { opacity: 0, duration: 0.1, ease: 'none' });

      const [oPath, nPath, ePath, uPath] = paths;

      // Park the pen at the O start.
      const oStart = oPath.getPointAtLength(0);
      setPen(oStart.x, oStart.y, 0);

      // --- The writing sequence (self-contained, starts at 0) ---
      const write = gsap.timeline();
      write
        .add(penDown())
        .add(draw(oPath, 0.95))
        .add(penUp())
        .add(penDown(), '+=0.12')
        .add(draw(nPath, 0.7))
        .add(penUp())
        .add(penDown(), '+=0.12')
        .add(draw(ePath, 0.62))
        .add(penUp())
        .add(penDown(), '+=0.14')
        .add(draw(uPath, 0.5, 'power2.out'))
        .to(pen, { opacity: 0, scale: 0.6, duration: 0.22, ease: 'power2.in' }, '-=0.05')
        .fromTo(
          '[data-signature]',
          { opacity: 0, y: 14, rotate: -3 },
          { opacity: 1, y: 0, rotate: -2, duration: 0.5, ease: 'power3.out' },
          '-=0.4'
        );

      const tl = gsap.timeline({
        onComplete: () => startScroll(),
      });

      // Progress counter + bar run alongside the writing.
      tl.to(
        counter,
        {
          v: 100,
          duration: write.duration(),
          ease: 'power1.inOut',
          onUpdate: () => {
            numEl.textContent = String(Math.round(counter.v)).padStart(2, '0');
          },
        },
        0
      )
        .to(barEl, { scaleX: 1, duration: write.duration(), ease: 'power1.inOut' }, 0)
        .add(write, 0)
        .to('.loader-meta', { opacity: 0, y: -12, duration: 0.4, ease: 'power2.in' }, '+=0.45')
        .to('[data-stage]', { opacity: 0, scale: 0.98, duration: 0.4, ease: 'power2.in' }, '<')
        .to('.loader-fill', { scaleY: 1, duration: 0.5, ease: 'power3.inOut' }, '<+0.1')
        .add(() => onReady(), '>')
        .to(root, { yPercent: -100, duration: 0.9, ease: 'power4.inOut' }, '+=0.12')
        .set(root, { pointerEvents: 'none' }, '>');
    }, rootRef);

    return () => {
      ctx.revert();
      startScroll();
    };
  }, [onReady, skip]);

  // Reduced motion: no loader at all — straight to the content.
  if (skip) return null;

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[110] overflow-hidden bg-brand-cream"
      aria-hidden="true"
    >
      <div data-stage className="absolute inset-0 flex flex-col">
        <div className="relative flex flex-1 items-center justify-center px-5">
          <div className="relative w-[min(88vw,760px)]">
            {/* The hand-written ONE */}
            <svg
              data-write
              viewBox="0 0 760 320"
              className="block w-full overflow-visible"
              aria-hidden="true"
            >
              <g
                fill="none"
                stroke="#FF6B00"
                strokeWidth="15"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {/* O */}
                <path
                  data-ink
                  d="M215,52 C150,32 70,60 52,130 C34,200 85,262 155,262 C225,262 268,205 262,140 C256,75 215,42 165,42"
                />
                {/* N */}
                <path
                  data-ink
                  d="M305,258 C307,190 310,115 312,48 C365,112 455,195 515,255 C519,185 524,110 528,45"
                />
                {/* E */}
                <path
                  data-ink
                  d="M735,50 C680,44 625,42 588,45 C578,46 574,54 575,64 L580,245 C581,254 587,258 596,257 C645,255 695,253 742,250 M583,148 C620,146 670,145 718,144"
                />
                {/* Underline flourish */}
                <path
                  data-ink
                  d="M140,302 C320,292 520,308 690,296"
                  stroke="#1F1510"
                  strokeWidth="9"
                />
              </g>

              {/* The pen */}
              <g data-pen opacity="0">
                <path d="M3,0 L-17,-10 L-17,10 Z" fill="#1F1510" />
                <rect x="-54" y="-11" width="40" height="22" rx="5" fill="#1F1510" />
                <rect x="-54" y="-11" width="13" height="22" rx="5" fill="#FF6B00" />
                <rect x="-36" y="-11" width="4" height="22" fill="#F4EDE3" />
              </g>
            </svg>

            {/* Signature */}
            <span
              data-signature
              className="absolute -bottom-3 right-2 font-editorial text-[clamp(1.6rem,5vw,3rem)] italic leading-none text-brand-ink opacity-0 md:right-6"
              style={{ transform: 'rotate(-2deg)' }}
            >
              studio
            </span>
          </div>
        </div>

        <div className="loader-meta absolute inset-x-0 bottom-0 flex items-end justify-between px-6 pb-7 text-[10px] uppercase tracking-[0.3em] text-brand-ink/60 md:px-10 md:text-[11px]">
          <span>ONE Studio — creative agency</span>
          <span className="flex items-baseline gap-1.5">
            <span
              data-count
              className="font-display text-2xl font-black tabular-nums tracking-tight text-brand-ink md:text-3xl"
            >
              00
            </span>
            <span>/100</span>
          </span>
        </div>

        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-brand-ink/10">
          <div data-bar className="h-full origin-left scale-x-0 bg-brand-orange" />
        </div>
      </div>

      {/* Full-screen orange fill for the exit transition */}
      <div className="loader-fill absolute inset-0 origin-bottom scale-y-0 bg-brand-orange" />
    </div>
  );
}
