import { useLayoutEffect, useRef, useState, useCallback } from 'react';
import { gsap, reducedMotion } from '../lib/motion';
import { projects } from '../data/site';
import { PaintEdge, PaintSwath } from './Paint';
import ProjectModal from './ProjectModal';

/* Artistic, non-uniform composition — different sizes, ratios and offsets. */
const LAYOUT = [
  { col: 'md:col-span-7 md:col-start-1', aspect: 'aspect-[4/3]', mobile: '' },
  { col: 'md:col-span-4 md:col-start-9 md:mt-32', aspect: 'aspect-[3/4]', mobile: 'max-md:ml-auto max-md:w-[88%]' },
  { col: 'md:col-span-4 md:col-start-2', aspect: 'aspect-[3/4]', mobile: '' },
  { col: 'md:col-span-6 md:col-start-7 md:mt-24', aspect: 'aspect-[16/10]', mobile: 'max-md:ml-auto max-md:w-[92%]' },
  { col: 'md:col-span-5 md:col-start-1 md:mt-10', aspect: 'aspect-[4/5]', mobile: '' },
  { col: 'md:col-span-4 md:col-start-8 md:mt-28', aspect: 'aspect-square', mobile: 'max-md:ml-auto max-md:w-[85%]' },
];

function WorkCard({ project, index, layout, onOpen }) {
  return (
    <article className={`work-card ${layout.col}`}>
      <button
        type="button"
        onClick={onOpen}
        data-cursor-label="View"
        className={`group block w-full text-left ${layout.mobile}`}
        aria-label={`Open project details: ${project.title}`}
      >
        <div className={`relative overflow-hidden bg-brand-paper ${layout.aspect}`}>
          <img
            src={project.image}
            alt={project.alt}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover grayscale-[0.18] transition-all duration-[900ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.06] group-hover:grayscale-0"
          />
          <div className="absolute inset-0 bg-brand-ink/0 transition-colors duration-500 group-hover:bg-brand-ink/10" />
          <span className="absolute left-4 top-4 bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-ink opacity-0 transition-all duration-500 group-hover:opacity-100">
            View case
          </span>
        </div>

        <div className="mt-4 flex items-start justify-between gap-5">
          <div className="min-w-0">
            <span className="text-[11px] font-bold tabular-nums tracking-[0.2em] text-brand-orange">
              {String(index + 1).padStart(2, '0')}
            </span>
            <h3 className="sr-only">{project.title}</h3>
            <span className="relative mt-1 inline-block font-display text-2xl font-black uppercase leading-none tracking-tight md:text-4xl">
              <span className="transition-colors duration-300 group-hover:text-brand-orange">
                {project.title}
              </span>
              <svg
                className="paint-underline absolute -bottom-1.5 left-0 h-3 w-full"
                viewBox="0 0 300 12"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M3,8 C64,2 122,10 184,5 C232,1.5 268,8 297,4"
                  stroke="#FF6B00"
                  strokeWidth="6"
                  fill="none"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <p className="mt-2 text-sm text-brand-ink/60">{project.category}</p>
          </div>
          <span className="shrink-0 text-sm tabular-nums text-brand-ink/40">{project.year}</span>
        </div>
      </button>
    </article>
  );
}

export default function Work() {
  const rootRef = useRef(null);
  const [active, setActive] = useState(null); // { project, index, origin }
  const triggerRef = useRef(null);

  // Scroll-driven paint sweeps + card reveals.
  useLayoutEffect(() => {
    if (reducedMotion()) return;
    const ctx = gsap.context(() => {
      // Paint stroke draws itself behind the heading as you arrive.
      gsap.fromTo(
        '.work-paint-a',
        { clipPath: 'inset(0 100% 0 0)' },
        {
          clipPath: 'inset(0 0% 0 0)',
          ease: 'none',
          scrollTrigger: { trigger: '.work-heading', start: 'top 88%', end: 'top 30%', scrub: 0.6 },
        }
      );

      // Long swath sweeps across the page as the portfolio is explored.
      gsap.fromTo(
        '.work-paint-b',
        { clipPath: 'inset(0 100% 0 0)', xPercent: -3 },
        {
          clipPath: 'inset(0 0% 0 0)',
          xPercent: 3,
          ease: 'none',
          scrollTrigger: { trigger: '.work-grid', start: 'top 85%', end: 'bottom 55%', scrub: 0.8 },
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

      gsap.from('.work-heading > *', {
        y: 40,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.work-heading', start: 'top 85%' },
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  const openProject = useCallback((project, index, e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    triggerRef.current = e.currentTarget;
    setActive({
      project,
      index,
      origin: { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 },
    });
  }, []);

  const closeProject = useCallback(() => {
    setActive(null);
    triggerRef.current?.focus?.();
  }, []);

  const switchProject = useCallback(
    (dir) => {
      setActive((cur) => {
        if (!cur) return cur;
        const next = (cur.index + dir + projects.length) % projects.length;
        return { ...cur, index: next, project: projects[next] };
      });
    },
    []
  );

  return (
    <section
      id="work"
      data-nav-theme="dark"
      ref={rootRef}
      className="relative overflow-hidden bg-brand-white pb-24 pt-28 md:pb-40 md:pt-44"
    >
      {/* Orange paint from the hero dripping into the white page */}
      <PaintEdge
        color="#FF6B00"
        variant="b"
        className="absolute inset-x-0 top-0 z-0 h-14 w-full scale-y-[-1] md:h-20"
      />

      {/* Sweeping paint swath behind the grid */}
      <div className="work-paint-b pointer-events-none absolute left-0 top-[38%] z-0 w-[85vw] md:w-[70vw]" aria-hidden="true">
        <PaintSwath color="#FF6B00" className="h-[34vw] w-full opacity-90" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1680px] px-5 md:px-10">
        <header className="work-heading mb-14 md:mb-28">
          <div className="mb-5 flex items-baseline justify-between">
            <span className="eyebrow text-brand-ink">
              <i className="eyebrow-dot" aria-hidden="true" />
              Selected work
            </span>
            <span className="text-[11px] uppercase tracking-[0.25em] text-brand-ink/45">
              ({String(projects.length).padStart(2, '0')} projects)
            </span>
          </div>

          <div className="relative inline-block">
            <div
              className="work-paint-a pointer-events-none absolute -inset-x-[6%] bottom-[6%] top-[14%] z-0"
              aria-hidden="true"
            >
              <PaintSwath color="#FF6B00" className="h-full w-full" />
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
          {projects.map((project, i) => (
            <WorkCard
              key={project.id}
              project={project}
              index={i}
              layout={LAYOUT[i % LAYOUT.length]}
              onOpen={(e) => openProject(project, i, e)}
            />
          ))}
        </div>

        <div className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-brand-ink/10 pt-8 md:mt-32 md:flex-row md:items-center">
          <p className="max-w-md font-editorial text-2xl italic leading-snug text-brand-ink md:text-3xl">
            Have a project in mind? Let’s make something people remember.
          </p>
          <a
            href="#contact"
            data-cursor-label="Talk"
            className="group inline-flex items-center gap-3 bg-brand-ink px-7 py-4 text-xs font-bold uppercase tracking-[0.24em] text-white transition-colors duration-300 hover:bg-brand-orange"
          >
            Start a project
            <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
          </a>
        </div>
      </div>

      {active && (
        <ProjectModal
          project={active.project}
          index={active.index}
          total={projects.length}
          origin={active.origin}
          onClose={closeProject}
          onSwitch={switchProject}
        />
      )}
    </section>
  );
}
