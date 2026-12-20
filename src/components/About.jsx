import { useLayoutEffect, useRef } from 'react';
import { gsap, reducedMotion } from '../lib/motion';
import { about } from '../data/site';
import { Feather } from './Paint';

const ACCENT_LINE = about.lines.length - 1;

/**
 * WHO WE ARE — editorial statement revealed line by line on scroll,
 * with delicate feathers drifting alongside and orange paint details.
 */
export default function About() {
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    if (reducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from('.about-eyebrow', {
        opacity: 0,
        x: -26,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.about-eyebrow', start: 'top 88%' },
      });

      gsap.from('.line-inner', {
        yPercent: 118,
        duration: 1.05,
        ease: 'power4.out',
        stagger: 0.13,
        scrollTrigger: { trigger: '.about-lines', start: 'top 78%' },
      });

      gsap.from('.services li', {
        opacity: 0,
        y: 20,
        duration: 0.6,
        stagger: 0.07,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.services', start: 'top 88%' },
      });

      // Feathers drift with the scroll — no free-running loops.
      gsap.utils.toArray('.feather').forEach((f, i) => {
        gsap.fromTo(
          f,
          { yPercent: -16 - i * 7, rotation: -10 + i * 5 },
          {
            yPercent: 30 + i * 12,
            rotation: 12 - i * 4,
            ease: 'none',
            scrollTrigger: {
              trigger: '#about',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1 + i * 0.5,
            },
          }
        );
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      data-nav-theme="dark"
      ref={rootRef}
      className="relative overflow-hidden bg-brand-white py-24 md:py-40"
    >
      {/* Falling feathers */}
      <Feather
        color="#FF6B00"
        className="feather pointer-events-none absolute right-[7vw] top-[14%] h-32 w-11 opacity-80"
      />
      <Feather
        color="#0D0D0D"
        className="feather pointer-events-none absolute left-[3vw] top-[46%] hidden h-24 w-8 opacity-30 lg:block"
      />
      <Feather
        color="#FF6B00"
        className="feather pointer-events-none absolute bottom-[12%] right-[16vw] hidden h-20 w-7 opacity-60 md:block"
      />
      <Feather
        color="#FF6B00"
        className="feather pointer-events-none absolute bottom-[26%] left-[10vw] hidden h-16 w-6 opacity-40 xl:block"
      />

      {/* Small orange paint dabs */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute right-[4vw] top-[38%] hidden h-24 w-24 opacity-90 md:block"
        viewBox="0 0 120 120"
      >
        <path
          d="M62 10c16-2 30 12 32 26 2 14 18 20 16 34s-18 22-28 32-16 24-30 22-24-16-32-28S8 74 14 60s18-20 28-30 12-18 20-20Z"
          fill="#FF6B00"
          fillOpacity="0.16"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1680px] px-5 md:px-10">
        <div className="grid gap-14 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-8">
            <span className="about-eyebrow eyebrow text-brand-ink">
              <i className="eyebrow-dot" aria-hidden="true" />
              Who we are
            </span>

            <div className="about-lines mt-9 md:mt-14">
              {about.lines.map((line, i) => (
                <span key={line} className="line-mask">
                  <span
                    className={`line-inner text-[clamp(1.85rem,4.4vw,4.2rem)] leading-[1.14] tracking-[-0.02em] ${
                      i === ACCENT_LINE
                        ? 'font-editorial text-[clamp(2.2rem,5.2vw,5rem)] font-normal italic text-brand-orange'
                        : 'font-semibold text-brand-ink'
                    }`}
                  >
                    {line}
                  </span>
                </span>
              ))}
            </div>
          </div>

          <aside className="md:col-span-3 md:col-start-10 md:pt-4">
            <p className="text-[11px] uppercase tracking-[0.28em] text-brand-ink/45">Capabilities</p>
            <ul className="services mt-5">
              {about.services.map((s) => (
                <li
                  key={s}
                  className="border-b border-brand-ink/10 py-3.5 text-[13px] font-semibold uppercase tracking-[0.14em] text-brand-ink/85"
                >
                  {s}
                </li>
              ))}
            </ul>
            <p className="mt-7 max-w-[34ch] text-sm leading-relaxed text-brand-ink/55">
              Strategy, design and engineering under one roof — a small team
              obsessed with craft.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
