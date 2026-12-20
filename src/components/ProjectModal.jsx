import { useEffect, useLayoutEffect, useRef } from 'react';
import { gsap, reducedMotion } from '../lib/motion';
import { stopScroll, startScroll } from '../lib/smooth';

/**
 * Full-screen project case-study view. Opens with a circular paint-like
 * reveal from the clicked card, supports prev/next navigation and closes
 * back into the portfolio.
 */
export default function ProjectModal({ project, index, total, origin, onClose, onSwitch }) {
  const rootRef = useRef(null);
  const closeBtnRef = useRef(null);
  const firstRender = useRef(true);

  // Scroll lock + entrance.
  useLayoutEffect(() => {
    stopScroll();
    closeBtnRef.current?.focus({ preventScroll: true });

    const ctx = gsap.context(() => {
      if (reducedMotion()) return;
      const x = origin?.x ?? window.innerWidth / 2;
      const y = origin?.y ?? window.innerHeight / 2;
      gsap.fromTo(
        rootRef.current,
        { clipPath: `circle(0% at ${x}px ${y}px)` },
        { clipPath: `circle(150% at ${x}px ${y}px)`, duration: 0.9, ease: 'power4.inOut' }
      );
    }, rootRef);

    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') onSwitch(1);
      if (e.key === 'ArrowLeft') onSwitch(-1);
      if (e.key === 'Tab') {
        // Keep focus inside the dialog.
        const focusables = rootRef.current.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        } else if (!rootRef.current.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);

    return () => {
      ctx.revert();
      window.removeEventListener('keydown', onKey);
      startScroll();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Content reveal — also re-runs when switching between projects.
  useLayoutEffect(() => {
    if (reducedMotion()) return;
    const delay = firstRender.current ? 0.5 : 0.08;
    firstRender.current = false;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.modal-reveal',
        { y: 44, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.07, duration: 0.7, ease: 'power3.out', delay }
      );
      gsap.fromTo(
        '.modal-img',
        { scale: 1.1 },
        { scale: 1, duration: 1, ease: 'power3.out', delay: delay * 0.6 }
      );
    }, rootRef);
    return () => ctx.revert();
  }, [project.id]);

  const close = () => {
    if (reducedMotion()) {
      onClose();
      return;
    }
    const x = origin?.x ?? window.innerWidth / 2;
    const y = origin?.y ?? window.innerHeight / 2;
    const tl = gsap.timeline({ onComplete: onClose });
    tl.to('.modal-reveal', {
      y: 18,
      opacity: 0,
      stagger: 0.02,
      duration: 0.28,
      ease: 'power2.in',
      overwrite: 'auto',
    }).to(
      rootRef.current,
      {
        clipPath: `circle(0% at ${x}px ${y}px)`,
        duration: 0.75,
        ease: 'power4.inOut',
        overwrite: 'auto',
      },
      0.12
    );
  };

  const go = (dir) => (e) => {
    e.preventDefault();
    onSwitch(dir);
  };

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} — project details`}
      className="fixed inset-0 z-[90] overflow-y-auto overscroll-contain bg-brand-ink text-white"
    >
      <div className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-white/10 bg-brand-ink/85 px-5 backdrop-blur-md md:px-10">
        <span className="text-[11px] uppercase tracking-[0.28em] text-white/50">
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')} — Case study
        </span>
        <button
          ref={closeBtnRef}
          type="button"
          onClick={close}
          className="group flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.24em] transition-colors hover:text-brand-orange"
        >
          Close
          <span className="relative flex h-8 w-8 items-center justify-center rounded-full border border-white/30 transition-colors group-hover:border-brand-orange">
            <svg viewBox="0 0 14 14" className="h-3 w-3" aria-hidden="true">
              <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="2" />
            </svg>
          </span>
        </button>
      </div>

      <div className="mx-auto w-full max-w-[1440px] px-5 pb-20 pt-8 md:px-10 md:pt-12">
        <div className="relative aspect-[16/10] overflow-hidden md:aspect-[21/9]">
          <img
            className="modal-img h-full w-full object-cover"
            src={project.image}
            alt={project.alt}
          />
        </div>

        <div key={project.id} className="mt-9 grid gap-8 md:mt-12 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-7">
            <p className="modal-reveal eyebrow text-brand-orange">
              <i className="eyebrow-dot" aria-hidden="true" />
              {project.category} — {project.year}
            </p>
            <h3
              className="modal-reveal mt-5 font-display text-[clamp(2.6rem,7vw,5.5rem)] font-black uppercase leading-[0.9] tracking-[-0.03em]"
              style={{ fontStretch: '125%' }}
            >
              {project.title}
            </h3>
          </div>
          <div className="md:col-span-5">
            <p className="modal-reveal text-base leading-relaxed text-white/70 md:text-lg">
              {project.description}
            </p>
            {project.url ? (
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer noopener"
                className="modal-reveal mt-7 inline-flex items-center gap-2 border-b-2 border-brand-orange pb-1 text-xs font-bold uppercase tracking-[0.24em] transition-colors hover:text-brand-orange"
              >
                Visit project <span aria-hidden="true">↗</span>
              </a>
            ) : (
              <p className="modal-reveal mt-7 text-xs uppercase tracking-[0.2em] text-white/35">
                Private engagement — link available on request
              </p>
            )}
          </div>
        </div>

        <div className="mt-14 flex items-center justify-between border-t border-white/10 pt-6">
          <button
            type="button"
            onClick={go(-1)}
            className="group flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-white/60 transition-colors hover:text-brand-orange"
          >
            <span className="transition-transform duration-300 group-hover:-translate-x-1.5">←</span>
            Previous
          </button>
          <button
            type="button"
            onClick={go(1)}
            className="group flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-white/60 transition-colors hover:text-brand-orange"
          >
            Next
            <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
          </button>
        </div>
      </div>
    </div>
  );
}
