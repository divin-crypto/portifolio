import { nav, contact } from '../data/site';
import { scrollTo } from '../lib/smooth';
import { PaintEdge } from './Paint';

const MARQUEE_ITEMS = [
  'ONE AGENCIES',
  'CREATIVE STUDIO',
  'DESIGN & DEVELOPMENT',
  'NOT JUST SEEN — REMEMBERED',
];

function MarqueeHalf() {
  return (
    <div className="flex shrink-0 items-center" aria-hidden="true">
      {MARQUEE_ITEMS.map((item) => (
        <span key={item} className="flex items-center">
          <span className="whitespace-nowrap px-6 font-display text-2xl font-black uppercase tracking-tight md:text-4xl">
            {item}
          </span>
          <span className="text-brand-orange" aria-hidden="true">
            ✳
          </span>
        </span>
      ))}
    </div>
  );
}

function goTop(e) {
  e.preventDefault();
  scrollTo(0);
}

export default function Footer() {
  return (
    <footer data-nav-theme="light" className="relative overflow-hidden bg-brand-ink text-white">
      {/* Orange paint from the contact section dripping into the footer */}
      <PaintEdge
        color="#FF6B00"
        variant="a"
        className="absolute inset-x-0 top-0 z-0 h-12 w-full scale-y-[-1] md:h-20"
      />

      <div className="relative z-10 pt-20 md:pt-28">
        {/* Marquee */}
        <div className="overflow-hidden border-y border-white/10 py-5 md:py-7">
          <div className="flex w-max animate-marquee">
            <MarqueeHalf />
            <MarqueeHalf />
          </div>
        </div>

        <div className="mx-auto grid max-w-[1680px] gap-12 px-5 py-14 md:grid-cols-12 md:px-10 md:py-20">
          <div className="md:col-span-5">
            <a
              href="#home"
              onClick={goTop}
              className="group flex items-start font-display text-5xl font-black leading-none tracking-tight md:text-7xl"
              aria-label="ONE Agencies — back to top"
            >
              ONE
              <sup className="ml-1 text-[0.35em] font-bold transition-colors group-hover:text-brand-orange">
                ®
              </sup>
            </a>
            <p className="mt-5 max-w-sm font-editorial text-xl italic text-white/60">
              Creative digital studio building experiences that are not just
              seen, but remembered.
            </p>
          </div>

          <nav aria-label="Footer" className="md:col-span-3">
            <p className="text-[11px] uppercase tracking-[0.3em] text-white/40">Sitemap</p>
            <ul className="mt-5 space-y-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="link-underline text-base font-semibold">
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#team" className="link-underline text-base font-semibold">
                  Team
                </a>
              </li>
            </ul>
          </nav>

          <div className="md:col-span-4">
            <p className="text-[11px] uppercase tracking-[0.3em] text-white/40">Contact</p>
            <a
              href={`mailto:${contact.email}`}
              className="link-underline mt-5 inline-block font-display text-lg font-black tracking-tight transition-colors hover:text-brand-orange md:text-2xl"
            >
              {contact.email}
            </a>
            <p className="mt-4 text-sm text-white/50">{contact.location}</p>
            <div className="mt-6 flex gap-4">
              {contact.socials.map((s) =>
                s.url ? (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/60 transition-colors hover:text-brand-orange"
                  >
                    {s.name}
                  </a>
                ) : (
                  <span
                    key={s.name}
                    className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/30"
                    aria-disabled="true"
                  >
                    {s.name}
                  </span>
                )
              )}
            </div>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-[1680px] flex-col items-start justify-between gap-4 px-5 py-6 text-[11px] uppercase tracking-[0.2em] text-white/40 md:flex-row md:items-center md:px-10">
            <span>© 2026 ONE Agencies. All rights reserved.</span>
            <span className="text-white/50">Designed & built with care in Kigali 🇷🇼</span>
            <a href="#home" onClick={goTop} className="link-underline transition-colors hover:text-brand-orange">
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
