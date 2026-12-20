import { useEffect, useRef } from 'react';
import { gsap, canHover, reducedMotion } from '../lib/motion';

/**
 * Subtle custom cursor (desktop, motion-allowed only): an orange dot with a
 * trailing ring that expands over interactive elements.
 */
export default function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    if (!canHover() || reducedMotion()) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    document.body.classList.add('has-custom-cursor');

    const dotX = gsap.quickTo(dot, 'x', { duration: 0.12, ease: 'power3' });
    const dotY = gsap.quickTo(dot, 'y', { duration: 0.12, ease: 'power3' });
    const ringX = gsap.quickTo(ring, 'x', { duration: 0.45, ease: 'power3' });
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.45, ease: 'power3' });

    gsap.set([dot, ring], { xPercent: -50, yPercent: -50, opacity: 0 });

    const onMove = (e) => {
      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);
      gsap.to([dot, ring], { opacity: 1, duration: 0.25, overwrite: 'auto' });
    };

    const onOver = (e) => {
      const target = e.target.closest('a, button, [data-cursor]');
      if (!target) {
        gsap.to(ring, { scale: 1, duration: 0.35, ease: 'power3.out', overwrite: 'auto' });
        gsap.to(dot, { scale: 1, duration: 0.3, overwrite: 'auto' });
        gsap.to(label, { opacity: 0, duration: 0.2, overwrite: 'auto' });
        return;
      }
      gsap.to(ring, { scale: 1.7, duration: 0.4, ease: 'power3.out', overwrite: 'auto' });
      gsap.to(dot, { scale: 0.5, duration: 0.3, overwrite: 'auto' });
      const text = target.getAttribute('data-cursor-label');
      label.textContent = text || '';
      gsap.to(label, { opacity: text ? 1 : 0, duration: 0.25, overwrite: 'auto' });
    };

    const onLeave = () => {
      gsap.to([dot, ring], { opacity: 0, duration: 0.25, overwrite: 'auto' });
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseover', onOver, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[200] hidden md:block">
      <div
        ref={ringRef}
        className="fixed left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full border border-brand-orange/70"
      >
        <span
          ref={labelRef}
          className="text-[9px] font-bold uppercase tracking-[0.18em] text-brand-orange opacity-0"
        />
      </div>
      <div ref={dotRef} className="fixed left-0 top-0 h-2 w-2 rounded-full bg-brand-orange" />
    </div>
  );
}
