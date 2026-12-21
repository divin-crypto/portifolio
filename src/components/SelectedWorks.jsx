import { Link } from 'react-router-dom';
import { useLayoutEffect, useRef } from 'react';
import { gsap, reducedMotion } from '../lib/motion';
import { projects } from '../data/site';
import WorkCard from './WorkCard';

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
        <header className="work-heading mb-14 md:mb-28">
          <div className="mb-5 flex items-baseline justify-between">
            <span className="eyebrow text-brand-ink">
              <i className="eyebrow-dot" aria-hidden="true" />
              Featured projects
            </span>
            <span className="text-[11px] uppercase tracking-[0.25em] text-brand-ink/45">
              Kind of proud
            </span>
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

        <div className="mt-16 flex justify-center md:mt-24">
          <Link
            to="/work"
            data-cursor-label="All"
            className="group inline-flex items-center gap-3 border border-brand-ink/25 px-8 py-4 text-xs font-bold uppercase tracking-[0.24em] text-brand-ink transition-colors duration-300 hover:border-brand-orange hover:bg-brand-orange hover:text-white"
          >
            See all projects
            <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
