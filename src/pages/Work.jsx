import { Link } from 'react-router-dom';
import { useLayoutEffect, useRef } from 'react';
import { gsap, reducedMotion } from '../lib/motion';
import { projects } from '../data/site';
import WorkCard from '../components/WorkCard';
import { GildedLetterArt } from '../components/PeopleArt';

/** Work index — every project, editorial rows, hover video previews. */
export default function Work() {
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    if (reducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from('.work-intro > *', {
        y: 46,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.work-intro', start: 'top 80%' },
      });

      // The gilded seal turns slowly with the scroll.
      gsap.to('.work-seal', {
        rotation: 360,
        ease: 'none',
        scrollTrigger: {
          trigger: '.work-intro',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.4,
        },
      });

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

      gsap.utils.toArray('.work-card').forEach((card) => {
        gsap.from(card, {
          y: 90,
          opacity: 0,
          duration: 1.05,
          ease: 'power3.out',
          scrollTrigger: { trigger: card, start: 'top 90%' },
        });
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      data-nav-theme="dark"
      ref={rootRef}
      className="relative overflow-hidden bg-brand-cream pb-24 pt-32 md:pb-40 md:pt-44"
    >
      <div className="mx-auto max-w-[1680px] px-5 md:px-10">
        <header className="work-intro relative mb-14 md:mb-24">
          {/* Hand-gilded letter — a maker's mark above the work */}
          <GildedLetterArt className="work-seal mb-7 block h-16 w-16 md:h-20 md:w-20" />

          {/* Hand-authored line cat (two26's mascot energy, our own drawing) */}
          <svg
            viewBox="0 0 220 140"
            className="pointer-events-none absolute right-0 top-2 hidden h-28 w-44 -scale-x-100 lg:block xl:h-32 xl:w-52"
            fill="none"
            stroke="#1F1510"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            {/* body + head */}
            <path d="M40,70 C34,50 48,34 76,32 C104,30 132,38 152,52 C162,44 176,42 184,50 C192,58 190,70 180,74 C172,77 164,74 160,68" />
            {/* ears */}
            <path d="M168,46 L166,32 L178,42" />
            <path d="M182,44 L188,32 L190,46" />
            {/* tail */}
            <path d="M40,70 C26,66 18,50 26,36 C30,28 40,26 44,34" />
            {/* legs */}
            <path d="M70,96 L66,124" />
            <path d="M88,98 L92,126" />
            <path d="M130,94 L126,126" />
            <path d="M150,90 L156,124" />
            {/* belly */}
            <path d="M70,96 C90,104 118,102 130,94" />
            {/* paws */}
            <path d="M62,124 h10 M88,126 h10 M122,126 h10 M152,124 h10" />
            {/* face */}
            <circle cx="176" cy="58" r="2.5" fill="#1F1510" stroke="none" />
            <path d="M188,62 l5,2" />
            <path d="M192,56 h13 M193,64 h12" strokeWidth="3" />
            {/* collar */}
            <path d="M158,64 C163,69 168,72 174,73" stroke="#FF6B00" strokeWidth="5" />
          </svg>

          <div className="mb-5 flex items-baseline justify-between">
            <span className="eyebrow text-brand-ink">
              <i className="eyebrow-dot" aria-hidden="true" />
              Selected works
            </span>
            <span className="text-[11px] uppercase tracking-[0.25em] text-brand-ink/45">
              Just a few — kind of proud
            </span>
          </div>
          <h1
            className="font-display text-[clamp(4rem,15vw,13rem)] font-black uppercase leading-[0.84] tracking-[-0.04em] text-brand-ink"
            style={{ fontStretch: '125%' }}
          >
            The{' '}
            <span className="font-editorial font-normal italic tracking-normal text-brand-orange">
              work
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-brand-ink/60 md:text-lg">
            Branding, web and motion for people who refuse to blend in. Hover a
            project to watch it move — click to read the story.
          </p>
        </header>

        <div className="work-grid grid grid-cols-1 gap-x-6 gap-y-16 md:grid-cols-12 md:gap-y-28">
          {projects.map((project, i) => (
            <WorkCard key={project.id} project={project} index={i} />
          ))}
        </div>

        <div className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-brand-ink/10 pt-8 md:mt-28 md:flex-row md:items-center">
          <p className="max-w-md font-editorial text-2xl italic leading-snug text-brand-ink md:text-3xl">
            Have a project in mind? Let’s make something people remember.
          </p>

          {/* Generated vector-style boy — the idea, pointing up */}
          <img
            src="/images/ill-boy.png"
            alt=""
            data-float
            loading="lazy"
            decoding="async"
            className="hidden h-32 w-auto select-none md:block xl:h-40"
          />

          <Link
            to="/contact"
            data-cursor-label="Talk"
            className="group inline-flex items-center gap-3 bg-brand-ink px-7 py-4 text-xs font-bold uppercase tracking-[0.24em] text-white transition-colors duration-300 hover:bg-brand-orange"
          >
            Start a project
            <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
