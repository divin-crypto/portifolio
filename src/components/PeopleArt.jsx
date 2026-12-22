/**
 * Hand-authored people illustrations — our blend of Google's flat vector
 * people (Corporate Memphis / Alegria) and two26's hand-drawn characters:
 * flat fills, ink linework, noodle limbs, one shared palette. No stock,
 * no generators — every path placed on purpose.
 *
 * System (keep consistent across all pieces):
 *  - ink outline #1F1510, stroke 5–6, round caps/joins
 *  - fills: white / cream / orange #FF6B00 / peach skin
 *  - limbs: thick round strokes; mitten hands; dot eyes + arc smile
 */

const INK = '#1F1510';
const ORANGE = '#FF6B00';
const PEACH = '#F2C9A3';

/** Painter reaching up — brushing the orange stroke that starts a path. */
export function PainterArt({ className = '' }) {
  return (
    <svg
      viewBox="0 0 260 320"
      className={className}
      fill="none"
      stroke={INK}
      strokeWidth="6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* The stroke being painted */}
      <path
        d="M40,44 C96,28 160,54 226,34"
        stroke={ORANGE}
        strokeWidth="26"
        strokeLinecap="round"
      />
      {/* Brush */}
      <path d="M186,74 L212,44" strokeWidth="9" />
      <path d="M182,80 L190,70" stroke={ORANGE} strokeWidth="14" />
      {/* Raised arm (noodle) */}
      <path d="M158,150 C168,128 176,104 184,84" strokeWidth="11" />
      <circle cx="185" cy="82" r="10" fill={PEACH} strokeWidth="5" />
      {/* Head + bun */}
      <circle cx="140" cy="118" r="28" fill={PEACH} />
      <circle cx="164" cy="94" r="10" fill={INK} stroke="none" />
      <path d="M114,110 C118,88 146,84 158,98" strokeWidth="5" />
      <circle cx="132" cy="120" r="3.4" fill={INK} stroke="none" />
      <circle cx="150" cy="120" r="3.4" fill={INK} stroke="none" />
      <path d="M134,132 Q141,139 148,131" strokeWidth="4" />
      {/* Torso — white tee */}
      <path d="M116,148 C110,166 110,192 116,210 L166,210 C172,192 172,166 166,148 Z" fill="#FFFFFF" />
      {/* Low arm */}
      <path d="M116,158 C102,176 98,196 102,214" strokeWidth="11" />
      <circle cx="103" cy="216" r="10" fill={PEACH} strokeWidth="5" />
      {/* Legs — orange trousers */}
      <path d="M130,210 L124,272" stroke={ORANGE} strokeWidth="17" />
      <path d="M156,210 L164,272" stroke={ORANGE} strokeWidth="17" />
      {/* Shoes */}
      <path d="M112,276 L136,276" strokeWidth="14" />
      <path d="M154,276 L178,276" strokeWidth="14" />
      {/* Paint bucket */}
      <path d="M44,236 L52,284 L94,284 L102,236 Z" fill="#FFFFFF" />
      <path d="M48,250 C60,258 86,258 98,250" stroke={ORANGE} strokeWidth="9" />
      <path d="M56,236 C56,222 90,222 90,236" strokeWidth="5" />
    </svg>
  );
}

/** Two people carrying the ONE placard — the brand, held up by hand. */
export function CarriersArt({ className = '' }) {
  return (
    <svg
      viewBox="0 0 420 300"
      className={className}
      fill="none"
      stroke={INK}
      strokeWidth="6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Placard */}
      <rect x="118" y="34" width="184" height="112" rx="10" fill="#FFFFFF" />
      <text
        x="210"
        y="112"
        textAnchor="middle"
        fontFamily="'Space Grotesk', sans-serif"
        fontWeight="700"
        fontSize="72"
        letterSpacing="-2"
        fill={ORANGE}
        stroke="none"
      >
        ONE
      </text>
      {/* Sticks */}
      <path d="M156,146 L150,214" strokeWidth="8" />
      <path d="M266,146 L272,214" strokeWidth="8" />

      {/* Left walker */}
      <circle cx="86" cy="128" r="24" fill={PEACH} />
      <path d="M64,122 C66,102 92,98 106,112" strokeWidth="5" />
      <circle cx="80" cy="130" r="3.2" fill={INK} stroke="none" />
      <circle cx="95" cy="130" r="3.2" fill={INK} stroke="none" />
      <path d="M82,141 Q88,147 94,140" strokeWidth="4" />
      <path d="M66,154 C60,176 60,204 66,224 L112,224 C118,204 118,176 112,154 Z" fill={ORANGE} />
      {/* arm up to stick */}
      <path d="M112,164 C128,158 142,154 152,152" strokeWidth="11" />
      <circle cx="153" cy="152" r="9" fill={PEACH} strokeWidth="5" />
      {/* legs mid-stride */}
      <path d="M82,224 L70,274" stroke={INK} strokeWidth="11" />
      <path d="M100,224 L116,270" stroke={INK} strokeWidth="11" />
      <path d="M58,278 L80,278" strokeWidth="13" />
      <path d="M110,274 L132,274" strokeWidth="13" />

      {/* Right walker */}
      <circle cx="334" cy="124" r="24" fill="#8A5A3B" />
      <path d="M312,118 C314,98 340,94 354,108" fill={INK} stroke={INK} strokeWidth="2" />
      <circle cx="328" cy="126" r="3.2" fill="#FFFFFF" stroke="none" />
      <circle cx="343" cy="126" r="3.2" fill="#FFFFFF" stroke="none" />
      <path d="M330,137 Q336,143 342,136" stroke="#FFFFFF" strokeWidth="4" />
      <path d="M314,150 C308,172 308,200 314,220 L360,220 C366,200 366,172 360,150 Z" fill="#FFFFFF" />
      {/* arm up to stick */}
      <path d="M314,160 C298,154 284,150 274,148" strokeWidth="11" />
      <circle cx="273" cy="148" r="9" fill="#8A5A3B" strokeWidth="5" />
      {/* legs */}
      <path d="M330,220 L344,270" stroke={INK} strokeWidth="11" />
      <path d="M350,220 L336,272" stroke={INK} strokeWidth="11" />
      <path d="M336,274 L358,274" strokeWidth="13" />
      <path d="M324,276 L346,276" strokeWidth="13" />

      {/* Little cat walking along */}
      <path
        d="M182,258 C176,244 186,232 206,232 C226,232 240,240 246,250 C250,244 258,242 262,248 C266,254 264,262 256,264 C250,266 246,262 244,258"
        strokeWidth="5"
      />
      <path d="M190,258 L188,278 M212,262 L214,280 M236,258 L234,278 M246,254 L250,276" strokeWidth="5" />
      <path d="M182,258 C172,254 166,242 172,232" strokeWidth="5" />
      <circle cx="252" cy="250" r="2.6" fill={INK} stroke="none" />
      <path d="M254,256 l6,1" strokeWidth="3" />
    </svg>
  );
}

/** Person with a megaphone — the CTA, amplified. Line-work is white for the
 *  dark espresso panel it lives on; fills stay on-palette. */
export function MegaphoneArt({ className = '' }) {
  return (
    <svg
      viewBox="0 0 300 300"
      className={className}
      fill="none"
      stroke="#FFFFFF"
      strokeWidth="6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Sound arcs */}
      <path d="M232,96 C248,110 248,150 232,164" stroke="#FFFFFF" strokeWidth="8" />
      <path d="M254,82 C278,104 278,156 254,178" stroke="#FFFFFF" strokeWidth="8" />
      {/* Megaphone */}
      <path d="M150,118 L214,90 L214,170 L150,142 Z" fill={ORANGE} />
      <path d="M132,122 L150,118 L150,142 L132,138 Z" fill="#FFFFFF" />
      <path d="M138,138 L132,166 L152,158" fill="#FFFFFF" />
      {/* Head */}
      <circle cx="86" cy="106" r="26" fill={PEACH} />
      <path d="M62,100 C64,78 92,74 108,88" strokeWidth="5" />
      <circle cx="80" cy="108" r="3.4" fill={INK} stroke="none" />
      <circle cx="96" cy="108" r="3.4" fill={INK} stroke="none" />
      <path d="M82,120 Q89,127 96,119" strokeWidth="4" />
      {/* Arm holding the horn */}
      <path d="M108,140 C124,136 136,134 146,132" strokeWidth="11" />
      <circle cx="147" cy="132" r="9" fill={PEACH} strokeWidth="5" />
      {/* Torso */}
      <path d="M62,134 C56,158 56,190 62,212 L114,212 C120,190 120,158 114,134 Z" fill="#FFFFFF" />
      {/* Low arm */}
      <path d="M62,148 C48,168 44,190 48,210" strokeWidth="11" />
      <circle cx="49" cy="212" r="9" fill={PEACH} strokeWidth="5" />
      {/* Legs — orange */}
      <path d="M76,212 L68,270" stroke={ORANGE} strokeWidth="17" />
      <path d="M104,212 L114,270" stroke={ORANGE} strokeWidth="17" />
      <path d="M56,274 L80,274" strokeWidth="14" />
      <path d="M106,274 L130,274" strokeWidth="14" />
    </svg>
  );
}

/** A hand-drawn pointing finger — aims the eye at what matters. */
export function FingerArt({ className = '' }) {
  return (
    <svg
      viewBox="0 0 170 150"
      className={className}
      fill="none"
      stroke={INK}
      strokeWidth="6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Sleeve cuff */}
      <path d="M18,62 L44,58 L48,112 L20,114 Z" fill={ORANGE} />
      {/* Palm */}
      <path
        d="M46,62 C66,52 92,56 98,76 C104,96 94,116 72,120 C52,124 36,112 34,94 C32,78 38,68 46,62 Z"
        fill={PEACH}
      />
      {/* Extended index finger — pointing right */}
      <path
        d="M96,68 C114,62 140,66 154,76 C158,82 156,90 148,92 C132,96 110,94 97,88 Z"
        fill={PEACH}
      />
      {/* Curled fingers */}
      <path d="M74,108 C86,112 96,110 102,102" strokeWidth="5" />
      <path d="M66,116 C78,122 92,122 100,116" strokeWidth="5" />
      {/* Thumb */}
      <path d="M50,64 C40,50 48,38 62,42 C70,45 72,54 66,62" fill={PEACH} strokeWidth="5" />
      {/* Motion ticks — the point, emphasized */}
      <path d="M158,52 L166,44 M160,76 L170,76 M158,100 L166,108" strokeWidth="5" stroke={ORANGE} />
    </svg>
  );
}

/** A letter, gilded by hand — an illuminated initial as a maker's mark. */
export function GildedLetterArt({ className = '' }) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      fill="none"
      stroke={INK}
      strokeWidth="6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Outer + inner outlines of the ring */}
      <circle cx="100" cy="100" r="70" strokeWidth="5" />
      <circle cx="100" cy="100" r="52" strokeWidth="5" />
      {/* The gilded band */}
      <circle cx="100" cy="100" r="61" stroke={ORANGE} strokeWidth="17" />
      {/* Hand-laid shine on the gold */}
      <path d="M56,64 A61,61 0 0 1 92,40" stroke="#FFFFFF" strokeWidth="7" />
      {/* Flourish leaves at the diagonals */}
      <path d="M42,42 C54,40 62,48 60,60 C48,62 40,54 42,42 Z" fill={ORANGE} strokeWidth="5" />
      <path d="M158,42 C160,54 152,62 140,60 C138,48 146,40 158,42 Z" fill={ORANGE} strokeWidth="5" />
      <path d="M42,158 C40,146 48,138 60,140 C62,152 54,160 42,158 Z" fill={ORANGE} strokeWidth="5" />
      <path d="M158,158 C146,160 138,152 140,140 C152,138 160,146 158,158 Z" fill={ORANGE} strokeWidth="5" />
      {/* Center dot + orbit ticks */}
      <circle cx="100" cy="100" r="9" fill={INK} stroke="none" />
      <path d="M100,44 L100,34 M100,156 L100,166 M44,100 L34,100 M156,100 L166,100" strokeWidth="5" stroke={ORANGE} />
    </svg>
  );
}

/** Person holding a giant envelope — say hello, physically. */
export function EnvelopePersonArt({ className = '' }) {
  return (
    <svg
      viewBox="0 0 320 300"
      className={className}
      fill="none"
      stroke={INK}
      strokeWidth="6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Envelope */}
      <rect x="128" y="118" width="172" height="120" rx="12" fill="#FFFFFF" />
      <path d="M128,132 L214,196 L300,132" strokeWidth="6" />
      {/* Person peeking from behind-left */}
      <circle cx="78" cy="96" r="26" fill="#8A5A3B" />
      <path d="M54,90 C56,68 84,64 100,78" fill={INK} stroke={INK} strokeWidth="2" />
      <circle cx="72" cy="98" r="3.2" fill="#FFFFFF" stroke="none" />
      <circle cx="88" cy="98" r="3.2" fill="#FFFFFF" stroke="none" />
      <path d="M74,110 Q81,117 88,109" stroke="#FFFFFF" strokeWidth="4" />
      {/* Body behind envelope */}
      <path d="M54,126 C48,152 48,190 54,216 L110,216 C116,190 116,152 110,126 Z" fill={ORANGE} />
      {/* Arms hugging the envelope */}
      <path d="M110,150 C136,144 168,148 186,160" strokeWidth="11" />
      <path d="M186,160 C214,176 250,176 278,164" strokeWidth="11" />
      <circle cx="280" cy="163" r="9" fill="#8A5A3B" strokeWidth="5" />
      {/* Legs */}
      <path d="M70,216 L62,274" stroke={INK} strokeWidth="11" />
      <path d="M96,216 L106,274" stroke={INK} strokeWidth="11" />
      <path d="M50,278 L74,278" strokeWidth="13" />
      <path d="M98,278 L122,278" strokeWidth="13" />
      {/* Heart flap accent */}
      <path d="M214,196 L214,226" strokeWidth="5" stroke={ORANGE} />
    </svg>
  );
}
