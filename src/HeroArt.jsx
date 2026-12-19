/* Drawings for the home page hero: a brick stack, a sand heap and a cement
   bag, plus a mason's trowel and plumb line lying in the corner. */

const BRICK = { w: 124, h: 42, dx: 26, dy: -15 };
const BRICK_TONES = [
  { front: "#c4552f", top: "#dd774b", side: "#9c3e20" },
  { front: "#b94c29", top: "#d46c42", side: "#923a1d" },
  { front: "#cc6037", top: "#e48153", side: "#a34424" },
];

function Brick({ x, y, tone = 0 }) {
  const { w, h, dx, dy } = BRICK;
  const c = BRICK_TONES[tone];
  // A point on the top face: s runs along the brick, t into its depth.
  const at = (s, t) => `${x + s * w + t * dx} ${y + t * dy}`;
  return (
    <g>
      <path d={`M${x} ${y}l${dx} ${dy}h${w}l${-dx} ${-dy}z`} fill={c.top} />
      <path d={`M${at(0.3, 0.25)}L${at(0.3, 0.75)}L${at(0.7, 0.75)}L${at(0.7, 0.25)}z`} fill={c.side} opacity=".45" />
      <path d={`M${x + w} ${y}l${dx} ${dy}v${h}l${-dx} ${-dy}z`} fill={c.side} />
      <rect x={x} y={y} width={w} height={h} rx="2" fill={c.front} />
      <path d={`M${x + 3} ${y + 1.5}h${w - 6}`} stroke="#fff" strokeOpacity=".22" strokeWidth="2" />
    </g>
  );
}

export function MaterialsArt() {
  return (
    <svg className="art" viewBox="40 190 750 335" role="img" aria-label="A stack of red bricks, a heap of sand and a bag of cement">
      <defs>
        <linearGradient id="sand-fill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f5d09a" />
          <stop offset=".5" stopColor="#e3ab68" />
          <stop offset="1" stopColor="#c08042" />
        </linearGradient>
        <pattern id="sand-grain" width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="4" r="1.1" fill="#8d5523" opacity=".35" />
          <circle cx="10" cy="9" r=".9" fill="#fff" opacity=".4" />
          <circle cx="7" cy="12.5" r=".8" fill="#8d5523" opacity=".25" />
          <circle cx="12" cy="2" r=".7" fill="#8d5523" opacity=".2" />
        </pattern>
        <linearGradient id="bag-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f9a55a" />
          <stop offset=".45" stopColor="#f07f22" />
          <stop offset="1" stopColor="#c65d0f" />
        </linearGradient>
        <filter id="soft" x="-20%" y="-200%" width="140%" height="500%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>

      {/* Shadows on the ground */}
      <ellipse cx="420" cy="492" rx="350" ry="20" fill="#a2622a" opacity=".2" filter="url(#soft)" />

      {/* Sand heap */}
      <g className="art-sand">
        <path
          d="M350 480C392 452 436 372 486 300C520 252 560 222 600 222C640 222 672 252 700 300C736 362 752 420 776 478C650 496 480 496 350 480Z"
          fill="url(#sand-fill)"
        />
        <path
          d="M600 222C640 222 672 252 700 300C736 362 752 420 776 478C710 488 660 492 620 492C640 400 640 290 600 222Z"
          fill="#a1642b" opacity=".26"
        />
        <path
          d="M350 480C392 452 436 372 486 300C520 252 560 222 600 222C640 222 672 252 700 300C736 362 752 420 776 478C650 496 480 496 350 480Z"
          fill="url(#sand-grain)"
        />
        <path d="M496 300C524 262 556 236 592 230" stroke="#fde6bf" strokeWidth="5" strokeLinecap="round" opacity=".55" fill="none" />
        <circle cx="742" cy="486" r="4" fill="#c58646" />
        <circle cx="756" cy="490" r="2.5" fill="#b87a3c" />
      </g>

      {/* Brick stack */}
      <g className="art-bricks">
        <Brick x={88} y={430} tone={0} />
        <Brick x={216} y={430} tone={1} />
        <Brick x={98} y={388} tone={2} />
        <Brick x={226} y={388} tone={0} />
        <Brick x={92} y={346} tone={1} />
        <Brick x={220} y={346} tone={2} />
        <g transform="rotate(-8 205 318)">
          <Brick x={140} y={302} tone={0} />
        </g>
      </g>

      {/* Cement bag */}
      <g className="art-bag">
        <ellipse cx="482" cy="508" rx="212" ry="12" fill="#8f531f" opacity=".32" filter="url(#soft)" />
        <path
          d="M292 444C284 414 300 400 340 397C420 391 560 391 628 397C666 401 682 418 674 446C682 476 666 500 626 504C540 512 410 512 336 505C296 501 282 476 292 444Z"
          fill="url(#bag-fill)"
        />
        <path d="M318 418C380 404 590 404 650 420C600 434 370 436 318 418Z" fill="#ffd2a3" opacity=".3" />
        <path d="M290 456C380 474 584 474 678 454" stroke="#b9560b" strokeWidth="3" fill="none" />
        <path d="M290 453C380 471 584 471 678 451" stroke="#ffc58f" strokeWidth="1.4" fill="none" opacity=".7" />
        <path d="M308 408C298 440 300 472 312 498M656 408C664 440 662 472 650 498" stroke="#b9560b" strokeWidth="2" strokeDasharray="4 5" fill="none" />
        <g transform="translate(482 424)">
          <rect x="-82" y="-20" width="164" height="38" rx="6" fill="#0b1b3a" />
          <text y="2" textAnchor="middle" fill="#fff" fontSize="18" fontWeight="800" letterSpacing="3">CEMENT</text>
          <text y="13" textAnchor="middle" fill="#f9a55a" fontSize="8" fontWeight="700" letterSpacing="1.6">OPC 53 GRADE · 50 KG</text>
        </g>
        <g transform="translate(588 472) rotate(-4)">
          <rect width="38" height="26" rx="3" fill="#f8e7cd" />
          <text x="19" y="17" textAnchor="middle" fill="#0b1b3a" fontSize="10" fontWeight="800">50kg</text>
        </g>
      </g>

      {/* Sparks */}
      <g className="art-sparks" stroke="#f07f22" strokeWidth="7" strokeLinecap="round">
        <path d="M118 282l-22-10" />
        <path d="M130 262l-12-20" />
        <path d="M152 254l2-22" />
      </g>
    </svg>
  );
}

export function TrowelProp({ className }) {
  return (
    <svg className={className} viewBox="0 0 420 150" aria-hidden="true">
      <defs>
        <linearGradient id="steel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e3e8ec" />
          <stop offset=".55" stopColor="#aab3bc" />
          <stop offset="1" stopColor="#7f8a95" />
        </linearGradient>
        <linearGradient id="brass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fbe39a" />
          <stop offset=".5" stopColor="#d9a73f" />
          <stop offset="1" stopColor="#9c6f1c" />
        </linearGradient>
        <filter id="prop-soft" x="-20%" y="-200%" width="140%" height="500%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
      </defs>

      <ellipse cx="230" cy="122" rx="190" ry="9" fill="#a2622a" opacity=".22" filter="url(#prop-soft)" />

      {/* String line from the handle to the plumb bob */}
      <path
        d="M30 84C8 92 6 118 34 122C70 128 92 92 120 104C146 116 136 138 166 132"
        stroke="#f07f22" strokeWidth="3" fill="none" strokeLinecap="round"
      />

      <g transform="translate(20 82) rotate(-9)">
        <rect x="0" y="-11" width="112" height="22" rx="11" fill="#13254a" />
        <rect x="8" y="-7" width="90" height="4" rx="2" fill="#fff" opacity=".18" />
        <rect x="106" y="-9.5" width="15" height="19" rx="3" fill="#f07f22" />
        <path d="M121-3H142Q150-3 152 6L155 16H148L144 7Q142 3 138 3H121Z" fill="#6f7a85" />
        <path d="M150-16Q258-9 372 7Q258 28 150 36Q141 10 150-16Z" fill="url(#steel)" />
        <path d="M156-10Q258-4 356 7" stroke="#fff" strokeWidth="2" opacity=".6" fill="none" />
      </g>

      {/* Plumb bob */}
      <g transform="translate(166 132) rotate(-62)">
        <rect x="-7" y="-4" width="14" height="10" rx="2" fill="url(#brass)" />
        <path d="M-9 6H9L0 30Z" fill="url(#brass)" />
        <path d="M-4 8L-1 22" stroke="#fff" strokeWidth="1.6" opacity=".55" />
      </g>
    </svg>
  );
}
