import { marquee } from '../data/site';
import { SectionArc } from './Paint';

/** Two26-style full-bleed marquee band, entered through the dome arc. */
export default function MarqueeBand() {
  return (
    <div
      data-nav-theme="dark"
      className="relative overflow-hidden border-b border-brand-ink/10 bg-brand-cream pb-6 pt-24 md:pb-10 md:pt-28"
      aria-hidden="true"
    >
      <SectionArc prev="#FF6B00" next="#F4EDE3" className="h-16 md:h-24" />
      <div className="flex w-max animate-marquee-slow">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center">
            {Array.from({ length: marquee.lines.length }).map((_, i) => (
              <span key={i} className="flex items-center">
                <span className="whitespace-nowrap px-5 font-display text-[9vw] font-black uppercase leading-none tracking-tight text-brand-ink md:text-[5.5vw]">
                  {marquee.lines[i % marquee.lines.length]}
                </span>
                <span className="px-2 text-[6vw] leading-none text-brand-orange md:text-[3.5vw]">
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
