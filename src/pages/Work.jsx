import { Link } from 'react-router-dom';
import { useLayoutEffect, useRef } from 'react';
import { gsap, reducedMotion } from '../lib/motion';
import { projects } from '../data/site';
import WorkCard from '../components/WorkCard';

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
        <header className="work-intro mb-14 md:mb-24">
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
