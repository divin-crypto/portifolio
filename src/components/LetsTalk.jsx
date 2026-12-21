import { Link } from 'react-router-dom';
import { useLayoutEffect, useRef } from 'react';
import { gsap, reducedMotion } from '../lib/motion';
import { contact, brand } from '../data/site';
import { ArrowArt, SparkleArt } from './VectorArt';
import { MegaphoneArt } from './PeopleArt';
import { SectionArc } from './Paint';

/** Home closing CTA — espresso panel with hand-drawn vector art. */
export default function LetsTalk() {
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    if (reducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from('.talk-reveal', {
        y: 56,
        opacity: 0,
        duration: 0.95,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.talk-inner', start: 'top 78%' },
      });
      gsap.fromTo(
        '.talk-art',
        { y: 40, rotation: -6 },
        {
          y: -20,
          rotation: 4,
          ease: 'none',
          scrollTrigger: { trigger: '#lets-talk', start: 'top bottom', end: 'bottom top', scrub: 1 },
        }
      );
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="lets-talk"
      data-nav-theme="light"
      ref={rootRef}
      className="relative overflow-hidden bg-brand-ink pb-24 pt-28 text-white md:pb-40 md:pt-40"
    >
      {/* Dome: the section above curves into the closing CTA.
          Invisible when the section above is already dark — shows as a
          smooth cream→ink curve on pages that arrive from the light. */}
      <SectionArc prev="#F4EDE3" next="#1F1510" className="h-16 md:h-24" />
      <SparkleArt className="talk-art pointer-events-none absolute left-[8vw] top-[14%] h-16 w-16 opacity-80" />
      <ArrowArt className="talk-art pointer-events-none absolute right-[7vw] top-[20%] hidden h-28 w-40 opacity-90 lg:block" />
      {/* The megaphone — the CTA, amplified (white line-work for the dark panel) */}
      <MegaphoneArt className="talk-art pointer-events-none absolute bottom-[6%] right-[4vw] hidden h-56 w-56 xl:block" />

      <div className="talk-inner relative z-10 mx-auto max-w-[1680px] px-5 text-center md:px-10">
        <span className="talk-reveal eyebrow justify-center text-white/60">
          <i className="eyebrow-dot" aria-hidden="true" />
          Say hello
        </span>

        <h2
          className="talk-reveal mx-auto mt-7 max-w-[14ch] font-display text-[clamp(3rem,10vw,8.5rem)] font-black uppercase leading-[0.88] tracking-[-0.035em]"
          style={{ fontStretch: '125%' }}
        >
          Let’s{' '}
          <span className="font-editorial font-normal italic tracking-normal text-brand-orange">
            talk
          </span>
        </h2>

        <p className="talk-reveal mx-auto mt-7 max-w-[44ch] text-[15px] leading-relaxed text-white/70 md:text-base">
          Seen enough? We make things like this — for you too. Send the brief and
          we&apos;ll show you what it could look like.
        </p>

        <div className="talk-reveal mt-10 flex flex-col items-center gap-6">
          <a
            href={`mailto:${contact.email}`}
            data-cursor-label="Email"
            className="group relative inline-block"
          >
            <span
              aria-hidden="true"
              className="swipe-paint absolute -inset-x-4 -inset-y-2 z-0 block bg-brand-orange"
            />
            <span className="relative z-10 block break-all font-display text-[clamp(1.4rem,5vw,3.6rem)] font-black leading-none tracking-tight transition-colors duration-300 group-hover:text-white">
              {contact.email}
            </span>
          </a>

          <Link
            to="/contact"
            data-cursor-label="Open"
            className="group inline-flex items-center gap-3 bg-brand-orange px-8 py-4 text-xs font-bold uppercase tracking-[0.24em] text-white transition-colors duration-300 hover:bg-white hover:text-brand-ink"
          >
            Start a project
            <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
          </Link>
        </div>

        <p className="talk-reveal mt-10 text-[11px] uppercase tracking-[0.3em] text-white/40">
          {brand.tagline} — {contact.location}
        </p>
      </div>
    </section>
  );
}
