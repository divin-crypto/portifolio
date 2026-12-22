import { Link } from 'react-router-dom';
import { useLayoutEffect, useRef } from 'react';
import { gsap, reducedMotion } from '../lib/motion';
import { projects, keepGoing } from '../data/site';
import WorkCard from './WorkCard';
import { CarriersArt, FingerArt } from './PeopleArt';

/** Home preview of the portfolio — first three projects + see-all link. */
export default function SelectedWorks() {
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    if (reducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from('.work-heading > *', {
        y: 40,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.work-heading', start: 'top 85%' },
      });

      gsap.from('.keep-going', {
        y: 44,
        opacity: 0,
        duration: 0.95,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.keep-going', start: 'top 88%' },
      });

      gsap.from('.work-pitch', {
        y: 30,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.work-pitch', start: 'top 90%' },
      });

      gsap.fromTo(
        '.work-paint-a',
        { clipPath: 'inset(0 100% 0 0)' },
        {
          clipPath: 'inset(0 0% 0 0)',
          ease: 'none',
          scrollTrigger: { trigger: '.work-heading', start: 'top 88%', end: 'top 30%', scrub: 0.6 },
        }
      );

      gsap.utils.toArray('.work-card').forEach((card) => {
        gsap.from(card, {
          y: 80,
          opacity: 0,
          duration: 1.05,
          ease: 'power3.out',
          scrollTrigger: { trigger: card, start: 'top 90%' },
        });
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  const featured = projects.slice(0, 3);

  return (
    <section
      id="work"
      data-nav-theme="dark"
      ref={rootRef}
      className="relative overflow-hidden bg-brand-cream pb-24 pt-16 md:pb-40 md:pt-24"
    >
      <div className="relative z-10 mx-auto max-w-[1680px] px-5 md:px-10">
        <header className="work-heading relative mb-14 md:mb-28">
          {/* Two people carrying the brand — hand-drawn, held up beside the work */}
          <CarriersArt className="pointer-events-none absolute bottom-2 right-0 hidden h-40 w-[19rem] xl:block xl:h-48 xl:w-[23rem]" />

          <div className="mb-5 flex items-baseline justify-between">
            <span className="eyebrow text-brand-ink">
              <i className="eyebrow-dot" aria-hidden="true" />
              Featured projects
            </span>
            <span className="text-[11px] uppercase tracking-[0.25em] text-brand-ink/45">
              Kind of proud
            </span>
          </div>

          {/* The pitch — study of Webflow branding studios: say what you see, then claim it.
              The finger points straight at the claim. */}
          <div className="mb-10 flex items-start gap-5 md:mb-14">
            <FingerArt className="mt-1 hidden h-14 w-16 shrink-0 -rotate-6 sm:block lg:h-16 lg:w-20" />
            <p className="work-pitch max-w-[34ch] font-display text-[clamp(1.25rem,2.6vw,2rem)] font-bold uppercase leading-[1.1] tracking-tight text-brand-ink">
              Like what you see?{' '}
              <span className="font-editorial font-normal italic tracking-normal text-brand-orange">
                We make things like this.
              </span>
            </p>
          </div>

          <div className="relative inline-block">
            <div
              className="work-paint-a pointer-events-none absolute -inset-x-[6%] bottom-[6%] top-[14%] z-0"
              aria-hidden="true"
            >
              <svg viewBox="0 0 1000 300" preserveAspectRatio="none" className="h-full w-full">
                <path
                  d="M28,168 C70,96 156,214 252,138 C322,84 386,196 478,132 C556,78 618,192 712,128 C790,76 852,182 948,116 C978,96 996,132 982,162 C950,230 858,206 776,238 C676,276 588,220 490,252 C392,284 302,236 204,262 C132,281 58,254 36,226 C20,206 14,192 28,168 Z"
                  fill="#FF6B00"
                />
              </svg>
            </div>
            <h2
              className="relative z-10 font-display text-[clamp(4.5rem,17vw,18rem)] font-black uppercase leading-[0.82] tracking-[-0.04em] text-brand-ink"
              style={{ fontStretch: '125%' }}
            >
              Work
            </h2>
          </div>
        </header>

        <div className="work-grid grid grid-cols-1 gap-x-6 gap-y-14 md:grid-cols-12 md:gap-y-24">
          {featured.map((project, i) => (
            <WorkCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* two26-style closing statement + pill */}
        <div className="mt-16 flex flex-col items-center gap-9 text-center md:mt-28">
          <p className="keep-going max-w-[17ch] font-display text-[clamp(1.9rem,5vw,4rem)] font-bold uppercase leading-[1.02] tracking-tight text-brand-orange">
            {keepGoing}
          </p>
          <Link
            to="/work"
            data-cursor-label="All"
            className="group inline-flex items-center gap-3 rounded-full bg-brand-ink px-9 py-4 text-xs font-bold uppercase tracking-[0.24em] text-white transition-all duration-300 hover:scale-105 hover:bg-brand-orange"
          >
            See all projects
            <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
