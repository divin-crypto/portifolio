/**
 * Hand-drawn vector art — purposeful, authored SVG line illustrations
 * (marker/pen aesthetic). Not generated raster art.
 */

/** A marker-sketch arrow with a curled tail. */
export function ArrowArt({ className = '' }) {
  return (
    <svg viewBox="0 0 160 110" className={className} fill="none" aria-hidden="true">
      <path
        d="M8 18 C 40 8, 96 10, 128 44"
        stroke="#FF6B00"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        d="M104 40 L130 47 L122 22"
        stroke="#FF6B00"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8 18 C 4 34, 14 44, 30 42"
        stroke="#FF6B00"
        strokeWidth="7"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Four-point sparkle / asterisk mark. */
export function SparkleArt({ className = '', color = '#FF6B00' }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path
        d="M32 4 C35 22, 42 29, 60 32 C42 35, 35 42, 32 60 C29 42, 22 35, 4 32 C22 29, 29 22, 32 4 Z"
        fill={color}
      />
    </svg>
  );
}

/** A hand holding a marker, drawing a line — for "Let's talk" moments. */
export function HandPenArt({ className = '' }) {
  return (
    <svg viewBox="0 0 220 180" className={className} fill="none" aria-hidden="true">
      {/* the stroke being drawn */}
      <path
        d="M14 150 C 60 140, 110 156, 170 140"
        stroke="#FF6B00"
        strokeWidth="8"
        strokeLinecap="round"
      />
      {/* marker body */}
      <path d="M120 96 L186 44" stroke="#F4EDE3" strokeWidth="18" strokeLinecap="round" />
      <path d="M120 96 L186 44" stroke="#1F1510" strokeWidth="18" strokeLinecap="round" strokeDasharray="0 150" />
      <path d="M120 96 L146 76" stroke="#FF6B00" strokeWidth="20" strokeLinecap="round" />
      <path d="M186 44 L198 34" stroke="#F4EDE3" strokeWidth="14" strokeLinecap="round" />
      {/* hand */}
      <path
        d="M96 132 C 88 118, 92 104, 106 98 L132 88 C 140 84, 148 88, 150 96 C 152 104, 148 112, 140 116 L128 122 M104 128 C 100 140, 106 152, 120 154 C 136 156, 150 148, 154 136 M112 116 C 104 122, 102 132, 108 140"
        stroke="#F4EDE3"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* cuff */}
      <path d="M78 158 L104 146" stroke="#F4EDE3" strokeWidth="16" strokeLinecap="round" />
    </svg>
  );
}

/** Envelope with an orange wax-seal dot — for the contact page. */
export function EnvelopeArt({ className = '' }) {
  return (
    <svg viewBox="0 0 200 150" className={className} fill="none" aria-hidden="true">
      <rect x="12" y="26" width="176" height="112" rx="8" stroke="#1F1510" strokeWidth="6" />
      <path d="M14 32 L100 96 L186 32" stroke="#1F1510" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="166" cy="44" r="16" fill="#FF6B00" />
      <path d="M40 118 C 70 110, 120 122, 156 112" stroke="#FF6B00" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}
