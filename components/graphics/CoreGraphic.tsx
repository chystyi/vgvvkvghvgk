"use client";

import type { CSSProperties, ReactNode } from "react";
import type { ServiceKey } from "@/content/services";
import { Box, G, arc, iso, type Iso, type P3 } from "./iso";

/*
 * The RTP core: the logo built in three dimensions. A disc of time with one
 * quarter missing; the quarter has left as a red block. Four service modules
 * sit on the same isometric floor and are wired to the core. The active
 * module (hover, focus or the slow auto cycle) lights up and sends a pulse
 * into the core.
 */

const W = 800;
const H = 540;
const o = iso(400, 290);

const R = 86; // core radius
const CH = 62; // core height
const GAP = 12;
const D = 182; // module distance from the centre
const FLOOR = 220;
const STEP = 44;

export const MODULES: { key: ServiceKey; at: [number, number] }[] = [
  { key: "automation", at: [-D, 0] }, // back left
  { key: "ai", at: [0, -D] }, // back right
  { key: "ecommerce", at: [0, D] }, // front left
  { key: "development", at: [D, 0] }, // front right
];

const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

export function CoreGraphic({ active, pulse }: { active: ServiceKey | null; pulse: number }) {
  const back = MODULES.slice(0, 2);
  const front = MODULES.slice(2);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" fill="none" aria-hidden="true">
      <Floor />
      {MODULES.map((m, i) => (
        <Connector key={m.key} m={m} on={active === m.key} delay={0.5 + i * 0.1} />
      ))}
      {back.map((m) => (
        <Module key={m.key} m={m} on={active === m.key} />
      ))}
      <Core />
      {front.map((m) => (
        <Module key={m.key} m={m} on={active === m.key} />
      ))}
      {active && <Pulse key={`${active}-${pulse}`} m={MODULES.find((m) => m.key === active)!} />}
    </svg>
  );
}

function Floor() {
  const lines: string[] = [];
  for (let k = -FLOOR; k <= FLOOR; k += STEP) {
    lines.push(o.line([k, -FLOOR, 0], [k, FLOOR, 0]));
    lines.push(o.line([-FLOOR, k, 0], [FLOOR, k, 0]));
  }
  // A clock ring on the floor around the core: time is the ground everything stands on.
  const ring = o.path(arc(o, 0, 0, 134, 0, 0, Math.PI * 2, 96));
  const ticks: string[] = [];
  for (let i = 0; i < 60; i++) {
    const t = (i / 60) * Math.PI * 2;
    const len = i % 5 === 0 ? 12 : 5;
    ticks.push(o.line([Math.cos(t) * (134 - len), Math.sin(t) * (134 - len), 0], [Math.cos(t) * 134, Math.sin(t) * 134, 0]));
  }
  // Height dimension beside the core.
  const dx = -R - 40;
  return (
    <g>
      <g className="a-fade" style={d(0)}>
        <path d={lines.join("")} stroke={G.line} strokeWidth="1" />
      </g>
      <g className="a-fade" style={d(0.35)}>
        <path d={ring} stroke={G.muted} strokeOpacity="0.45" strokeWidth="1" />
        <path d={ticks.join("")} stroke={G.muted} strokeOpacity="0.7" strokeWidth="1" />
        <path d={o.line([dx, R + 40, 0], [dx, R + 40, CH])} stroke={G.muted} strokeOpacity="0.7" strokeWidth="1" />
        <path d={o.line([dx - 6, R + 46, 0], [dx + 6, R + 34, 0]) + o.line([dx - 6, R + 46, CH], [dx + 6, R + 34, CH])} stroke={G.muted} strokeOpacity="0.7" strokeWidth="1" />
      </g>
    </g>
  );
}

/** Where a connector meets the module and the core, on the floor. */
function ends(m: (typeof MODULES)[number]) {
  const [mx, my] = m.at;
  const ux = Math.sign(mx);
  const uy = Math.sign(my);
  const from: P3 = [mx - ux * 46, my - uy * 46, 0];
  const to: P3 = [ux * (R + 10), uy * (R + 10), 0];
  return { from, to };
}

function Connector({ m, on, delay }: { m: (typeof MODULES)[number]; on: boolean; delay: number }) {
  const { from, to } = ends(m);
  const [fx, fy] = o.pt(from);
  const [tx, ty] = o.pt(to);
  return (
    <g>
      <path
        d={o.line(from, to)}
        pathLength={1}
        className="a-draw hl"
        style={d(delay)}
        stroke={on ? G.fg : G.muted}
        strokeOpacity={on ? 1 : 0.5}
        strokeWidth="1.25"
      />
      <rect x={fx - 3} y={fy - 3} width="6" height="6" fill={on ? G.fg : G.muted} className="a-fade hl" style={d(delay + 0.4)} />
      <rect x={tx - 3} y={ty - 3} width="6" height="6" fill={on ? G.fg : G.muted} className="a-fade hl" style={d(delay + 0.5)} />
    </g>
  );
}

function Pulse({ m }: { m: (typeof MODULES)[number] }) {
  const { from, to } = ends(m);
  const [x1, y1] = o.pt(from);
  const [x2, y2] = o.pt(to);
  return (
    <rect
      x="-4"
      y="-4"
      width="8"
      height="8"
      fill={G.brand}
      className="travel"
      style={{ "--x1": `${x1}px`, "--y1": `${y1}px`, "--x2": `${x2}px`, "--y2": `${y2}px` } as CSSProperties}
    />
  );
}

function Core() {
  // Three quarters of a cylinder: the quarter t ∈ [π, 1.5π] (towards the back) is missing.
  const t0 = Math.PI * 1.5;
  const t1 = Math.PI * 3;
  const top = [[0, 0, CH] as P3, ...arc(o, 0, 0, R, CH, t0, t1, 72)];
  const front = [-Math.PI / 4, (Math.PI * 3) / 4];
  const band = [...arc(o, 0, 0, R, CH, front[0], front[1], 48), ...arc(o, 0, 0, R, 0, front[1], front[0], 48)];
  // The quarter that left: a block the size of the radius, lifted and moved back.
  const lift = CH + 26;
  return (
    <g>
      <g className="a-fade" style={d(0.2)}>
        <path d={o.path(band)} fill={G.bg} stroke={G.fg} strokeWidth="1.25" strokeLinejoin="round" />
        <path d={o.path(top)} fill={G.surface} stroke={G.fg} strokeWidth="1.25" strokeLinejoin="round" />
        {/* Hour marks on the top face */}
        <Ticks />
      </g>
      <g className="a-move" style={{ ...d(0.9), "--fx": "0px", "--fy": "40px" } as CSSProperties}>
        <g className="a-fade" style={d(0.9)}>
          <Box o={o} at={[-GAP - R, -GAP - R, lift]} a={R} h={R * 0.72} top={G.brand} left={G.brand} right={G.brand} stroke={G.fg} />
          {/* Edge highlights so the red block reads as a solid */}
          <path d={o.line([-GAP, -GAP - R, lift + R * 0.72], [-GAP, -GAP, lift + R * 0.72])} stroke={G.fg} strokeWidth="1.25" />
        </g>
        {/* Projection of the block onto the core: where it came from */}
        <path
          d={o.path([[-GAP - R, -GAP - R, CH], [-GAP, -GAP - R, CH], [-GAP, -GAP, CH], [-GAP - R, -GAP, CH]])}
          stroke={G.muted}
          strokeOpacity="0.6"
          strokeDasharray="3 4"
          strokeWidth="1"
        />
      </g>
    </g>
  );
}

function Ticks() {
  const out: ReactNode[] = [];
  for (let i = 0; i < 12; i++) {
    const t = (i / 12) * Math.PI * 2;
    // Skip the missing quarter.
    const norm = ((t % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
    if (norm > Math.PI + 0.01 && norm < Math.PI * 1.5 - 0.01) continue;
    const a: P3 = [Math.cos(t) * (R - 14), Math.sin(t) * (R - 14), CH];
    const b: P3 = [Math.cos(t) * (R - 4), Math.sin(t) * (R - 4), CH];
    out.push(<path key={i} d={o.line(a, b)} stroke={G.muted} strokeWidth="1.25" />);
  }
  return <>{out}</>;
}

/* ---- Service modules ---------------------------------------------------- */

function Module({ m, on }: { m: (typeof MODULES)[number]; on: boolean }) {
  const [mx, my] = m.at;
  const stroke = on ? G.fg : G.muted;
  const accent = on ? G.brand : G.bg;
  const common = { o, mx, my, stroke, accent, on };
  const delay = 0.3 + MODULES.indexOf(m) * 0.12;
  return (
    <g className="a-fade" style={d(delay)}>
      {m.key === "automation" && <Automation {...common} />}
      {m.key === "ai" && <Ai {...common} />}
      {m.key === "ecommerce" && <Commerce {...common} />}
      {m.key === "development" && <Development {...common} />}
    </g>
  );
}

type ModProps = { o: Iso; mx: number; my: number; stroke: string; accent: string; on: boolean };

/** Four blocks wired together. */
function Automation({ o, mx, my, stroke, accent }: ModProps) {
  const s = 26;
  const sp = 46;
  const cells: P3[] = [
    [mx - sp / 2 - s / 2, my - sp / 2 - s / 2, 0],
    [mx + sp / 2 - s / 2, my - sp / 2 - s / 2, 0],
    [mx - sp / 2 - s / 2, my + sp / 2 - s / 2, 0],
    [mx + sp / 2 - s / 2, my + sp / 2 - s / 2, 0],
  ];
  const wires = [
    o.line([mx - sp / 2, my - sp / 2, 0], [mx + sp / 2, my - sp / 2, 0]),
    o.line([mx - sp / 2, my + sp / 2, 0], [mx + sp / 2, my + sp / 2, 0]),
    o.line([mx - sp / 2, my - sp / 2, 0], [mx - sp / 2, my + sp / 2, 0]),
    o.line([mx + sp / 2, my - sp / 2, 0], [mx + sp / 2, my + sp / 2, 0]),
  ].join("");
  return (
    <g>
      <path d={wires} stroke={stroke} strokeWidth="1" className="hl" />
      {cells.map((c, i) => (
        <Box key={i} o={o} at={c} a={s} h={s} stroke={stroke} top={i === 1 ? accent : G.bg} className="hl" />
      ))}
    </g>
  );
}

/** A wireframe volume holding a lattice of points. */
function Ai({ o, mx, my, stroke, accent }: ModProps) {
  const s = 72;
  const x0 = mx - s / 2;
  const y0 = my - s / 2;
  const c = (x: number, y: number, z: number): P3 => [x0 + x * s, y0 + y * s, z * s];
  const edges = [
    [c(0, 0, 0), c(1, 0, 0)],
    [c(1, 0, 0), c(1, 1, 0)],
    [c(1, 1, 0), c(0, 1, 0)],
    [c(0, 1, 0), c(0, 0, 0)],
    [c(0, 0, 1), c(1, 0, 1)],
    [c(1, 0, 1), c(1, 1, 1)],
    [c(1, 1, 1), c(0, 1, 1)],
    [c(0, 1, 1), c(0, 0, 1)],
    [c(0, 0, 0), c(0, 0, 1)],
    [c(1, 0, 0), c(1, 0, 1)],
    [c(1, 1, 0), c(1, 1, 1)],
    [c(0, 1, 0), c(0, 1, 1)],
  ];
  const dots: ReactNode[] = [];
  for (let i = 1; i <= 3; i++)
    for (let j = 1; j <= 3; j++)
      for (let k = 1; k <= 3; k++) {
        const [px, py] = o.pt(c(i / 4, j / 4, k / 4));
        const centre = i === 2 && j === 2 && k === 2;
        dots.push(<circle key={`${i}${j}${k}`} cx={px} cy={py} r={centre ? 4 : 1.8} fill={centre ? accent : stroke} stroke={centre ? stroke : "none"} className="hl" />);
      }
  return (
    <g>
      <path d={edges.map(([a, b]) => o.line(a, b)).join("")} stroke={stroke} strokeOpacity="0.8" strokeWidth="1" className="hl" />
      {dots}
    </g>
  );
}

/** Packages stacked, ready to ship. */
function Commerce({ o, mx, my, stroke, accent }: ModProps) {
  return (
    <g>
      <Box o={o} at={[mx - 34, my - 34, 0]} a={68} h={28} stroke={stroke} className="hl" />
      <Box o={o} at={[mx - 26, my - 30, 28]} a={50} b={56} h={24} stroke={stroke} className="hl" />
      <Box o={o} at={[mx - 16, my - 22, 52]} a={34} b={38} h={20} stroke={stroke} top={accent} className="hl" />
    </g>
  );
}

/** Independent layers aligned into one system. */
function Development({ o, mx, my, stroke, accent }: ModProps) {
  const s = 72;
  const levels = [0, 26, 52];
  return (
    <g>
      {[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sy], i) => (
        <path key={i} d={o.line([mx + (sx * s) / 2, my + (sy * s) / 2, 0], [mx + (sx * s) / 2, my + (sy * s) / 2, levels[2]])} stroke={stroke} strokeOpacity="0.5" strokeDasharray="2 3" strokeWidth="1" className="hl" />
      ))}
      {levels.map((z, i) => (
        <Box key={z} o={o} at={[mx - s / 2, my - s / 2, z]} a={s} h={4} stroke={stroke} top={i === 2 ? accent : G.bg} className="hl" />
      ))}
    </g>
  );
}
