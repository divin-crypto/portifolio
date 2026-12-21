/** Shared organic paint / vector SVG primitives. */
import { useLayoutEffect, useRef } from 'react';
import { gsap, reducedMotion } from '../lib/motion';

/**
 * Smooth dome divider ("the rounded" from the sketches) — a single curved
 * boundary between sections that settles into place as the section opens.
 */
export function SectionArc({ prev, next, className = '' }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    if (reducedMotion()) return;
    const el = ref.current;
    const section = el.closest('section, footer, header, article, div[data-page-top]');
    if (!section) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { scaleY: 0.62 },
        {
          scaleY: 1,
          transformOrigin: 'top center',
          ease: 'none',
          scrollTrigger: { trigger: section, start: 'top bottom', end: 'top 55%', scrub: 0.6 },
        }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <svg
      ref={ref}
      viewBox="0 0 1440 160"
      preserveAspectRatio="none"
      className={`absolute inset-x-0 top-0 z-0 w-full ${className}`}
      aria-hidden="true"
    >
      <rect width="1440" height="160" fill={prev} />
      <path d="M0,160 L0,112 Q720,8 1440,112 L1440,160 Z" fill={next} />
    </svg>
  );
}

export function PaintBlob({ color = '#FF6B00', className = '', style }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" style={style}>
      <path
        d="M101,14 C143,7 184,44 190,89 C197,137 163,182 112,191 C61,199 17,163 11,113 C5,62 52,21 101,14 Z"
        fill={color}
      />
    </svg>
  );
}

/** Horizontal paint swath used behind headings. */
export function PaintSwath({ color = '#FF6B00', className = '', style }) {
  return (
    <svg
      viewBox="0 0 1000 300"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
      style={style}
    >
      <path
        d="M28,168 C70,96 156,214 252,138 C322,84 386,196 478,132 C556,78 618,192 712,128 C790,76 852,182 948,116 C978,96 996,132 982,162 C950,230 858,206 776,238 C676,276 588,220 490,252 C392,284 302,236 204,262 C132,281 58,254 36,226 C20,206 14,192 28,168 Z"
        fill={color}
      />
    </svg>
  );
}

/** Small irregular splash used on hover states. */
export function Splash({ color = '#FF6B00', className = '' }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <path
        d="M60 8c14-3 26 8 30 20 4 12 20 14 20 28s-14 20-20 30c-6 10-8 24-22 26s-24-8-32-16S18 78 12 66 4 40 14 30s20-6 30-10 10-9 16-12Z"
        fill={color}
      />
      <circle cx="102" cy="26" r="7" fill={color} />
      <circle cx="18" cy="96" r="5" fill={color} />
    </svg>
  );
}
