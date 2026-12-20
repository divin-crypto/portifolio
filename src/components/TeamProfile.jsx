import { useLayoutEffect, useRef } from 'react';
import { gsap, reducedMotion } from '../lib/motion';
import { stopScroll, startScroll } from '../lib/smooth';
import { contact } from '../data/site';

/**
 * Immersive expanded team profile. The portrait FLIPs forward from its place
 * in the grid into a full-screen composition; closing returns it to the wall.
 */
export default function TeamProfile({ member, originRect, onClose }) {
  const rootRef = useRef(null);
  const imgRef = useRef(null);
  const closeBtnRef = useRef(null);

  useLayoutEffect(() => {
    stopScroll();
    closeBtnRef.current?.focus({ preventScroll: true });

    const ctx = gsap.context(() => {
      if (reducedMotion()) {
        gsap.set(rootRef.current, { opacity: 1 });
        return;
      }
      const img = imgRef.current;
      const last = img.getBoundingClientRect();
      const dx = originRect.left - last.left;
      const dy = originRect.top - last.top;
      const sx = originRect.width / last.width;
      const sy = originRect.height / last.height;

      const tl = gsap.timeline();
      tl.fromTo(rootRef.current, { opacity: 0 }, { opacity: 1, duration: 0.35 }, 0)
        .fromTo(
          img,
          { x: dx, y: dy, scaleX: sx, scaleY: sy, transformOrigin: 'top left' },
          { x: 0, y: 0, scaleX: 1, scaleY: 1, duration: 0.95, ease: 'power4.inOut' },
          0
        )
        .fromTo(
          '.profile-reveal',
          { y: 46, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.07, duration: 0.7, ease: 'power3.out' },
          0.45
        );
    }, rootRef);

    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'Tab') {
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

  const close = () => {
    if (reducedMotion()) {
      onClose();
      return;
    }
    const img = imgRef.current;
    const now = img.getBoundingClientRect();
    // Recover the untransformed box so closing works even mid-entrance.
    const curX = Number(gsap.getProperty(img, 'x')) || 0;
    const curY = Number(gsap.getProperty(img, 'y')) || 0;
    const curSX = Number(gsap.getProperty(img, 'scaleX')) || 1;
    const curSY = Number(gsap.getProperty(img, 'scaleY')) || 1;
    const baseLeft = now.left - curX;
    const baseTop = now.top - curY;
    const baseW = now.width / curSX;
    const baseH = now.height / curSY;
    const dx = originRect.left - baseLeft;
    const dy = originRect.top - baseTop;
    const sx = originRect.width / baseW;
    const sy = originRect.height / baseH;

    const tl = gsap.timeline({ onComplete: onClose });
    tl.to('.profile-reveal', {
      y: 24,
      opacity: 0,
      stagger: 0.02,
      duration: 0.3,
      ease: 'power2.in',
      overwrite: 'auto',
    })
      .to(
        img,
        {
          x: dx,
          y: dy,
          scaleX: sx,
          scaleY: sy,
          transformOrigin: 'top left',
          duration: 0.85,
          ease: 'power4.inOut',
          overwrite: 'auto',
        },
        0.12
      )
      .to(rootRef.current, { opacity: 0, duration: 0.35, overwrite: 'auto' }, '-=0.35');
  };

  const hasSocials = Array.isArray(member.socials) && member.socials.length > 0;
  const directEmail = member.email || contact.email;

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${member.name} — ${member.role}`}
      className="fixed inset-0 z-[95] bg-brand-ink text-white"
      style={{ opacity: 0 }}
    >
      <div className="absolute inset-0 flex flex-col overflow-y-auto overscroll-contain lg:flex-row">
        {/* Portrait — FLIPs forward from the team grid */}
        <div className="relative h-[42vh] shrink-0 overflow-hidden bg-black lg:h-auto lg:w-[44%]">
          <img
            ref={imgRef}
            src={member.image}
            alt={member.alt}
            className="h-full w-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/70 via-transparent to-brand-ink/20 lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-brand-ink/60" />
        </div>

        {/* Content */}
        <div className="relative flex flex-1 flex-col justify-between px-5 pb-10 pt-8 md:px-10 lg:px-14 lg:pt-24">
          <button
            ref={closeBtnRef}
            type="button"
            onClick={close}
            aria-label="Close profile"
            className="profile-reveal absolute right-4 top-4 flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.24em] transition-colors hover:text-brand-orange md:right-8 md:top-7"
          >
            Close
            <span className="relative flex h-9 w-9 items-center justify-center rounded-full border border-white/30 transition-colors hover:border-brand-orange">
              <svg viewBox="0 0 14 14" className="h-3 w-3" aria-hidden="true">
                <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="2" />
              </svg>
            </span>
          </button>

          <div className="max-w-2xl">
            <p className="profile-reveal eyebrow text-brand-orange">
              <i className="eyebrow-dot" aria-hidden="true" />
              {member.role}
            </p>
            <h3
              className="profile-reveal mt-5 font-display text-[clamp(2.6rem,6.5vw,5rem)] font-black uppercase leading-[0.92] tracking-[-0.03em]"
              style={{ fontStretch: '125%' }}
            >
              {member.name}
            </h3>
            <p className="profile-reveal mt-6 text-base leading-relaxed text-white/70 md:text-lg">
              {member.bio}
            </p>
          </div>

          <div className="mt-10 border-t border-white/10 pt-6">
            <p className="profile-reveal text-[11px] uppercase tracking-[0.28em] text-white/40">
              Contact
            </p>
            <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
              <a
                href={`mailto:${directEmail}`}
                className="profile-reveal link-underline self-start text-lg font-semibold tracking-tight transition-colors hover:text-brand-orange md:text-xl"
              >
                {directEmail}
              </a>
              {hasSocials && (
                <div className="profile-reveal flex items-center gap-4">
                  {member.socials.map((s) => (
                    <a
                      key={s.name}
                      href={s.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/60 transition-colors hover:text-brand-orange"
                    >
                      {s.name} ↗
                    </a>
                  ))}
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={close}
              className="profile-reveal mt-7 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-white/50 transition-colors hover:text-brand-orange"
            >
              ← Back to the team
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
