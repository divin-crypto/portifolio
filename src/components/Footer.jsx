import { Link, useLocation } from 'react-router-dom';
import { contact, nav, marquee, brand } from '../data/site';
import { scrollToTop } from '../lib/smooth';
import { SectionArc } from './Paint';

function MarqueeHalf() {
  return (
    <div className="flex shrink-0 items-center" aria-hidden="true">
      {marquee.lines.map((item) => (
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

export default function Footer() {
  const location = useLocation();

  const go = (e, href) => {
    e.preventDefault();
    const current = window.location.hash.replace(/^#/, '') || '/';
    if (current === href) scrollToTop();
    else window.location.hash = `#${href}`; // handled by router via hash change
  };

  return (
    <footer data-nav-theme="light" className="relative overflow-hidden bg-brand-ink text-white">
      {/* Orange dome drip from the section above into the footer */}
      <SectionArc prev="#FF6B00" next="#1F1510" className="h-16 md:h-24" />

      <div className="relative z-10 pt-28 md:pt-32">
        {/* Marquee */}
        <div className="overflow-hidden border-y border-white/10 py-5 md:py-7">
          <div className="flex w-max animate-marquee">
            <MarqueeHalf />
            <MarqueeHalf />
          </div>
        </div>

        <div className="mx-auto grid max-w-[1680px] gap-12 px-5 py-14 md:grid-cols-12 md:px-10 md:py-20">
          <div className="md:col-span-5">
            <Link
              to="/"
              onClick={(e) => go(e, '/')}
              className="group flex items-start font-display text-5xl font-black leading-none tracking-tight md:text-7xl"
              aria-label="ONE Studio — back to top"
            >
              ONE
              <sup className="ml-1 text-[0.35em] font-bold transition-colors group-hover:text-brand-orange">
                ®
              </sup>
              <span className="ml-2 font-editorial text-2xl font-normal italic opacity-70 md:text-4xl">
                studio
              </span>
            </Link>
            <p className="mt-5 max-w-sm font-editorial text-xl italic text-white/60">
              Creative design agency building experiences that are not just
              seen, but remembered.
            </p>
          </div>

          <nav aria-label="Footer" className="md:col-span-3">
            <p className="text-[11px] uppercase tracking-[0.3em] text-white/40">Sitemap</p>
            <ul className="mt-5 space-y-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={`#${item.href}`}
                    onClick={(e) => go(e, item.href)}
                    className="link-underline text-base font-semibold"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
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
            <span>© 2026 {brand.name}. All rights reserved.</span>
            <span className="text-white/50">Designed & built with care in Kigali 🇷🇼</span>
            <button
              type="button"
              onClick={() => scrollToTop()}
              className="link-underline transition-colors hover:text-brand-orange"
              data-current={location.pathname}
            >
              Back to top ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
