/**
 * Stylised night map of Dhaka used as the landing page hero picture.
 * Pure SVG, no client code. Districts and pins are illustrative, not live data.
 */

const districts = [
  { name: "Uttara", x: 430, y: 62 },
  { name: "Mirpur", x: 212, y: 70 },
  { name: "Gulshan", x: 452, y: 214 },
  { name: "Tejgaon", x: 372, y: 280 },
  { name: "Dhanmondi", x: 176, y: 336 },
  { name: "Motijheel", x: 392, y: 352 },
  { name: "Old Dhaka", x: 270, y: 446 },
];

type Pin = { x: number; y: number; level: "high" | "medium" | "low" };

const pins: Pin[] = [
  { x: 212, y: 176, level: "high" },
  { x: 404, y: 96, level: "low" },
  { x: 470, y: 250, level: "medium" },
  { x: 330, y: 300, level: "low" },
  { x: 212, y: 372, level: "medium" },
  { x: 372, y: 382, level: "high" },
  { x: 300, y: 430, level: "medium" },
  { x: 112, y: 270, level: "low" },
  { x: 520, y: 150, level: "low" },
];

const pinColor: Record<Pin["level"], string> = {
  high: "#ff6b4a",
  medium: "#f5b748",
  low: "#2fd3bd",
};

const LENS = { x: 212, y: 176, r: 84 };

export function CityMap({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 600 520"
      className={className}
      role="img"
      aria-labelledby="city-map-title"
    >
      <title id="city-map-title">
        Illustrated night map of Dhaka with sample incident reports and a lens over Mirpur
      </title>
      <defs>
        <pattern id="cm-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0H0V24" fill="none" stroke="#1d3236" strokeWidth="1" />
        </pattern>
        <radialGradient id="cm-heat-hot">
          <stop offset="0%" stopColor="#ff6b4a" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#ff6b4a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="cm-heat-cool">
          <stop offset="0%" stopColor="#2fd3bd" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#2fd3bd" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="cm-fade" cx="50%" cy="45%" r="62%">
          <stop offset="70%" stopColor="#0b1416" stopOpacity="0" />
          <stop offset="100%" stopColor="#0b1416" stopOpacity="1" />
        </radialGradient>
        <clipPath id="cm-lens">
          <circle cx={LENS.x} cy={LENS.y} r={LENS.r - 3} />
        </clipPath>

        {/* Streets, water and blocks, reused inside the lens */}
        <g id="cm-streets">
          <path
            d="M-20 402C70 380 118 462 214 470S372 486 430 540"
            fill="none"
            stroke="#123f4f"
            strokeWidth="34"
            strokeLinecap="round"
          />
          <path
            d="M560 -10C540 90 590 170 560 260S600 420 620 470"
            fill="none"
            stroke="#123f4f"
            strokeWidth="22"
            strokeLinecap="round"
          />
          <ellipse cx="440" cy="190" rx="16" ry="44" fill="#123f4f" transform="rotate(-18 440 190)" />
          <ellipse cx="236" cy="300" rx="26" ry="12" fill="#123f4f" />
          <g fill="none" stroke="#2a4a4f" strokeLinecap="round">
            <path d="M150 -10L196 150L232 300L258 540" strokeWidth="6" />
            <path d="M-10 196L170 182L330 208L620 186" strokeWidth="6" />
            <path d="M380 -10L362 160L338 300L346 540" strokeWidth="5" />
            <path d="M-10 300L232 300L338 300L620 330" strokeWidth="4" />
            <path d="M80 -10L120 220L90 420" strokeWidth="3" />
            <path d="M196 150L300 90L380 70L620 40" strokeWidth="3" />
            <path d="M232 300L300 380L346 420L460 470" strokeWidth="3" />
            <path d="M470 -10L482 200L470 360L500 540" strokeWidth="3" />
          </g>
          <g fill="#152629">
            <rect x="204" y="200" width="22" height="16" rx="2" />
            <rect x="232" y="196" width="18" height="22" rx="2" />
            <rect x="176" y="150" width="14" height="22" rx="2" />
            <rect x="214" y="132" width="26" height="14" rx="2" />
            <rect x="246" y="150" width="16" height="18" rx="2" />
            <rect x="160" y="196" width="22" height="14" rx="2" />
            <rect x="388" y="320" width="22" height="18" rx="2" />
            <rect x="300" y="230" width="18" height="18" rx="2" />
            <rect x="420" y="380" width="26" height="16" rx="2" />
            <rect x="150" y="330" width="16" height="20" rx="2" />
          </g>
        </g>
      </defs>

      <rect width="600" height="520" fill="#0b1416" />
      <rect width="600" height="520" fill="url(#cm-grid)" />

      <circle cx="210" cy="180" r="120" fill="url(#cm-heat-hot)" />
      <circle cx="372" cy="376" r="96" fill="url(#cm-heat-hot)" />
      <circle cx="420" cy="100" r="90" fill="url(#cm-heat-cool)" />
      <circle cx="480" cy="250" r="80" fill="url(#cm-heat-cool)" />

      <use href="#cm-streets" />

      <g
        fontSize="12"
        fontWeight="500"
        fill="#7f9b98"
        style={{ letterSpacing: "0.02em" }}
      >
        {districts.map((d) => (
          <text key={d.name} x={d.x} y={d.y} textAnchor="middle">
            {d.name}
          </text>
        ))}
      </g>

      {pins.map((p, i) => (
        <g key={i}>
          <circle
            cx={p.x}
            cy={p.y}
            r="10"
            fill={pinColor[p.level]}
            opacity="0.35"
            className="origin-center [transform-box:fill-box] motion-safe:animate-ping"
            style={{ animationDelay: `${(i % 4) * 0.6}s`, animationDuration: "2.6s" }}
          />
          <circle cx={p.x} cy={p.y} r="5" fill={pinColor[p.level]} />
          <circle cx={p.x} cy={p.y} r="2" fill="#0b1416" />
        </g>
      ))}

      {/* Lens over Mirpur */}
      <g clipPath="url(#cm-lens)">
        <rect
          x={LENS.x - LENS.r}
          y={LENS.y - LENS.r}
          width={LENS.r * 2}
          height={LENS.r * 2}
          fill="#0e1b1d"
        />
        <g transform={`translate(${LENS.x} ${LENS.y}) scale(2) translate(${-LENS.x} ${-LENS.y})`}>
          <rect width="600" height="520" fill="url(#cm-grid)" opacity="0.6" />
          <use href="#cm-streets" />
          <circle cx={LENS.x} cy={LENS.y} r="9" fill="#ff6b4a" opacity="0.3" />
          <circle cx={LENS.x} cy={LENS.y} r="5" fill="#ff6b4a" />
          <circle cx={LENS.x} cy={LENS.y} r="2" fill="#0e1b1d" />
        </g>
      </g>
      <circle
        cx={LENS.x}
        cy={LENS.y}
        r={LENS.r}
        fill="none"
        stroke="#2fd3bd"
        strokeWidth="4"
      />
      <circle
        cx={LENS.x}
        cy={LENS.y}
        r={LENS.r + 9}
        fill="none"
        stroke="#2fd3bd"
        strokeOpacity="0.25"
        strokeWidth="1.5"
        strokeDasharray="3 7"
      />
      <path
        d={`M${LENS.x + 62} ${LENS.y + 62}L${LENS.x + 108} ${LENS.y + 108}`}
        stroke="#2fd3bd"
        strokeWidth="12"
        strokeLinecap="round"
      />

      <rect width="600" height="520" fill="url(#cm-fade)" pointerEvents="none" />
    </svg>
  );
}
