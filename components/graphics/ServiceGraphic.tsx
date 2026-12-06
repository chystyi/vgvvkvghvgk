"use client";

import type { CSSProperties, ReactNode } from "react";
import type { ServiceKey } from "@/content/services";
import { usePrefersReducedMotion, useViewport } from "@/lib/hooks";

/*
 * Four service compositions in one isometric language: an iso floor grid,
 * light 1px edges, black and shaded faces and exactly one red
 * element. Each is complete as a static image; motion is an intro on first
 * view plus a quiet hover response when placed inside a `.group` link.
 */

const W = 480;
const H = 360;
const d = (sec: number, extra?: Record<string, string>) => ({ "--d": `${sec}s`, ...extra }) as CSSProperties;

export function ServiceGraphic({ kind, className = "", fill = false }: { kind: ServiceKey; className?: string; fill?: boolean }) {
  const [ref, view] = useViewport<HTMLDivElement>(0.25);
  const reduced = usePrefersReducedMotion();
  const live = view.visible && !reduced;
  return (
    <div ref={ref} data-anim="" data-in={view.entered ? "" : undefined} className={`overflow-hidden ${className}`}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className={fill ? "block h-full w-full overflow-visible" : "block h-auto w-full"}
        aria-hidden="true"
        fill="none"
      >
        <Grid id={`sg-${kind}`} />
        {kind === "automation" && <Automation />}
        {kind === "ai" && <Ai />}
        {kind === "ecommerce" && <Commerce live={live} />}
        {kind === "development" && <Development />}
      </svg>
    </div>
  );
}

/** Isometric floor lattice covering the whole canvas (and beyond, for cropped layouts). */
function Grid({ id }: { id: string }) {
  const o = iso(W / 2, H / 2);
  const lines: string[] = [];
  for (let k = -640; k <= 640; k += 40) {
    lines.push(o.line([k, -640, 0], [k, 640, 0]));
    lines.push(o.line([-640, k, 0], [640, k, 0]));
  }
  return <path id={id} d={lines.join("")} stroke="var(--color-line)" strokeOpacity="0.7" strokeWidth="1" className="a-fade" style={d(0)} />;
}

/* ---- 1. Automation: loose blocks become one wired system --------------- */

function Automation() {
  const o = iso(240, 200);
  const s = 40;
  const xs = [-100, 0, 100];
  const ys = [-50, 50];
  // Screen-space offsets the blocks start from before they snap into place.
  const scatter = [
    [-30, -26],
    [22, -38],
    [34, 10],
    [-26, 30],
    [18, 36],
    [40, -18],
  ];
  const blocks = ys.flatMap((y) => xs.map((x) => ({ x, y }))).sort((p, q) => p.x + p.y - (q.x + q.y));
  const wires = [
    ...ys.map((y) => o.line([xs[0], y, 0], [xs[2], y, 0])),
    ...xs.map((x) => o.line([x, ys[0], 0], [x, ys[1], 0])),
  ];
  return (
    <g>
      <g stroke="var(--color-muted)" strokeWidth="1.25" className="transition-[stroke] duration-500 group-hover:stroke-[var(--color-fg)]">
        {wires.map((w, i) => (
          <path key={i} d={w} pathLength={1} className="a-draw" style={d(0.9 + i * 0.06)} />
        ))}
      </g>
      {blocks.map((p, i) => {
        const [fx, fy] = scatter[i];
        const red = p.x === 0 && p.y === -50;
        return (
          <g key={`${p.x}${p.y}`} className="a-move" style={d(0.15 + i * 0.05, { "--fx": `${fx}px`, "--fy": `${fy}px` })}>
            <Cube at={[p.x - s / 2, p.y - s / 2, 0]} a={s} o={o} right={red ? "brand" : "ink"} left={red ? "brand" : "white"} top={red ? "brand" : "white"} />
          </g>
        );
      })}
    </g>
  );
}

/* ---- 2. AI: scattered information passes a plane and becomes order ----- */

/** Deterministic integer hash in [0, 1): identical on server and client. */
function hash(i: number) {
  let h = (i + 0x9e3779b9) | 0;
  h = Math.imul(h ^ (h >>> 16), 0x85ebca6b);
  h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

function Ai() {
  const o = iso(250, 238);
  const noise: ReactNode[] = [];
  for (let i = 0; i < 30; i++) {
    const [px, py] = o.pt([-170 + hash(i) * 130, -70 + hash(i + 50) * 140, hash(i + 100) * 90]);
    const r = [1.2, 1.8, 2.6, 3.4][Math.floor(hash(i + 150) * 4)];
    noise.push(<circle key={i} cx={px} cy={py} r={r} fill="var(--color-muted)" className="a-fade" style={d(0.1 + hash(i + 200) * 0.5)} />);
  }
  const lattice: ReactNode[] = [];
  const X = [40, 80, 120, 160];
  const Y = [-60, -20, 20, 60];
  const Z = [20, 55, 90];
  X.forEach((x, xi) =>
    Y.forEach((y) =>
      Z.forEach((z) => {
        const [px, py] = o.pt([x, y, z]);
        const signal = y === 20 && z === 55;
        lattice.push(
          signal ? (
            <rect key={`${x}${y}${z}`} x={px - 4} y={py - 4} width="8" height="8" fill="var(--color-brand)" stroke="var(--color-fg)" strokeWidth="1" className="a-scale" style={d(1.1 + xi * 0.08)} />
          ) : (
            <circle key={`${x}${y}${z}`} cx={px} cy={py} r="1.9" fill="var(--color-fg)" className="a-fade" style={d(0.8 + xi * 0.06)} />
          ),
        );
      }),
    ),
  );
  const plane = o.path([[0, -80, 0], [0, 80, 0], [0, 80, 100], [0, -80, 100]]);
  const box = [
    o.path([[20, -80, 0], [180, -80, 0], [180, 80, 0], [20, 80, 0]]),
    o.path([[20, -80, 100], [180, -80, 100], [180, 80, 100], [20, 80, 100]]),
    o.line([180, -80, 0], [180, -80, 100]),
    o.line([180, 80, 0], [180, 80, 100]),
    o.line([20, 80, 0], [20, 80, 100]),
  ].join("");
  return (
    <g>
      <g className="transition-opacity duration-500 group-hover:opacity-50">{noise}</g>
      <path d={plane} fill="var(--color-surface)" fillOpacity="0.85" stroke="var(--color-fg)" strokeWidth="1.25" className="a-fade" style={d(0.5)} />
      <path d={box} stroke="var(--color-muted)" strokeOpacity="0.6" strokeWidth="1" strokeDasharray="3 4" className="a-fade" style={d(0.7)} />
      {lattice}
      <path d={o.line([0, 20, 55], [180, 20, 55])} stroke="var(--color-brand)" strokeWidth="1.25" pathLength={1} className="a-draw" style={d(1)} />
    </g>
  );
}

/* ---- Isometric helpers --------------------------------------------------- */

const C30 = Math.cos(Math.PI / 6);
type P3 = [number, number, number];

const r2 = (n: number) => Math.round(n * 100) / 100;

function iso(ox: number, oy: number) {
  const pt = ([x, y, z]: P3) => [r2(ox + (x - y) * C30), r2(oy + (x + y) * 0.5 - z)] as const;
  const path = (pts: P3[], close = true) =>
    pts
      .map(pt)
      .map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`)
      .join("") + (close ? "Z" : "");
  const poly = (pts: P3[]) => path(pts);
  const line = (a: P3, b: P3) => path([a, b], false);
  return { pt, poly, path, line };
}

function Cube({
  at,
  a,
  h = a,
  o,
  right = "white",
  top = "white",
  left = "white",
  stroke = "var(--color-fg)",
}: {
  at: P3;
  a: number;
  h?: number;
  o: ReturnType<typeof iso>;
  right?: string;
  top?: string;
  left?: string;
  stroke?: string;
}) {
  const [x, y, z] = at;
  const c = (v: string) => (v === "ink" ? "var(--color-line)" : v === "brand" ? "var(--color-brand)" : "var(--color-bg)");
  return (
    <g stroke={stroke} strokeWidth="1.25" strokeLinejoin="round">
      <path d={o.poly([[x, y + a, z], [x + a, y + a, z], [x + a, y + a, z + h], [x, y + a, z + h]])} fill={c(left)} />
      <path d={o.poly([[x + a, y, z], [x + a, y + a, z], [x + a, y + a, z + h], [x + a, y, z + h]])} fill={c(right)} />
      <path d={o.poly([[x, y, z + h], [x + a, y, z + h], [x + a, y + a, z + h], [x, y + a, z + h]])} fill={c(top)} />
    </g>
  );
}

/* ---- 3. E-commerce: order, stock and shipment on one line ---------------- */

function Commerce({ live }: { live: boolean }) {
  const o = iso(162, 105);
  const lineY = 112;
  const [ax, ay] = o.pt([-30, lineY, 0]);
  const [bx, by] = o.pt([330, lineY, 0]);
  // Red unit: rests at the middle station; travels the line when visible.
  const stations = [30, 140, 250];
  const unit = 22;
  const shift = (x: number) => {
    const dx = x - stations[1];
    return `${(dx * C30).toFixed(1)}px, ${(dx * 0.5).toFixed(1)}px`;
  };
  return (
    <g>
      {/* Floor guides */}
      <g stroke="var(--color-muted)" strokeWidth="1" opacity="0.5">
        <path d={o.poly([[-20, -16, 0], [320, -16, 0], [320, 136, 0], [-20, 136, 0]])} strokeDasharray="3 5" className="a-fade" style={d(0.1)} />
      </g>
      <path d={`M${ax} ${ay}L${bx} ${by}`} stroke="var(--color-fg)" strokeWidth="1.25" pathLength={1} className="a-draw" style={d(0.3)} />
      {stations.map((x, i) => {
        const [sx, sy] = o.pt([x, lineY, 0]);
        return <rect key={x} x={sx - 3} y={sy - 3} width="6" height="6" fill="var(--color-fg)" className="a-fade" style={d(0.5 + i * 0.1)} />;
      })}

      {/* Order: an open outline */}
      <g className="a-fade" style={d(0.4)}>
        <Cube at={[0, 0, 0]} a={60} o={o} />
        <path d={o.poly([[12, 12, 60], [48, 12, 60], [48, 48, 60], [12, 48, 60]])} stroke="var(--color-fg)" strokeWidth="1" strokeDasharray="2 3" />
      </g>
      {/* Stock: a stack of identical units */}
      <g className="a-fade" style={d(0.55)}>
        {[
          [110, 0, 0],
          [142, 0, 0],
          [110, 32, 0],
          [142, 32, 0],
          [110, 0, 30],
          [142, 0, 30],
          [110, 32, 30],
        ].map((p, i) => (
          <Cube key={i} at={p as P3} a={30} o={o} right={i % 3 === 0 ? "ink" : "white"} />
        ))}
      </g>
      {/* Shipment: a closed, taped box */}
      <g className="a-fade" style={d(0.7)}>
        <Cube at={[220, 0, 0]} a={62} h={52} o={o} right="ink" />
        <path d={`M${o.pt([220, 31, 52]).join(" ")}L${o.pt([282, 31, 52]).join(" ")}`} stroke="var(--color-fg)" strokeWidth="1.25" />
      </g>

      {/* The unit that moves through all three */}
      <g
        className={live ? "commerce-unit" : undefined}
        style={
          {
            "--s0": shift(stations[0]),
            "--s2": shift(stations[2]),
            transform: live ? undefined : "none",
          } as CSSProperties
        }
      >
        <g className="a-scale" style={d(1)}>
          <Cube at={[stations[1] - unit / 2, lineY - unit / 2, 0]} a={unit} o={o} right="brand" top="white" left="brand" stroke="var(--color-brand)" />
        </g>
      </g>
    </g>
  );
}

/* ---- 4. Custom development: independent layers form one system ---------- */

function Development() {
  const o = iso(240, 262);
  const a = 150;
  const levels = [0, 44, 88, 132];
  const x = -a / 2;
  const y = -a / 2;
  const plane = (z: number): P3[] => [
    [x, y, z],
    [x + a, y, z],
    [x + a, y + a, z],
    [x, y + a, z],
  ];
  // Iso circle on the third plane: the clock again.
  const [ccx, ccy] = o.pt([0, 0, levels[2]]);
  const rad = 46;
  return (
    <g>
      {/* Vertical guides through the corners */}
      <g stroke="var(--color-muted)" strokeWidth="1" strokeDasharray="3 4" opacity="0.7">
        {plane(0).map((p, i) => {
          const [x1, y1] = o.pt(p);
          const [x2, y2] = o.pt([p[0], p[1], levels[3]]);
          return <path key={i} d={`M${x1} ${y1}L${x2} ${y2}`} className="a-fade" style={d(0.9)} />;
        })}
      </g>
      {levels.map((z, i) => (
        <g key={z} className="a-move" style={d(0.1 + i * 0.08, { "--fx": "0px", "--fy": `${(i - 1.5) * -24}px`, "--hy": `${(1.5 - i) * -8}px` })}>
          <g className="dev-plane transition-transform duration-500 ease-[var(--ease-out-soft)]">
            <path
              d={o.poly(plane(z))}
              fill={i === 0 ? "var(--color-line)" : "var(--color-bg)"}
              stroke="var(--color-fg)"
              strokeWidth="1.25"
              strokeLinejoin="round"
            />
            {i === 1 &&
              [1, 2, 3].map((k) => (
                <g key={k} stroke="var(--color-line)" strokeWidth="1">
                  <path d={`M${o.pt([x + (a / 4) * k, y, z]).join(" ")}L${o.pt([x + (a / 4) * k, y + a, z]).join(" ")}`} />
                  <path d={`M${o.pt([x, y + (a / 4) * k, z]).join(" ")}L${o.pt([x + a, y + (a / 4) * k, z]).join(" ")}`} />
                </g>
              ))}
            {i === 2 && (
              <ellipse cx={ccx} cy={ccy} rx={r2(rad * Math.SQRT2 * C30)} ry={r2(rad * Math.SQRT2 * 0.5)} stroke="var(--color-fg)" strokeWidth="1.25" />
            )}
            {i === 3 &&
              [0, 1, 2].flatMap((r) =>
                [0, 1, 2].map((c) => {
                  const s = 30;
                  const g = (a - 3 * s) / 4;
                  const red = r === 0 && c === 2;
                  return (
                    <Cube
                      key={`${r}${c}`}
                      at={[x + g + c * (s + g), y + g + r * (s + g), z]}
                      a={s}
                      h={red ? 30 : 12}
                      o={o}
                      right={red ? "brand" : "ink"}
                      top="white"
                      left={red ? "brand" : "white"}
                      stroke={red ? "var(--color-brand)" : "var(--color-fg)"}
                    />
                  );
                }),
              )}
          </g>
        </g>
      ))}
    </g>
  );
}
