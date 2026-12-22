import { Link } from 'react-router-dom';
import { useLayoutEffect, useRef } from 'react';
import { gsap, reducedMotion } from '../lib/motion';
import { contact, team, brand } from '../data/site';
import { SparkleArt } from '../components/VectorArt';
import { EnvelopePersonArt } from '../components/PeopleArt';

const ICONS = {
  x: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.451-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117l11.966 15.644Z',
  facebook:
    'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z',
};

function SocialIcon({ icon }) {
  if (icon === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
        <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="4.4" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="17.6" cy="6.4" r="1.3" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
      <path d={ICONS[icon]} />
    </svg>
  );
}

/** Contact page — the panel from the first sketch: email, follow us, team. */
export default function Contact() {
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    if (reducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from('.contact-reveal', {
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.contact-inner', start: 'top 78%' },
      });
      gsap.fromTo(
        '.contact-blob',
        { scale: 0.6, rotation: -12 },
        {
          scale: 1,
          rotation: 6,
          ease: 'none',
          scrollTrigger: { trigger: '#contact', start: 'top bottom', end: 'bottom top', scrub: 1.2 },
        }
      );

      gsap.utils.toArray('[data-float]').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 18 },
          {
            y: -18,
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
      id="contact"
      data-nav-theme="light"
      ref={rootRef}
      className="relative overflow-hidden bg-brand-orange py-28 text-white md:py-44"
    >
      <SparkleArt
        color="#FFFFFF"
        className="contact-blob pointer-events-none absolute right-[10vw] top-[12%] h-14 w-14 opacity-80"
      />
      <div className="contact-blob pointer-events-none absolute -right-[8vw] top-[18%] h-[26vw] w-[26vw] max-h-[320px] max-w-[320px] rounded-full bg-white opacity-[0.12]" />
      <div className="contact-blob pointer-events-none absolute -left-[6vw] bottom-[8%] h-[20vw] w-[20vw] max-h-[260px] max-w-[260px] rounded-full bg-brand-deep opacity-50" />

      <div className="contact-inner relative z-10 mx-auto max-w-[1680px] px-5 md:px-10">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            {/* Generated vector-style gilded letter — hand-laid mark of the studio */}
            <img
              src="/images/ill-gilded.png"
              alt=""
              data-float
              loading="lazy"
              decoding="async"
              className="mb-7 block w-16 select-none md:w-20"
            />
            <span className="contact-reveal eyebrow text-white">
              <i className="eyebrow-dot" style={{ background: '#FFFFFF' }} aria-hidden="true" />
              Get in touch
            </span>

            <h1
              className="contact-reveal mt-7 font-display text-[clamp(2.8rem,8.5vw,7rem)] font-black uppercase leading-[0.9] tracking-[-0.035em]"
              style={{ fontStretch: '125%' }}
            >
              Let’s create something{' '}
              <span className="font-editorial text-[clamp(3rem,9vw,7.5rem)] font-normal normal-case italic tracking-normal">
                remembered.
              </span>
            </h1>

            {/* The claim — who can build your site? Us, first. */}
            <p className="contact-reveal mt-8 max-w-[44ch] text-lg leading-snug text-white/85 md:text-2xl">
              Who can build your site?{' '}
              <span className="font-semibold text-white">We’re the first answer</span> —
              anywhere in the world.
            </p>

            {/* Prominent email with white paint swipe on hover */}
            <div className="contact-reveal mt-12 md:mt-16">
              <p className="mb-3 text-[11px] uppercase tracking-[0.3em] text-white/70">
                Drop us a line
              </p>
              <a
                href={`mailto:${contact.email}`}
                className="group relative inline-block max-w-full"
                data-cursor-label="Email"
              >
                <span
                  aria-hidden="true"
                  className="swipe-paint absolute -inset-x-4 -inset-y-2 z-0 block bg-white"
                />
                <span className="relative z-10 block break-all font-display text-[clamp(1.6rem,6vw,4.5rem)] font-black leading-none tracking-tight transition-colors duration-300 group-hover:text-brand-ink">
                  {contact.email}
                </span>
              </a>
            </div>

            <div className="contact-reveal mt-14 border-t border-white/25 pt-8">
              <p className="text-[11px] uppercase tracking-[0.3em] text-white/70">Follow us</p>
              <div className="mt-5 flex items-center gap-4">
                {contact.socials.map((s) => {
                  const inner = <SocialIcon icon={s.icon} />;
                  const cls =
                    'flex h-12 w-12 items-center justify-center border border-white/40 transition-all duration-300 hover:border-white hover:bg-white hover:text-brand-orange';
                  return s.url ? (
                    <a
                      key={s.name}
                      href={s.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={`${s.name} (opens in a new tab)`}
                      className={cls}
                    >
                      {inner}
                    </a>
                  ) : (
                    <span
                      key={s.name}
                      className={`${cls} cursor-default opacity-45`}
                      title={`${s.name} — link coming soon`}
                      aria-disabled="true"
                    >
                      {inner}
                      <span className="sr-only">{s.name} (link coming soon)</span>
                    </span>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right column — vector art, team, studio */}
          <div className="lg:col-span-4 lg:col-start-9">
            <div className="contact-reveal mx-auto max-w-[300px] lg:mx-0">
              <EnvelopePersonArt className="h-auto w-full" />
            </div>

            <div className="contact-reveal mt-10">
              <p className="text-[11px] uppercase tracking-[0.3em] text-white/70">Talk to a human</p>
              <ul className="mt-5 space-y-3">
                {team.map((m) => (
                  <li key={m.id} className="flex items-baseline justify-between gap-4 border-b border-white/20 pb-3">
                    <Link to="/" className="link-underline text-base font-semibold">
                      {m.name}
                    </Link>
                    <span className="text-sm text-white/70">{m.role}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="contact-reveal mt-10">
              <p className="text-[11px] uppercase tracking-[0.3em] text-white/70">Studio</p>
              <p className="mt-4 text-base font-semibold leading-relaxed">{contact.location}</p>
              <a href={`mailto:${contact.email}`} className="link-underline mt-3 inline-block text-base">
                {contact.email}
              </a>
              <p className="mt-6 text-[11px] uppercase tracking-[0.26em] text-white/50">
                {brand.name} — {brand.tagline}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
