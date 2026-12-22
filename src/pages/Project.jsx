import { Link, Navigate, useParams } from 'react-router-dom';
import { useLayoutEffect, useRef } from 'react';
import { gsap, reducedMotion } from '../lib/motion';
import { projects, contact } from '../data/site';
import WorkCard from '../components/WorkCard';

/** Project case study — one page per project, with prev/next storytelling. */
export default function Project() {
  const { slug } = useParams();
  const index = projects.findIndex((p) => p.id === slug);
  const project = projects[index];
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    if (!project || reducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from('.case-reveal', {
        y: 50,
        opacity: 0,
        duration: 0.95,
        stagger: 0.09,
        ease: 'power3.out',
        delay: 0.35,
      });
      gsap.fromTo(
        '.case-img',
        { scale: 1.14, yPercent: 4 },
        {
          scale: 1,
          yPercent: 0,
          ease: 'none',
          scrollTrigger: { trigger: '.case-hero', start: 'top top', end: 'bottom top', scrub: 0.8 },
        }
      );
      gsap.from('.case-story', {
        y: 44,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.case-story', start: 'top 85%' },
      });

      // The TV scales gently into view.
      gsap.from('.case-tv', {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.case-tv', start: 'top 85%' },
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
    }, rootRef);
    return () => ctx.revert();
  }, [slug]);

  if (!project) return <Navigate to="/work" replace />;

  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  return (
    <article data-nav-theme="dark" ref={rootRef} className="bg-brand-cream">
      {/* Hero */}
      <header className="case-hero relative">
        <div className="mx-auto max-w-[1680px] px-5 pb-8 pt-28 md:px-10 md:pb-12 md:pt-40">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <Link
              to="/work"
              className="case-reveal text-[11px] font-semibold uppercase tracking-[0.26em] text-brand-ink/60 transition-colors hover:text-brand-orange"
            >
              ← All work
            </Link>
            <span className="case-reveal text-[11px] uppercase tracking-[0.26em] text-brand-ink/45">
              {String(index + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
            </span>
          </div>

          <p className="case-reveal eyebrow mt-8 text-brand-orange">
            <i className="eyebrow-dot" aria-hidden="true" />
            {project.category} — {project.year}
          </p>

          <h1
            className="case-reveal mt-5 font-display text-[clamp(2.8rem,10vw,8.5rem)] font-black uppercase leading-[0.88] tracking-[-0.035em] text-brand-ink"
            style={{ fontStretch: '125%' }}
          >
            {project.title}
          </h1>
        </div>

        <div className="mx-auto max-w-[1680px] overflow-hidden px-5 md:px-10">
          <div className="relative aspect-[16/10] overflow-hidden md:aspect-[21/9]">
            <img
              className="case-img absolute inset-0 h-full w-full object-cover"
              src={project.image}
              alt={project.alt}
            />
          </div>
        </div>
      </header>

      {/* Story */}
      <div className="case-story mx-auto max-w-[1680px] px-5 py-14 md:px-10 md:py-24">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="text-[clamp(1.3rem,2.6vw,2rem)] font-semibold leading-snug tracking-tight text-brand-ink">
              {project.description}
            </p>
          </div>
          <aside className="md:col-span-4 md:col-start-9">
            {/* Generated vector-style figure — someone already working on it */}
            <img
              src="/images/ill-laptop.png"
              alt=""
              data-float
              loading="lazy"
              decoding="async"
              className="mb-8 hidden w-48 select-none md:block"
            />
            <p className="text-[11px] uppercase tracking-[0.28em] text-brand-ink/45">Services</p>
            <ul className="mt-4">
              {(project.tags || []).map((t) => (
                <li
                  key={t}
                  className="border-b border-brand-ink/10 py-3 text-[13px] font-semibold uppercase tracking-[0.14em] text-brand-ink/85"
                >
                  {t}
                </li>
              ))}
            </ul>
            {project.url ? (
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-7 inline-flex items-center gap-2 border-b-2 border-brand-orange pb-1 text-xs font-bold uppercase tracking-[0.24em] text-brand-ink transition-colors hover:text-brand-orange"
              >
                Visit project <span aria-hidden="true">↗</span>
              </a>
            ) : (
              <p className="mt-7 text-xs uppercase tracking-[0.2em] text-brand-ink/40">
                Private engagement — link on request
              </p>
            )}
            <a
              href={`mailto:${contact.email}`}
              className="link-underline mt-6 inline-block text-sm font-semibold text-brand-ink"
            >
              Brief us on something similar →
            </a>
          </aside>
        </div>
      </div>

      {/* The TV — a hand-drawn set showing the project preview (sketch #4).
          Real motion for the real project: no invented case-study imagery. */}
      {project.video && (
        <section className="case-tv mx-auto max-w-[1680px] px-5 pb-8 md:px-10 md:pb-12">
          <div className="mx-auto max-w-3xl">
            {/* Antenna */}
            <svg
              viewBox="0 0 200 56"
              className="case-reveal mx-auto h-10 w-40 md:h-14 md:w-56"
              aria-hidden="true"
            >
              <path
                d="M100 54 L56 10 M100 54 L148 14"
                stroke="#1F1510"
                strokeWidth="7"
                strokeLinecap="round"
                fill="none"
              />
              <circle cx="56" cy="10" r="8" fill="#FF6B00" />
              <circle cx="148" cy="14" r="8" fill="#FF6B00" />
            </svg>

            {/* TV body */}
            <div className="rounded-[28px] border-[10px] border-brand-ink bg-brand-ink p-2.5 shadow-[0_30px_60px_-30px_rgba(31,21,16,0.5)] md:border-[12px] md:p-3">
              <div className="relative aspect-video overflow-hidden rounded-[14px] bg-black md:rounded-[16px]">
                <video
                  className="h-full w-full object-cover"
                  src={project.video}
                  poster={project.image}
                  autoPlay={!reducedMotion()}
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label={`${project.title} preview`}
                />
                {/* Scanline sheen */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.06] to-transparent"
                />
              </div>
              {/* Knobs */}
              <div className="flex items-center justify-center gap-3 pt-2.5 md:pt-3">
                <span className="h-3.5 w-3.5 rounded-full bg-brand-orange" aria-hidden="true" />
                <span className="h-3.5 w-3.5 rounded-full bg-brand-cream/80" aria-hidden="true" />
                <span
                  className="h-3.5 w-8 rounded-full border border-white/40"
                  aria-hidden="true"
                />
              </div>
            </div>

            {/* Legs */}
            <svg
              viewBox="0 0 400 44"
              className="mx-auto -mt-1 block h-7 w-[72%] md:h-9"
              aria-hidden="true"
            >
              <path
                d="M96 0 L58 40 M304 0 L342 40"
                stroke="#1F1510"
                strokeWidth="13"
                strokeLinecap="round"
              />
            </svg>

            <p className="mt-5 text-center text-[11px] uppercase tracking-[0.3em] text-brand-ink/50">
              On screen — {project.title} in motion
            </p>
          </div>
        </section>
      )}

      {/* More works — two26 storytelling tail */}
      <section className="case-more mx-auto max-w-[1680px] px-5 pb-6 md:px-10 md:pb-10">
        <div className="mb-9 flex items-baseline justify-between border-t border-brand-ink/10 pt-10">
          <span className="eyebrow text-brand-ink">
            <i className="eyebrow-dot" aria-hidden="true" />
            More works
          </span>
          <Link
            to="/work"
            className="text-[11px] font-semibold uppercase tracking-[0.24em] text-brand-ink/60 transition-colors hover:text-brand-orange"
          >
            All projects →
          </Link>
        </div>
        <div className="work-grid grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-3 md:gap-y-10">
          {projects
            .filter((p) => p.id !== slug)
            .slice(0, 3)
            .map((p, i) => (
              <WorkCard
                key={p.id}
                project={p}
                index={i}
                layout={{ col: '', aspect: 'aspect-[4/3]', mobile: '' }}
              />
            ))}
        </div>
      </section>

      {/* Prev / next */}
      <nav
        aria-label="Project navigation"
        className="mx-auto max-w-[1680px] border-t border-brand-ink/10 px-5 md:px-10"
      >
        <div className="grid gap-8 py-12 md:grid-cols-2 md:py-16">
          <Link to={`/work/${prev.id}`} className="group block">
            <span className="text-[11px] uppercase tracking-[0.26em] text-brand-ink/45">Previous</span>
            <p className="mt-2 font-display text-2xl font-black uppercase tracking-tight text-brand-ink transition-colors group-hover:text-brand-orange md:text-4xl">
              ← {prev.title}
            </p>
          </Link>
          <Link to={`/work/${next.id}`} className="group block md:text-right">
            <span className="text-[11px] uppercase tracking-[0.26em] text-brand-ink/45">Next</span>
            <p className="mt-2 font-display text-2xl font-black uppercase tracking-tight text-brand-ink transition-colors group-hover:text-brand-orange md:text-4xl">
              {next.title} →
            </p>
          </Link>
        </div>
      </nav>
    </article>
  );
}
