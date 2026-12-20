/** Shared organic paint / feather SVG primitives. */

export function PaintEdge({ color, className = '', variant = 'a', style }) {
  const paths = {
    a: 'M0,62 C90,18 180,88 280,48 C380,10 460,82 560,44 C660,8 740,78 840,42 C940,8 1020,74 1120,40 C1220,8 1330,64 1440,32 L1440,140 L0,140 Z',
    b: 'M0,36 C110,76 190,14 310,44 C430,74 510,12 630,42 C750,72 830,16 950,46 C1070,76 1170,18 1290,44 C1350,57 1400,42 1440,34 L1440,140 L0,140 Z',
  };
  return (
    <svg
      viewBox="0 0 1440 140"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
      style={style}
    >
      <path d={paths[variant]} fill={color} />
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

export function Feather({ color = '#FF6B00', className = '' }) {
  return (
    <svg viewBox="0 0 64 176" className={className} fill="none" aria-hidden="true">
      <path
        d="M34 8C53 47 59 103 39 160c-2 5-6 5-8 0C12 106 16 51 34 8Z"
        fill={color}
        fillOpacity="0.12"
        stroke={color}
        strokeOpacity="0.5"
        strokeWidth="1.6"
      />
      <path
        d="M33.5 22c-2 44 0 94 2 128"
        stroke={color}
        strokeOpacity="0.65"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <g stroke={color} strokeOpacity="0.4" strokeWidth="1.3" strokeLinecap="round">
        <path d="M33 40 L21 52" />
        <path d="M33.4 40 L45 51" />
        <path d="M33 62 L19 76" />
        <path d="M33.6 62 L47 74" />
        <path d="M33.3 86 L20 100" />
        <path d="M34 86 L47 98" />
        <path d="M33.6 110 L22 124" />
        <path d="M34.2 110 L46 122" />
      </g>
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
