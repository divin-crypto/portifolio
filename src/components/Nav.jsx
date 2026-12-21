import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { gsap, ScrollTrigger, reducedMotion } from '../lib/motion';
import { stopScroll, startScroll, scrollToTop } from '../lib/smooth';
import { nav, contact } from '../data/site';

/**
 * Fixed navigation. Text colour adapts to the section underneath it
 * (data-nav-theme), and collapses into a full-screen orange menu on mobile.
 */
export default function Nav() {
  const [theme, setTheme] = useState('light');
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const menuRef = useRef(null);
  const closingRef = useRef(false);

  // Track which section sits under the header — re-created per route.
  useEffect(() => {
    const ctx = gsap.context(() => {
      document.querySelectorAll('[data-nav-theme]').forEach((section) => {
        ScrollTrigger.create({
          trigger: section,
          start: 'top 72px',
          end: 'bottom 72px',
          onToggle: (self) => {
            if (self.isActive) setTheme(section.dataset.navTheme);
          },
        });
      });
    });
    const first = document.querySelector('[data-nav-theme]');
    setTheme(first?.dataset.navTheme || 'light');
    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      cancelAnimationFrame(raf);
      ctx.revert();
    };
  }, [location.key]);

  // Mobile menu entrance / scroll lock.
  useLayoutEffect(() => {
    if (!menuOpen) return;
    stopScroll();
    const ctx = gsap.context(() => {
      if (reducedMotion()) return;
      gsap.fromTo(
        '.menu-panel',
        { clipPath: 'inset(0 0 100% 0)' },
        { clipPath: 'inset(0 0 0% 0)', duration: 0.7, ease: 'power4.inOut' }
      );
      gsap.from('.menu-link', {
        yPercent: 120,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power4.out',
        delay: 0.3,
      });
      gsap.from('.menu-foot', { opacity: 0, y: 16, duration: 0.5, delay: 0.6 });
    }, menuRef);

    const onKey = (e) => {
      if (e.key === 'Escape') closeMenu();
    };
    window.addEventListener('keydown', onKey);

    return () => {
      ctx.revert();
      window.removeEventListener('keydown', onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [menuOpen]);

  const closeMenu = (onDone) => {
    if (closingRef.current) return;
    closingRef.current = true;
    const finish = () => {
      setMenuOpen(false);
      closingRef.current = false;
      startScroll();
      onDone?.();
    };
    if (reducedMotion() || !menuRef.current) {
      finish();
      return;
    }
    const tl = gsap.timeline({ onComplete: finish });
    tl.to('.menu-link', { yPercent: -60, opacity: 0, duration: 0.35, stagger: 0.04, ease: 'power2.in' })
      .to('.menu-panel', { clipPath: 'inset(0 0 100% 0)', duration: 0.55, ease: 'power4.inOut' }, 0.1);
  };

  const go = (e, href) => {
    e.preventDefault();
    const current = window.location.hash.replace(/^#/, '') || '/';
    const run = () => {
      if (current === href) scrollToTop();
      else navigate(href);
    };
    if (menuOpen) closeMenu(run);
    else run();
  };

  // If the viewport grows to desktop while the menu is open, release the lock.
  useEffect(() => {
    if (!menuOpen) return;
    const onResize = () => {
      if (window.innerWidth >= 768) {
        setMenuOpen(false);
        startScroll();
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [menuOpen]);

  const light = theme === 'light' || menuOpen; // light text (dark / orange backgrounds)

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[70] transition-colors duration-500 ${
          light ? 'text-white' : 'text-brand-ink'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1680px] items-center justify-between px-5 md:h-[76px] md:px-10">
          <Link
            to="/"
            onClick={(e) => go(e, '/')}
            aria-label="ONE Studio — home"
            className="group flex items-start font-display text-xl font-black leading-none tracking-tight md:text-2xl"
          >
            ONE
            <sup className="ml-0.5 text-[0.4em] font-bold transition-colors group-hover:text-brand-orange">
              ®
            </sup>
            <span className="ml-1.5 hidden font-editorial text-base font-normal italic leading-none opacity-80 sm:inline md:text-lg">
              studio
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-10 md:flex">
            {nav.map((item) => (
              <a
                key={item.href}
                href={`#${item.href}`}
                onClick={(e) => go(e, item.href)}
                className="link-underline relative text-[11px] font-semibold uppercase tracking-[0.28em] transition-colors hover:text-brand-orange"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <Link
            to="/contact"
            onClick={(e) => go(e, '/contact')}
            data-cursor-label="Talk"
            className={`group ml-4 hidden items-center gap-2.5 rounded-full px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] transition-transform duration-300 hover:scale-105 md:inline-flex ${
              light ? 'bg-white text-brand-ink' : 'bg-brand-ink text-white'
            }`}
          >
            Let&apos;s talk
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-brand-orange transition-transform duration-300 group-hover:scale-150"
            />
          </Link>

          <button
            type="button"
            className="relative z-[70] flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => (menuOpen ? closeMenu() : setMenuOpen(true))}
          >
            <span
              className={`block h-[2px] w-6 transition-all duration-300 ${
                menuOpen ? 'translate-y-[4px] rotate-45 bg-white' : light ? 'bg-white' : 'bg-brand-ink'
              }`}
            />
            <span
              className={`block h-[2px] w-6 transition-all duration-300 ${
                menuOpen ? '-translate-y-[4px] -rotate-45 bg-white' : light ? 'bg-white' : 'bg-brand-ink'
              }`}
            />
          </button>
        </div>
      </header>

      {/* Mobile full-screen menu */}
      {menuOpen && (
        <div
          ref={menuRef}
          className="fixed inset-0 z-[60] md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
        >
          <div className="menu-panel absolute inset-0 flex flex-col justify-between bg-brand-orange px-6 pb-10 pt-24 text-white">
            <nav aria-label="Mobile" className="flex flex-col gap-2">
              {nav.map((item, i) => (
                <div key={item.href} className="overflow-hidden">
                  <a
                    href={`#${item.href}`}
                    onClick={(e) => go(e, item.href)}
                    className="menu-link block font-display text-[17vw] font-black uppercase leading-[0.95] tracking-tight"
                  >
                    {item.label}
                    <span className="ml-3 align-super text-xs font-bold tracking-widest opacity-70">
                      0{i + 1}
                    </span>
                  </a>
                </div>
              ))}
            </nav>
            <div className="menu-foot flex items-end justify-between text-[11px] uppercase tracking-[0.22em]">
              <a href={`mailto:${contact.email}`} className="link-underline">
                {contact.email}
              </a>
              <span>{contact.location}</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
