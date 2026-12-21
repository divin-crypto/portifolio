import { marquee } from '../data/site';

/**
 * Two26-style full-bleed marquee band — orange, white type, runs directly
 * out of the hero so the two read as one continuous orange field.
 */
export default function MarqueeBand() {
  return (
    <div
      data-nav-theme="light"
      className="relative overflow-hidden bg-brand-orange pb-7 pt-6 md:pb-10 md:pt-8"
      aria-hidden="true"
    >
      <div className="flex w-max animate-marquee-slow">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center">
            {Array.from({ length: marquee.lines.length }).map((_, i) => (
              <span key={i} className="flex items-center">
                <span className="whitespace-nowrap px-5 font-display text-[9vw] font-bold uppercase leading-none tracking-tight text-white md:text-[5.5vw]">
                  {marquee.lines[i % marquee.lines.length]}
                </span>
                <span className="px-2 text-[6vw] leading-none text-white/75 md:text-[3.5vw]">
                  ✳
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
