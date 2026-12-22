import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap, reducedMotion } from '../lib/motion';
import { faq } from '../data/site';

/**
 * FAQ — two26 "things you might ask" pattern: big questions, one open at a
 * time, smooth height animation, staggered scroll reveal.
 */
export default function Faq() {
  const rootRef = useRef(null);
  const [open, setOpen] = useState(0);

  // FAQPage structured data — straight from the copy above so search results
  // and AI answers (GEO) quote the same words the page shows.
  useEffect(() => {
    const el = document.createElement('script');
    el.type = 'application/ld+json';
    el.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faq.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    });
    document.head.appendChild(el);
    return () => el.remove();
  }, []);

  useLayoutEffect(() => {
    if (reducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from('.faq-eyebrow', {
        opacity: 0,
        x: -26,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.faq-eyebrow', start: 'top 88%' },
      });
      gsap.from('.faq-title', {
        yPercent: 40,
        opacity: 0,
        duration: 1,
        ease: 'power4.out',
        scrollTrigger: { trigger: '.faq-title', start: 'top 88%' },
      });
      gsap.from('.faq-item', {
        y: 36,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.faq-list', start: 'top 85%' },
      });

      gsap.utils.toArray('[data-float]').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 18 },
          {
            y: -18,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 1.3 },
          }
        );
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="faq"
      data-nav-theme="dark"
      ref={rootRef}
      className="relative overflow-hidden bg-brand-cream pb-24 pt-16 md:pb-40 md:pt-24"
    >
      <div className="mx-auto max-w-[1680px] px-5 md:px-10">
        <div className="grid gap-10 md:grid-cols-12">
          <header className="md:col-span-4">
            <span className="faq-eyebrow eyebrow text-brand-ink">
              <i className="eyebrow-dot" aria-hidden="true" />
              FAQ
            </span>
            <h2 className="faq-title mt-7 font-display text-[clamp(2.4rem,6vw,4.8rem)] font-bold uppercase leading-[0.92] tracking-[-0.03em] text-brand-ink">
              Stuff people{' '}
              <span className="font-editorial font-normal italic tracking-normal text-brand-orange">
                ask us
              </span>
            </h2>
            <p className="mt-6 max-w-[30ch] text-sm leading-relaxed text-brand-ink/55">
              Straight answers. If yours isn’t here, the inbox is always open.
            </p>

            {/* Generated vector-style finger — pointing at the questions */}
            <img
              src="/images/ill-finger.png"
              alt=""
              data-float
              loading="lazy"
              decoding="async"
              className="mt-9 hidden w-36 select-none md:block md:w-44"
            />
          </header>

          <div className="faq-list md:col-span-7 md:col-start-6">
            {faq.map((item, i) => {
              const isOpen = open === i;
              return (
                <div key={item.q} className="faq-item border-b border-brand-ink/15">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    className="group flex w-full items-start justify-between gap-6 py-6 text-left"
                  >
                    <span
                      className={`font-display text-lg font-bold leading-snug tracking-tight transition-colors duration-300 md:text-2xl ${
                        isOpen ? 'text-brand-orange' : 'text-brand-ink group-hover:text-brand-orange'
                      }`}
                    >
                      {item.q}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-brand-ink/25 text-lg leading-none transition-all duration-500 ${
                        isOpen ? 'rotate-45 border-brand-orange bg-brand-orange text-white' : 'text-brand-ink'
                      }`}
                    >
                      +
                    </span>
                  </button>
                  {/* Smooth height animation via grid-rows trick */}
                  <div
                    className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
                      isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-[62ch] pb-7 pr-12 text-[15px] leading-relaxed text-brand-ink/65">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
