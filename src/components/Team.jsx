import { useLayoutEffect, useRef, useState } from 'react';
import { gsap, reducedMotion } from '../lib/motion';
import { team } from '../data/site';
import { PaintEdge } from './Paint';
import TeamProfile from './TeamProfile';

const OFFSETS = ['', 'md:mt-28', 'md:mt-12'];

/**
 * OUR TEAM — staggered portrait composition. Clicking a portrait expands
 * that person into an immersive full-screen profile (FLIP transition).
 */
export default function Team() {
  const rootRef = useRef(null);
  const thumbRefs = useRef({});
  const triggerRef = useRef(null);
  const [active, setActive] = useState(null); // { member, rect }

  useLayoutEffect(() => {
    if (reducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from('.team-heading > *', {
        y: 46,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.team-heading', start: 'top 85%' },
      });

      gsap.utils.toArray('.team-slot').forEach((slot, i) => {
        gsap.from(slot, {
          y: 90,
          opacity: 0,
          duration: 1.05,
          delay: i * 0.05,
          ease: 'power3.out',
          scrollTrigger: { trigger: slot, start: 'top 90%' },
        });
      });

      // The layered paint pour settles into place as the section arrives.
      gsap.fromTo(
        '.team-paint',
        { yPercent: 22 },
        {
          yPercent: 0,
          ease: 'none',
          scrollTrigger: { trigger: '#team', start: 'top bottom', end: 'top 60%', scrub: 0.7 },
        }
      );
    }, rootRef);
    return () => ctx.revert();
  }, []);

  const open = (member, e) => {
    const rect = thumbRefs.current[member.id]?.getBoundingClientRect();
    if (!rect) return;
    triggerRef.current = e.currentTarget;
    setActive({ member, rect });
  };

  const close = () => {
    setActive(null);
    triggerRef.current?.focus?.();
  };

  return (
    <section
      id="team"
      data-nav-theme="light"
      ref={rootRef}
      className="relative bg-brand-ink pb-24 pt-28 text-white md:pb-36 md:pt-44"
    >
      {/* Layered paint pour sitting on the boundary with WHO WE ARE:
          orange splashes up into the white section, charcoal cuts into the orange. */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-0 -translate-y-full"
        aria-hidden="true"
      >
        <div className="team-paint">
          <PaintEdge color="#FF6B00" variant="b" className="block h-16 w-full md:h-24" />
          <PaintEdge
            color="#0D0D0D"
            variant="a"
            className="-mt-10 block h-10 w-full md:-mt-[60px] md:h-[60px]"
          />
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-[1680px] px-5 md:px-10">
        <header className="team-heading mb-14 md:mb-24">
          <div className="mb-5 flex items-baseline justify-between">
            <span className="eyebrow text-white">
              <i className="eyebrow-dot" aria-hidden="true" />
              The people
            </span>
            <span className="text-[11px] uppercase tracking-[0.25em] text-white/40">
              ({String(team.length).padStart(2, '0')} members)
            </span>
          </div>
          <h2
            className="font-display text-[clamp(3.4rem,13vw,13rem)] font-black uppercase leading-[0.85] tracking-[-0.04em]"
            style={{ fontStretch: '125%' }}
          >
            Our{' '}
            <span className="font-editorial text-[clamp(3rem,11vw,10rem)] font-normal italic tracking-normal text-brand-orange">
              team
            </span>
          </h2>
        </header>

        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 md:grid-cols-3 md:gap-8 lg:gap-12">
          {team.map((member, i) => (
            <div key={member.id} className={`team-slot ${OFFSETS[i] ?? ''}`}>
              <button
                type="button"
                onClick={(e) => open(member, e)}
                data-cursor-label="Open"
                className="group block w-full text-left"
                aria-label={`Open profile of ${member.name}, ${member.role}`}
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-white/5">
                  <img
                    ref={(el) => {
                      thumbRefs.current[member.id] = el;
                    }}
                    src={member.image}
                    alt={member.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover grayscale transition-all duration-[900ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.05] group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/80 via-brand-ink/0 to-brand-ink/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                  {/* Orange splash on hover */}
                  <svg
                    viewBox="0 0 120 120"
                    aria-hidden="true"
                    className="absolute -right-4 -top-4 h-24 w-24 scale-50 opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100"
                  >
                    <path
                      d="M60 8c14-3 26 8 30 20 4 12 20 14 20 28s-14 20-20 30c-6 10-8 24-22 26s-24-8-32-16S18 78 12 66 4 40 14 30s20-6 30-10 10-9 16-12Z"
                      fill="#FF6B00"
                    />
                  </svg>

                  <span className="absolute bottom-4 left-4 translate-y-2 text-[10px] font-bold uppercase tracking-[0.24em] text-brand-orange opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    View profile
                  </span>
                </div>

                <div className="mt-4 flex items-baseline justify-between gap-3">
                  <span className="font-display text-xl font-black uppercase tracking-tight md:text-2xl">
                    {member.name}
                  </span>
                  <span className="shrink-0 text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-orange">
                    {member.role}
                  </span>
                </div>
              </button>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-start gap-5 border-t border-white/10 pt-8 md:mt-24 md:flex-row md:items-center md:justify-between">
          <p className="max-w-lg font-editorial text-xl italic text-white/70 md:text-2xl">
            Small by design, senior by default — you work directly with the
            people who make the work.
          </p>
          <a
            href="#contact"
            className="group inline-flex items-center gap-3 border border-white/30 px-7 py-4 text-xs font-bold uppercase tracking-[0.24em] transition-colors duration-300 hover:border-brand-orange hover:bg-brand-orange hover:text-white"
          >
            Work with us
            <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
          </a>
        </div>
      </div>

      {active && (
        <TeamProfile
          member={active.member}
          originRect={active.rect}
          onClose={close}
        />
      )}
    </section>
  );
}
