import { Link } from 'react-router-dom';

/* Artistic, non-uniform composition — different sizes, ratios and offsets. */
export const LAYOUT = [
  { col: 'md:col-span-7 md:col-start-1', aspect: 'aspect-[4/3]', mobile: '' },
  { col: 'md:col-span-4 md:col-start-9 md:mt-32', aspect: 'aspect-[3/4]', mobile: 'max-md:ml-auto max-md:w-[88%]' },
  { col: 'md:col-span-4 md:col-start-2', aspect: 'aspect-[3/4]', mobile: '' },
  { col: 'md:col-span-6 md:col-start-7 md:mt-24', aspect: 'aspect-[16/10]', mobile: 'max-md:ml-auto max-md:w-[92%]' },
  { col: 'md:col-span-5 md:col-start-1 md:mt-10', aspect: 'aspect-[4/5]', mobile: '' },
  { col: 'md:col-span-4 md:col-start-8 md:mt-28', aspect: 'aspect-square', mobile: 'max-md:ml-auto max-md:w-[85%]' },
];

/**
 * Project card — image with motion, marker underline on hover, optional
 * webm preview that plays on hover (the "TV" from the sketches).
 */
export default function WorkCard({ project, index, layout }) {
  const l = layout || LAYOUT[index % LAYOUT.length];
  return (
    <article className={`work-card ${l.col}`}>
      <Link
        to={`/work/${project.id}`}
        data-cursor-label="View"
        className={`group block w-full text-left ${l.mobile}`}
        aria-label={`Open case study: ${project.title}`}
        onMouseEnter={(e) => {
          const v = e.currentTarget.querySelector('video');
          if (v) v.play().catch(() => {});
        }}
        onMouseLeave={(e) => {
          const v = e.currentTarget.querySelector('video');
          if (v) {
            v.pause();
            v.currentTime = 0;
          }
        }}
        onFocus={(e) => {
          const v = e.currentTarget.querySelector('video');
          if (v) v.play().catch(() => {});
        }}
        onBlur={(e) => {
          const v = e.currentTarget.querySelector('video');
          if (v) v.pause();
        }}
      >
        <div className={`relative overflow-hidden bg-brand-paper ${l.aspect}`}>
          <img
            src={project.image}
            alt={project.alt}
            loading="lazy"
            decoding="async"
            className="work-img absolute inset-0 h-full w-full object-cover grayscale-[0.18] transition-all duration-[900ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.06] group-hover:grayscale-0"
          />
          {project.video && (
            <video
              className="work-video absolute inset-0 h-full w-full scale-[1.02] object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
              src={project.video}
              poster={project.image}
              muted
              loop
              playsInline
              preload="none"
              aria-hidden="true"
            />
          )}
          <div className="absolute inset-0 bg-brand-ink/0 transition-colors duration-500 group-hover:bg-brand-ink/5" />
          <span className="absolute left-4 top-4 bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-ink opacity-0 transition-all duration-500 group-hover:opacity-100">
            View case
          </span>
        </div>

        <div className="mt-4 flex items-center justify-between gap-4">
          <div className="flex min-w-0 items-start gap-4">
            {/* Logo-style badge (two26 card meta) */}
            <span
              aria-hidden="true"
              className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-brand-ink/20 text-xs font-bold uppercase tracking-wider text-brand-ink/70 transition-colors duration-300 group-hover:border-brand-orange group-hover:bg-brand-orange group-hover:text-white"
            >
              {project.title.charAt(0)}
            </span>
            <div className="min-w-0">
              <h3 className="sr-only">{project.title}</h3>
              <span className="relative block font-display text-2xl font-bold uppercase leading-none tracking-tight md:text-4xl">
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
              <p className="mt-2 text-sm text-brand-ink/60">
                {project.category}
                <span className="mx-2 text-brand-ink/30">·</span>
                {project.year}
              </p>
            </div>
          </div>

          {/* Orange circle arrow */}
          <span
            aria-hidden="true"
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-orange text-white transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-45 group-hover:scale-110"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M7 17 L17 7 M9 7 h8 v8" />
            </svg>
          </span>
        </div>
      </Link>
    </article>
  );
}
