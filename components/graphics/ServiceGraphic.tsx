"use client";

import type { CSSProperties, ReactNode } from "react";
import type { ServiceKey } from "@/content/services";
import { usePrefersReducedMotion, useViewport } from "@/lib/hooks";

/*
 * Four service compositions in one language: a 40-unit grid, black squares,
 * 1px construction lines, white faces with ink edges and exactly one red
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

function Grid({ id }: { id: string }) {
  return (
    <>
      <defs>
        <pattern id={id} width="40" height="40" patternUnits="userSpaceOnUse" x="0" y="0">
          <path d="M40 0H0V40" stroke="var(--color-line)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect x={-W * 2} y={-H * 2} width={W * 5} height={H * 5} fill={`url(#${id})`} className="a-fade" style={d(0)} />
    </>
  );
}

/* ---- 1. Automation: loose modules become one connected system ----------- */

function Automation() {
  // Final positions are on the grid; --fx/--fy is where each module starts.
  const s = 48;
  const mods = [
    { x: 120, y: 120, fx: -34, fy: -22, fill: "white" },
    { x: 240, y: 120, fx: 18, fy: -40, fill: "brand" },
    { x: 360, y: 120, fx: 30, fy: 16, fill: "ink" },
    { x: 120, y: 240, fx: -20, fy: 30, fill: "ink" },
    { x: 240, y: 240, fx: 26, fy: 38, fill: "white" },
    { x: 360, y: 240, fx: 40, fy: -14, fill: "white" },
  ];
  const links = [
    "M144 120H216",
    "M264 120H336",
    "M144 240H216",
    "M264 240H336",
    "M120 144V216",
    "M240 144V216",
    "M360 144V216",
  ];
  const color = (f: string) => (f === "brand" ? "var(--color-brand)" : f === "ink" ? "var(--color-ink)" : "var(--color-white)");
  return (
    <g>
      <g stroke="var(--color-muted)" strokeWidth="1" className="transition-[stroke] duration-500 group-hover:stroke-[var(--color-ink)]">
        {links.map((p, i) => (
          <path key={p} d={p} pathLength={1} className="a-draw" style={d(0.9 + i * 0.06)} />
        ))}
      </g>
      {/* Junctions */}
      {[180, 300].flatMap((x) => [120, 240].map((y) => ({ x, y }))).map((j, i) => (
        <rect key={i} x={j.x - 3} y={j.y - 3} width="6" height="6" fill="var(--color-ink)" className="a-fade" style={d(1.3 + i * 0.05)} />
      ))}
      {mods.map((m, i) => (
        <g key={i} className="a-move" style={d(0.15 + i * 0.05, { "--fx": `${m.fx}px`, "--fy": `${m.fy}px` })}>
          <rect
            x={m.x - s / 2}
            y={m.y - s / 2}
            width={s}
            height={s}
            fill={color(m.fill)}
            stroke={m.fill === "brand" ? "var(--color-brand)" : "var(--color-ink)"}
            strokeWidth="1.25"
          />
        </g>
      ))}
    </g>
  );
}

/* ---- 2. AI: noise passes a plane and comes out as an ordered signal ---- */

/** Deterministic integer hash in [0, 1): identical on server and client. */
function hash(i: number) {
  let h = (i + 0x9e3779b9) | 0;
  h = Math.imul(h ^ (h >>> 16), 0x85ebca6b);
  h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}
const r2 = (n: number) => Math.round(n * 100) / 100;

function Ai() {
  const cols = 15;
  const rows = 9;
  const step = 28;
  const x0 = 44;
  const y0 = 68;
  const plane = 7; // column index of the transformation plane
  const signalRow = 4;
  const dots: ReactNode[] = [];
  for (let c = 0; c < cols; c++) {
    for (let r = 0; r < rows; r++) {
      const i = c * rows + r;
      const x = x0 + c * step;
      const y = y0 + r * step;
      const delay = 0.15 + c * 0.05;
      if (c < plane) {
        const h = hash(i);
        if (h < 0.22) continue; // gaps in the noise
        const size = [1.6, 2.6, 3.8, 5.4][Math.floor(hash(i + 999) * 4)];
        const jx = (hash(i + 77) - 0.5) * 9;
        const jy = (hash(i + 55) - 0.5) * 9;
        dots.push(<circle key={i} cx={r2(x + jx)} cy={r2(y + jy)} r={size / 2} fill="var(--color-ink)" className="a-fade" style={d(delay)} />);
      } else if (c > plane) {
        const isSignal = r === signalRow;
        dots.push(
          isSignal ? (
            <rect key={i} x={x - 4} y={y - 4} width="8" height="8" fill="var(--color-brand)" className="a-scale" style={d(0.9 + (c - plane) * 0.06)} />
          ) : (
            <circle key={i} cx={x} cy={y} r="2" fill="var(--color-ink)" className="a-fade" style={d(delay + 0.3)} />
          ),
        );
      }
    }
  }
  const px = x0 + plane * step;
  return (
    <g>
      {/* The transformation plane */}
      <path d={`M${px} 40V320`} stroke="var(--color-ink)" strokeWidth="1.25" pathLength={1} className="a-draw" style={d(0.5)} />
      <rect x={px - 5} y={y0 + signalRow * step - 5} width="10" height="10" fill="var(--color-ink)" className="a-fade" style={d(0.8)} />
      <path
        d={`M${px + 20} ${y0 + signalRow * step}H${x0 + (cols - 1) * step}`}
        stroke="var(--color-brand)"
        strokeWidth="1"
        pathLength={1}
        className="a-draw"
        style={d(0.9)}
      />
      <g className="transition-opacity duration-500 group-hover:opacity-60">{dots}</g>
    </g>
  );
}

/* ---- Isometric helpers --------------------------------------------------- */

const C30 = Math.cos(Math.PI / 6);
type P3 = [number, number, number];

function iso(ox: number, oy: number) {
  const pt = ([x, y, z]: P3) => [r2(ox + (x - y) * C30), r2(oy + (x + y) * 0.5 - z)] as const;
  const poly = (pts: P3[]) =>
    pts
      .map(pt)
      .map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`)
      .join("") + "Z";
  return { pt, poly };
}

function Cube({
  at,
  a,
  h = a,
  o,
  right = "white",
  top = "white",
  left = "white",
  stroke = "var(--color-ink)",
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
  const c = (v: string) => (v === "ink" ? "var(--color-ink)" : v === "brand" ? "var(--color-brand)" : "var(--color-white)");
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
      <path d={`M${ax} ${ay}L${bx} ${by}`} stroke="var(--color-ink)" strokeWidth="1.25" pathLength={1} className="a-draw" style={d(0.3)} />
      {stations.map((x, i) => {
        const [sx, sy] = o.pt([x, lineY, 0]);
        return <rect key={x} x={sx - 3} y={sy - 3} width="6" height="6" fill="var(--color-ink)" className="a-fade" style={d(0.5 + i * 0.1)} />;
      })}

      {/* Order: an open outline */}
      <g className="a-fade" style={d(0.4)}>
        <Cube at={[0, 0, 0]} a={60} o={o} />
        <path d={o.poly([[12, 12, 60], [48, 12, 60], [48, 48, 60], [12, 48, 60]])} stroke="var(--color-ink)" strokeWidth="1" strokeDasharray="2 3" />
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
        <path d={`M${o.pt([220, 31, 52]).join(" ")}L${o.pt([282, 31, 52]).join(" ")}`} stroke="var(--color-ink)" strokeWidth="1.25" />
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
              fill={i === 0 ? "var(--color-ink)" : "var(--color-white)"}
              stroke="var(--color-ink)"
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
              <ellipse cx={ccx} cy={ccy} rx={r2(rad * Math.SQRT2 * C30)} ry={r2(rad * Math.SQRT2 * 0.5)} stroke="var(--color-ink)" strokeWidth="1.25" />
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
                      stroke={red ? "var(--color-brand)" : "var(--color-ink)"}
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
