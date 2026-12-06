/*
 * Isometric drawing helpers shared by the RTP graphics.
 * World axes: +X goes right-down, +Y goes left-down, +Z goes up.
 * Coordinates are rounded so server and browser render identical markup.
 */

export const C30 = Math.cos(Math.PI / 6);
export type P3 = [number, number, number];

export const r2 = (n: number) => Math.round(n * 100) / 100;

export function iso(ox: number, oy: number) {
  const pt = ([x, y, z]: P3) => [r2(ox + (x - y) * C30), r2(oy + (x + y) * 0.5 - z)] as const;
  const path = (pts: P3[], close = true) =>
    pts
      .map(pt)
      .map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`)
      .join("") + (close ? "Z" : "");
  const line = (a: P3, b: P3) => path([a, b], false);
  return { pt, path, line };
}
export type Iso = ReturnType<typeof iso>;

/** Colour roles inside graphics. */
export const G = {
  bg: "var(--color-bg)",
  surface: "var(--color-surface)",
  line: "var(--color-line)",
  fg: "var(--color-fg)",
  muted: "var(--color-muted)",
  brand: "var(--color-brand)",
};

export function Box({
  at,
  a,
  b = a,
  h = a,
  o,
  top = G.bg,
  left = G.bg,
  right = G.bg,
  stroke = G.fg,
  width = 1.25,
  className,
}: {
  at: P3;
  /** Size along X */
  a: number;
  /** Size along Y */
  b?: number;
  h?: number;
  o: Iso;
  top?: string;
  left?: string;
  right?: string;
  stroke?: string;
  width?: number;
  className?: string;
}) {
  const [x, y, z] = at;
  return (
    <g stroke={stroke} strokeWidth={width} strokeLinejoin="round" className={className}>
      <path className="hl" d={o.path([[x, y + b, z], [x + a, y + b, z], [x + a, y + b, z + h], [x, y + b, z + h]])} fill={left} />
      <path className="hl" d={o.path([[x + a, y, z], [x + a, y + b, z], [x + a, y + b, z + h], [x + a, y, z + h]])} fill={right} />
      <path className="hl" d={o.path([[x, y, z + h], [x + a, y, z + h], [x + a, y + b, z + h], [x, y + b, z + h]])} fill={top} />
    </g>
  );
}

/** Points on an iso circle (in the XY plane at height z) for t in [t0, t1]. */
export function arc(o: Iso, cx: number, cy: number, r: number, z: number, t0: number, t1: number, steps = 48): P3[] {
  const pts: P3[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = t0 + ((t1 - t0) * i) / steps;
    pts.push([cx + r * Math.cos(t), cy + r * Math.sin(t), z]);
  }
  return pts;
}
