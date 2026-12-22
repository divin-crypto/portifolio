import { useLayoutEffect, useRef } from 'react';
import { gsap, reducedMotion } from '../lib/motion';
import { about } from '../data/site';
import { SectionArc } from './Paint';
import { SparkleArt } from './VectorArt';

const SHOTS = [
  '/images/about-1.jpg',
  '/images/about-2.jpg',
  '/images/about-3.jpg',
  '/images/about-4.jpg',
];

/**
 * WHO WE ARE — two26 "a bit about us" style: the statement lights up
 * word by word as you scroll, so you read it at the pace of your scroll.
 */
export default function About() {
  const rootRef = useRef(null);
  const words = about.statement.split(' ');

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

      // Scroll-read: words brighten one after another with the scroll.
      gsap.fromTo(
        '.about-statement .word',
        { opacity: 0.14 },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.35,
          scrollTrigger: {
            trigger: '.about-statement',
            start: 'top 80%',
            end: 'bottom 55%',
            scrub: 0.4,
          },
        }
      );

      // Marker underline beneath the statement draws with the scroll.
      gsap.fromTo(
        '.about-underline path',
        { strokeDashoffset: 600 },
        {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: '.about-statement',
            start: 'top 55%',
            end: 'bottom 50%',
            scrub: 0.5,
          },
        }
      );

      gsap.from('.services li', {
        opacity: 0,
        y: 20,
        duration: 0.6,
        stagger: 0.07,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.services', start: 'top 88%' },
      });

      // The waving figure drifts gently with the scroll.
      gsap.utils.toArray('[data-float]').forEach((el, i) => {
        gsap.fromTo(
          el,
          { y: 18 + i * 6 },
          {
            y: -18 - i * 6,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 1.1 },
          }
        );
      });

      // Sparkles drift with the scroll — no free-running loops.
      gsap.utils.toArray('.about-spark').forEach((f, i) => {
        gsap.fromTo(
          f,
          { yPercent: -14 - i * 6, rotation: -10 + i * 6 },
          {
            yPercent: 26 + i * 10,
            rotation: 12 - i * 4,
            ease: 'none',
            scrollTrigger: {
              trigger: '#about',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1 + i * 0.4,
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
      className="relative overflow-hidden bg-brand-cream pb-24 pt-28 md:pb-40 md:pt-32"
    >
      {/* Dome: the orange marquee above curves into the cream page */}
      <SectionArc prev="#FF6B00" next="#F4EDE3" className="h-16 md:h-24" />

      {/* Purposeful vector marks */}
      <SparkleArt
        color="#FF6B00"
        className="about-spark pointer-events-none absolute right-[7vw] top-[14%] h-12 w-12 opacity-90"
      />
      <SparkleArt
        color="#1F1510"
        className="about-spark pointer-events-none absolute bottom-[18%] left-[5vw] hidden h-8 w-8 opacity-30 lg:block"
      />
      <SparkleArt
        color="#FF6B00"
        className="about-spark pointer-events-none absolute bottom-[30%] right-[14vw] hidden h-6 w-6 opacity-60 md:block"
      />

      <div className="relative z-10 mx-auto max-w-[1680px] px-5 md:px-10">
        <div className="grid gap-14 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-8">
            <span className="about-eyebrow eyebrow text-brand-ink">
              <i className="eyebrow-dot" aria-hidden="true" />
              Who we are
            </span>

            <p
              className="about-statement mt-9 text-[clamp(1.7rem,4.2vw,4rem)] font-semibold leading-[1.22] tracking-[-0.02em] text-brand-ink md:mt-14"
              aria-label={about.statement}
            >
              {words.map((w, i) => {
                const last = i === words.length - 1;
                return (
                  <span
                    key={`${w}-${i}`}
                    aria-hidden="true"
                    className={`word ${last ? 'font-editorial text-[1.15em] font-normal italic text-brand-orange' : ''}`}
                  >
                    {w}{' '}
                  </span>
                );
              })}
            </p>

            {/* Marker underline under the statement */}
            <svg
              className="about-underline mt-6 h-6 w-[min(100%,520px)] overflow-visible"
              viewBox="0 0 600 24"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M6,16 C120,6 260,20 380,10 C470,3 540,14 594,8"
                fill="none"
                stroke="#FF6B00"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray="600"
              />
            </svg>
          </div>

          <aside className="md:col-span-3 md:col-start-10 md:pt-4">
            <p className="text-[11px] uppercase tracking-[0.28em] text-brand-ink/45">Capabilities</p>
            <ul className="services mt-5">
              {about.services.map((s) => (
                <li
                  key={s.a + s.b}
                  className="border-b border-brand-ink/10 py-3.5 text-[13px] font-semibold uppercase tracking-[0.14em] text-brand-ink/85"
                >
                  {s.a} {s.b}
                </li>
              ))}
            </ul>
            <p className="mt-7 max-w-[34ch] text-sm leading-relaxed text-brand-ink/55">
              Strategy, design and engineering under one roof — a small team
              allergic to generic.
            </p>

            {/* Generated vector-style figure — the studio waving hello */}
            <img
              src="/images/ill-woman.png"
              alt=""
              data-float
              loading="lazy"
              decoding="async"
              className="mt-10 hidden w-40 select-none md:block md:w-44"
            />
          </aside>
        </div>
      </div>

      {/* two26-style image marquee — studio shots sliding past */}
      <div className="about-marquee relative z-10 mt-16 overflow-hidden md:mt-24" aria-hidden="true">
        <div className="flex w-max animate-marquee gap-4 md:gap-6" style={{ animationDuration: '52s' }}>
          {[...SHOTS, ...SHOTS].map((src, i) => (
            <div
              key={`${src}-${i}`}
              className="h-36 w-28 shrink-0 overflow-hidden bg-brand-ink/5 md:h-52 md:w-44"
            >
              <img
                src={src}
                alt=""
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover grayscale-[0.25] transition-all duration-700 hover:grayscale-0"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
