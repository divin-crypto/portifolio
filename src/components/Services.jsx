import { useLayoutEffect, useRef } from 'react';
import { gsap, reducedMotion } from '../lib/motion';
import { about } from '../data/site';
import { PainterArt } from './PeopleArt';

/**
 * OUR SERVICES — two26's signature layout: service labels alternately placed
 * along a hand-drawn winding path that draws itself as you scroll.
 */
export default function Services() {
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    if (reducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from('.services-eyebrow', {
        opacity: 0,
        x: -26,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.services-eyebrow', start: 'top 88%' },
      });
      gsap.from('.services-title', {
        yPercent: 40,
        opacity: 0,
        duration: 1,
        ease: 'power4.out',
        scrollTrigger: { trigger: '.services-title', start: 'top 88%' },
      });

      // The winding path draws itself as the section passes by.
      const path = rootRef.current.querySelector('.services-path');
      const len = path.getTotalLength();
      path.style.strokeDasharray = String(len);
      path.style.strokeDashoffset = String(len);
      gsap.to(path, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: '.services-rows',
          start: 'top 75%',
          end: 'bottom 65%',
          scrub: 0.7,
        },
      });

      // Each service follows the one above it.
      gsap.utils.toArray('.service-row').forEach((row, i) => {
        gsap.from(row, {
          y: 64,
          opacity: 0,
          duration: 0.9,
          delay: (i % 2) * 0.08,
          ease: 'power3.out',
          scrollTrigger: { trigger: row, start: 'top 88%' },
        });
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="services"
      data-nav-theme="dark"
      ref={rootRef}
      className="relative overflow-hidden bg-brand-cream pb-24 pt-20 md:pb-40 md:pt-28"
    >
      <div className="relative z-10 mx-auto max-w-[1680px] px-5 md:px-10">
        <header className="relative mb-14 md:mb-24">
          <span className="services-eyebrow eyebrow text-brand-ink">
            <i className="eyebrow-dot" aria-hidden="true" />
            Our services
          </span>
          <h2 className="services-title mt-7 font-display text-[clamp(2.6rem,9vw,7.5rem)] font-bold uppercase leading-[0.9] tracking-[-0.03em] text-brand-ink">
            This we <span className="font-editorial font-normal italic tracking-normal text-brand-orange">do best</span>
          </h2>

          {/* The painter — brushing the first stroke of the path below */}
          <PainterArt className="pointer-events-none absolute right-0 top-0 hidden h-64 w-52 lg:block xl:h-72 xl:w-60" />
        </header>

        <div className="services-rows relative">
          {/* The winding path (desktop) */}
          <svg
            viewBox="0 0 1200 1600"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 hidden h-full w-full md:block"
            aria-hidden="true"
          >
            <path
              className="services-path"
              d="M600,0 C830,130 370,270 610,430 C850,590 330,690 570,860 C810,1030 390,1140 630,1310 C740,1390 650,1510 600,1600"
              fill="none"
              stroke="#FF6B00"
              strokeWidth="7"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          {about.services.map((s, i) => {
            const right = i % 2 === 1;
            return (
              <div
                key={s.a + s.b}
                className={`service-row relative py-7 md:min-h-[220px] md:py-9 ${
                  right ? 'md:flex md:justify-end' : 'md:flex md:justify-start'
                }`}
              >
                <div className={`max-w-xl ${right ? 'md:pl-10 md:text-right' : 'md:pr-10'}`}>
                  {/* Two-word display label with the orange mark between */}
                  <h3 className="flex flex-wrap items-center gap-x-4 gap-y-1 font-display text-[clamp(2rem,5.5vw,4.2rem)] font-bold uppercase leading-[0.95] tracking-tight text-brand-ink md:gap-x-5">
                    <span>{s.a}</span>
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5 shrink-0 text-brand-orange md:h-7 md:w-7"
                      aria-hidden="true"
                    >
                      <path
                        d="M12 2 L14.5 9.5 L22 12 L14.5 14.5 L12 22 L9.5 14.5 L2 12 L9.5 9.5 Z"
                        fill="currentColor"
                      />
                    </svg>
                    <span>{s.b}</span>
                  </h3>
                  <p
                    className={`mt-4 inline-block rounded-2xl bg-white px-5 py-4 text-sm leading-relaxed text-brand-ink/70 shadow-[0_18px_40px_-30px_rgba(31,21,16,0.5)] ${
                      right ? 'md:ml-auto' : ''
                    }`}
                  >
                    {s.desc}
                  </p>
                </div>

                {/* Dot where the path meets this row */}
                <span
                  aria-hidden="true"
                  className={`absolute top-1/2 hidden h-3.5 w-3.5 -translate-y-1/2 rounded-full border-4 border-brand-cream bg-brand-orange md:block ${
                    right ? 'left-[46%]' : 'left-[52%]'
                  }`}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
