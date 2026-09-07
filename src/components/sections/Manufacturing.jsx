import React from "react";
import { smtCapacity } from "@/data/content";

// Generates the four pin rows (top/bottom/left/right) for a QFP-style chip package.
function chipPins(x, y, w, h, count) {
  const pins = [];
  const inset = 12;
  const step = (Math.min(w, h) - inset * 2) / (count - 1);
  for (let i = 0; i < count; i++) {
    const t = i * step + inset;
    pins.push({ x: x + t - 1.5, y: y - 6, w: 3, h: 6 }); // top
    pins.push({ x: x + t - 1.5, y: y + h, w: 3, h: 6 }); // bottom
    pins.push({ x: x - 6, y: y + t - 1.5, w: 6, h: 3 }); // left
    pins.push({ x: x + w, y: y + t - 1.5, w: 6, h: 3 }); // right
  }
  return pins;
}

const MAIN_CHIP = { x: 66, y: 66, w: 92, h: 92 };
const SUB_CHIP = { x: 236, y: 236, w: 62, h: 62 };
const MAIN_PINS = chipPins(MAIN_CHIP.x, MAIN_CHIP.y, MAIN_CHIP.w, MAIN_CHIP.h, 6);
const SUB_PINS = chipPins(SUB_CHIP.x, SUB_CHIP.y, SUB_CHIP.w, SUB_CHIP.h, 4);

const BGA_GRID = (() => {
  const grid = [];
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 5; c++) {
      grid.push({ cx: 262 + c * 15, cy: 60 + r * 15 });
    }
  }
  return grid;
})();

const EDGE_FINGERS = [...Array(10)].map((_, i) => 96 + i * 18);
const VIAS = [
  [210, 150],
  [110, 210],
  [190, 236],
  [160, 330],
  [280, 180],
];

function BoardMark() {
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="pcbBody" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0e4a34" />
          <stop offset="55%" stopColor="#0a3626" />
          <stop offset="100%" stopColor="#062318" />
        </linearGradient>
        <linearGradient id="pcbSheen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.10" />
          <stop offset="20%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="chipBody" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2b2f34" />
          <stop offset="100%" stopColor="#14171a" />
        </linearGradient>
        <linearGradient id="fingerGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="hsl(var(--copper-soft))" />
          <stop offset="100%" stopColor="hsl(var(--copper))" />
        </linearGradient>
      </defs>

      {/* board substrate */}
      <rect x="20" y="20" width="360" height="360" rx="18" fill="url(#pcbBody)" />
      <rect x="20" y="20" width="360" height="360" rx="18" fill="url(#pcbSheen)" />
      <rect x="20.75" y="20.75" width="358.5" height="358.5" rx="17.5" fill="none" stroke="#ffffff" strokeOpacity="0.08" />

      {/* mounting holes */}
      {[[44, 44], [356, 44], [44, 356], [356, 356]].map(([cx, cy], i) => (
        <g key={`hole-${i}`}>
          <circle cx={cx} cy={cy} r="7" fill="#062318" stroke="hsl(var(--copper) / 0.7)" strokeWidth="1.5" />
          <circle cx={cx} cy={cy} r="2.4" fill="#062318" />
        </g>
      ))}

      {/* copper routing */}
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M158 90 H210 V150 H340" stroke="hsl(var(--copper-soft))" strokeWidth="2" strokeOpacity="0.85" />
        <path d="M110 158 V210 H60 V300" stroke="hsl(var(--copper))" strokeWidth="2" strokeOpacity="0.7" />
        <path d="M158 130 H190 V236" stroke="hsl(var(--copper-soft))" strokeWidth="1.6" strokeOpacity="0.6" />
        <path d="M236 260 H160 V330 H105" stroke="hsl(var(--copper))" strokeWidth="1.6" strokeOpacity="0.6" />
        <path d="M280 236 V180 H340 V120" stroke="hsl(var(--copper-soft))" strokeWidth="1.6" strokeOpacity="0.5" />
      </g>
      {VIAS.map(([cx, cy], i) => (
        <circle key={`via-${i}`} cx={cx} cy={cy} r="2.6" fill="hsl(var(--copper))" stroke="#062318" strokeWidth="1" />
      ))}

      {/* BGA package, top right */}
      <rect x="254" y="52" width="88" height="88" rx="4" fill="none" stroke="#ffffff" strokeOpacity="0.14" strokeDasharray="2 3" />
      {BGA_GRID.map((b, i) => (
        <circle key={`bga-${i}`} cx={b.cx} cy={b.cy} r="2.2" fill="hsl(var(--copper))" fillOpacity="0.85" />
      ))}

      {/* passive components (resistor / capacitor chips) */}
      <rect x="52" y="248" width="16" height="9" rx="1.5" fill="#d9c69c" stroke="#8a765a" strokeWidth="0.75" />
      <rect x="292" y="300" width="9" height="16" rx="1.5" fill="#d9c69c" stroke="#8a765a" strokeWidth="0.75" />
      <rect x="120" y="330" width="16" height="9" rx="1.5" fill="#d9c69c" stroke="#8a765a" strokeWidth="0.75" />

      {/* main QFP package */}
      {MAIN_PINS.map((p, i) => (
        <rect key={`mp-${i}`} x={p.x} y={p.y} width={p.w} height={p.h} fill="hsl(var(--copper))" />
      ))}
      <rect x={MAIN_CHIP.x} y={MAIN_CHIP.y} width={MAIN_CHIP.w} height={MAIN_CHIP.h} rx="6" fill="url(#chipBody)" stroke="#ffffff" strokeOpacity="0.12" />
      <rect
        x={MAIN_CHIP.x + 10}
        y={MAIN_CHIP.y + 10}
        width={MAIN_CHIP.w - 20}
        height={MAIN_CHIP.h - 20}
        rx="2"
        fill="none"
        stroke="#ffffff"
        strokeOpacity="0.1"
      />
      <circle cx={MAIN_CHIP.x + 12} cy={MAIN_CHIP.y + 12} r="2" fill="#ffffff" fillOpacity="0.35" />

      {/* secondary QFN package */}
      {SUB_PINS.map((p, i) => (
        <rect key={`sp-${i}`} x={p.x} y={p.y} width={p.w} height={p.h} fill="hsl(var(--copper) / 0.8)" />
      ))}
      <rect x={SUB_CHIP.x} y={SUB_CHIP.y} width={SUB_CHIP.w} height={SUB_CHIP.h} rx="5" fill="url(#chipBody)" stroke="#ffffff" strokeOpacity="0.12" />

      {/* edge connector */}
      <rect x="20" y="350" width="360" height="4" fill="#062318" opacity="0.4" />
      {EDGE_FINGERS.map((x, i) => (
        <rect key={`f-${i}`} x={x} y="352" width="10" height="24" rx="1.5" fill="url(#fingerGrad)" />
      ))}

      {/* silkscreen label */}
      <text
        x="44"
        y="196"
        fontFamily="'IBM Plex Mono', monospace"
        fontSize="8.5"
        letterSpacing="0.05em"
        fill="#ffffff"
        fillOpacity="0.3"
      >
        CODAS · SMT-01
      </text>

      {/* status LED, pulses in the site's live brand colour */}
      <circle cx="340" cy="330" r="9" fill="hsl(var(--brand) / 0.18)" />
      <circle
        cx="340"
        cy="330"
        r="4"
        fill="hsl(var(--brand))"
        className="animate-pulseDot"
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
      />
    </svg>
  );
}

export default function Manufacturing() {
  return (
    <section id="manufacturing" className="py-20 md:py-28 border-t border-edge/20">
      <div className="container grid lg:grid-cols-[1fr_0.85fr] gap-14 items-center">
        <div>
          <p className="eyebrow">Upcoming SMT capacity</p>
          <h2 className="mt-3 font-display text-3xl md:text-4xl text-ink leading-tight text-balance">
            A double-sided SMT line built for high-mix electronics.
          </h2>
          <p className="mt-5 text-ink-muted leading-relaxed max-w-lg">
            Our surface-mount line is being scaled for high-mix,
            medium-volume production — from fine-pitch 0402 passives to
            BGA, QFN and QFP packages — to supply our own telecom and
            defence communication products, and to take on third-party
            contract manufacturing.
          </p>

          <dl className="mt-10 grid sm:grid-cols-2 gap-x-8 gap-y-6">
            {smtCapacity.map((spec) => (
              <div key={spec.label} className="border-l-2 border-edge/25 pl-4">
                <dt className="data-label text-[10px] text-ink-faint uppercase">{spec.label}</dt>
                <dd className="mt-1.5 text-sm text-ink">{spec.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="panel rounded-xl2 p-6 aspect-square max-w-md mx-auto w-full">
          <BoardMark />
        </div>
      </div>
    </section>
  );
}