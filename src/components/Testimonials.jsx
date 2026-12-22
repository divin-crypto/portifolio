import { useLayoutEffect, useRef } from 'react';
import { gsap, reducedMotion } from '../lib/motion';
import { testimonials } from '../data/site';
import { SectionArc } from './Paint';

/**
 * TESTIMONIALS — two26 "apparently they like us" rhythm: an auto-running
 * marquee of quote cards with avatars.
 */
export default function Testimonials() {
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    if (reducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from('.tst-eyebrow', {
        opacity: 0,
        x: -26,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.tst-eyebrow', start: 'top 88%' },
      });
      gsap.from('.tst-title', {
        yPercent: 40,
        opacity: 0,
        duration: 1,
        ease: 'power4.out',
        scrollTrigger: { trigger: '.tst-title', start: 'top 88%' },
      });
      gsap.from('.tst-note', {
        y: 24,
        opacity: 0,
        duration: 0.8,
        delay: 0.2,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.tst-note', start: 'top 90%' },
      });

      gsap.utils.toArray('[data-float]').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 20 },
          {
            y: -20,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 1.2 },
          }
        );
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="testimonials"
      data-nav-theme="dark"
      ref={rootRef}
      className="relative overflow-hidden bg-brand-cream pb-24 pt-28 md:pb-36 md:pt-32"
    >
      {/* Dome: the dark team section above curves into the cream */}
      <SectionArc prev="#1F1510" next="#F4EDE3" className="h-16 md:h-24" />

      <div className="relative z-10 mx-auto max-w-[1680px] px-5 md:px-10">
        <header className="mb-12 flex flex-wrap items-end justify-between gap-6 md:mb-16">
          <div>
            <span className="tst-eyebrow eyebrow text-brand-ink">
              <i className="eyebrow-dot" aria-hidden="true" />
              Testimonials
            </span>
            <h2 className="tst-title mt-7 font-display text-[clamp(2.6rem,8vw,7rem)] font-bold uppercase leading-[0.9] tracking-[-0.03em] text-brand-ink">
              They said it{' '}
              <span className="font-editorial font-normal italic tracking-normal text-brand-orange">
                first
              </span>
            </h2>
          </div>
          <p className="tst-note max-w-[30ch] text-sm leading-relaxed text-brand-ink/55">
            Sample praise while the real words roll in — replace these in
            <code className="mx-1 rounded bg-brand-ink/8 px-1.5 py-0.5 text-[12px]">site.js</code>
            whenever you like.
          </p>
        </header>
      </div>

      {/* Generated vector-style high-five — praise, celebrated */}
      <div className="relative z-10 mb-2 flex justify-end px-5 md:px-10">
        <img
          src="/images/ill-highfive.png"
          alt=""
          data-float
          loading="lazy"
          decoding="async"
          className="w-40 select-none md:w-56"
        />
      </div>

      {/* Auto-running quote cards */}
      <div className="relative z-10 overflow-hidden" aria-hidden="false">
        <div className="flex w-max animate-marquee gap-5 px-5 md:gap-6" style={{ animationDuration: '58s' }}>
          {[...testimonials, ...testimonials].map((t, i) => (
            <figure
              key={`${t.name}-${i}`}
              className="flex w-[320px] shrink-0 flex-col justify-between rounded-3xl bg-white p-7 shadow-[0_30px_60px_-45px_rgba(31,21,16,0.55)] md:w-[430px] md:p-9"
            >
              <div>
                <span
                  aria-hidden="true"
                  className="block font-display text-5xl font-bold leading-none text-brand-orange"
                >
                  “
                </span>
                <blockquote className="mt-3 text-[15px] leading-relaxed text-brand-ink/80 md:text-base">
                  {t.quote}
                </blockquote>
              </div>
              <figcaption className="mt-7 flex items-center gap-4 border-t border-brand-ink/10 pt-5">
                <img
                  src={t.avatar}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-12 w-12 rounded-full object-cover"
                />
                <div>
                  <p className="text-sm font-bold uppercase tracking-[0.1em] text-brand-ink">{t.name}</p>
                  <p className="mt-0.5 text-[12px] text-brand-ink/55">{t.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
