/**
 * Procedural wood-grain texture (SVG turbulence). Used as an honest stand-in
 * wherever a real product photograph has not been supplied yet — it is never
 * presented as a photo of an actual Malik Faisal Plywood product.
 */

type Tone = { base: string; grain: string; figure: string };

export const tones: Record<string, Tone> = {
  birch: { base: "#e7cfa4", grain: "#9a6a35", figure: "#c49863" },
  teak: { base: "#c58c4e", grain: "#6b3f17", figure: "#a5692e" },
  walnut: { base: "#7a5537", grain: "#2e1d11", figure: "#5a3b24" },
  oak: { base: "#d9b47e", grain: "#7d5428", figure: "#b88c55" },
  mahogany: { base: "#9c5a3a", grain: "#4a2214", figure: "#7a3f25" },
  ash: { base: "#ecdcc0", grain: "#a0835a", figure: "#cbb28b" },
  pine: { base: "#e4c290", grain: "#a26a2c", figure: "#cf9f62" },
  shutter: { base: "#5b3a24", grain: "#25160c", figure: "#46301f" },
};

const toneOrder = Object.keys(tones);

function hash(input: string) {
  let h = 0;
  for (let i = 0; i < input.length; i++) h = (h * 31 + input.charCodeAt(i)) >>> 0;
  return h;
}

/** Stable tone per category slug so a category always "looks" the same. */
export function toneFor(key: string): keyof typeof tones {
  const preset: Record<string, keyof typeof tones> = {
    "commercial-plywood": "birch",
    "shuttering-plywood": "shutter",
    "marine-plywood": "mahogany",
    "flexible-plywood": "pine",
    "block-board": "oak",
    veneers: "walnut",
  };
  return preset[key] ?? (toneOrder[hash(key) % toneOrder.length] as keyof typeof tones);
}

export function GrainTexture({
  tone = "oak",
  seed = 3,
  className,
  vertical = false,
  density = 1,
}: {
  tone?: keyof typeof tones;
  seed?: number;
  className?: string;
  vertical?: boolean;
  density?: number;
}) {
  const t = tones[tone];
  const id = `grain-${tone}-${seed}-${vertical ? "v" : "h"}-${density}`;
  // Low frequency along the grain, high across it → long fibrous streaks.
  const along = (0.0045 * density).toFixed(4);
  const across = (0.11 * density).toFixed(3);
  const freq = vertical ? `${across} ${along}` : `${along} ${across}`;

  return (
    <svg
      aria-hidden="true"
      className={className}
      preserveAspectRatio="none"
      viewBox="0 0 400 300"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <filter id={`${id}-fig`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency={freq} numOctaves="2" seed={seed} />
          <feColorMatrix
            type="matrix"
            values={`0 0 0 0 ${hexToUnit(t.figure, 0)} 0 0 0 0 ${hexToUnit(t.figure, 1)} 0 0 0 0 ${hexToUnit(t.figure, 2)} 1.3 0 0 0 -0.35`}
          />
        </filter>
        <filter id={`${id}-line`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="turbulence" baseFrequency={freq} numOctaves="3" seed={seed + 7} />
          <feColorMatrix
            type="matrix"
            values={`0 0 0 0 ${hexToUnit(t.grain, 0)} 0 0 0 0 ${hexToUnit(t.grain, 1)} 0 0 0 0 ${hexToUnit(t.grain, 2)} 0 0 0 -2.4 1.05`}
          />
        </filter>
      </defs>
      <rect width="400" height="300" fill={t.base} />
      <rect width="400" height="300" filter={`url(#${id}-fig)`} opacity="0.55" />
      <rect width="400" height="300" filter={`url(#${id}-line)`} opacity="0.5" />
    </svg>
  );
}

function hexToUnit(hex: string, channel: 0 | 1 | 2) {
  const n = parseInt(hex.slice(1 + channel * 2, 3 + channel * 2), 16);
  return (n / 255).toFixed(3);
}

/**
 * Plywood cross-section: alternating veneer plies seen from the panel edge.
 * The brand's signature graphic — references how plywood is actually built.
 */
export function PlyEdge({
  plies = 7,
  className,
  tone = "birch",
}: {
  plies?: number;
  className?: string;
  tone?: keyof typeof tones;
}) {
  const t = tones[tone];
  const h = 100 / plies;
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 100 100" preserveAspectRatio="none">
      {Array.from({ length: plies }, (_, i) => (
        <g key={i} style={{ "--ply": i, "--ply-from": i % 2 ? "100%" : "-100%" } as React.CSSProperties}>
          <rect y={i * h} width="100" height={h} fill={i % 2 ? t.figure : t.base} />
          <rect y={i * h} width="100" height={Math.max(h * 0.06, 0.4)} fill={t.grain} opacity="0.55" />
        </g>
      ))}
    </svg>
  );
}
