/* Small drawn ornaments shared by the seasonal pieces. All decorative. */

export const SantaHat = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 80" className={className} aria-hidden="true" focusable="false">
    <path
      d="M10 62 C14 36 32 14 58 10 C74 8 86 16 88 28 C80 22 70 22 66 30 C62 40 66 52 74 62 Z"
      fill="#D1202A"
    />
    <path d="M66 30 C70 22 80 22 88 28 C82 26 74 27 71 34 C68 42 70 52 74 62 L68 62 C63 52 62 40 66 30 Z" fill="#A3141E" />
    <rect x="4" y="55" width="76" height="17" rx="8.5" fill="#fff" />
    <rect x="4" y="55" width="76" height="17" rx="8.5" fill="none" stroke="#E4E7EB" strokeWidth="1.5" />
    <circle cx="88" cy="30" r="9" fill="#fff" stroke="#E4E7EB" strokeWidth="1.5" />
  </svg>
);

export const Sparkle = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
    <path d="M20 0 C21.5 13 27 18.5 40 20 C27 21.5 21.5 27 20 40 C18.5 27 13 21.5 0 20 C13 18.5 18.5 13 20 0 Z" fill="currentColor" />
  </svg>
);

/** The green satin bow with gold edging from the Christmas artwork. */
export const GiftBow = ({ className }: { className?: string }) => (
  <svg viewBox="-6 -4 212 194" className={className} aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="bow-loop" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#7AD63F" />
        <stop offset="1" stopColor="#2E9A2A" />
      </linearGradient>
      <linearGradient id="bow-tail" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#3FAE2C" />
        <stop offset="1" stopColor="#5CC435" />
      </linearGradient>
    </defs>
    <g stroke="#E8B54A" strokeWidth="3.2" strokeLinejoin="round">
      {/* tails, with the notched ends */}
      <path d="M92 74 L30 156 L52 150 L60 176 L106 80 Z" fill="url(#bow-tail)" />
      <path d="M108 74 L170 156 L148 150 L140 176 L94 80 Z" fill="url(#bow-tail)" />
      {/* loops */}
      <path d="M100 70 C80 30 40 0 16 20 C-2 38 10 76 40 82 C62 86 86 78 100 70 Z" fill="url(#bow-loop)" />
      <path d="M100 70 C120 30 160 0 184 20 C202 38 190 76 160 82 C138 86 114 78 100 70 Z" fill="url(#bow-loop)" />
    </g>
    {/* the shadowed inside of each loop */}
    <path d="M96 70 C78 48 46 26 28 36 C18 44 28 64 46 70 C66 75 84 72 96 70 Z" fill="#1F7A22" opacity="0.55" />
    <path d="M104 70 C122 48 154 26 172 36 C182 44 172 64 154 70 C134 75 116 72 104 70 Z" fill="#1F7A22" opacity="0.55" />
    {/* knot */}
    <rect x="89" y="58" width="22" height="26" rx="8" fill="#43B02F" stroke="#E8B54A" strokeWidth="3.2" />
    <path d="M94 62 C99 66 101 74 96 80" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="2" fill="none" strokeLinecap="round" />
  </svg>
);

/** The hand-drawn underline under the greeting. */
export const Swoosh = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 240 18" className={className} aria-hidden="true" focusable="false" fill="none">
    <path d="M4 15 C70 3 160 1 236 8" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
  </svg>
);
