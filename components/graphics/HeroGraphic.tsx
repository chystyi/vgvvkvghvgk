"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { discPath, squareRect } from "@/lib/mark";
import { usePrefersReducedMotion, useViewport } from "@/lib/hooks";

/*
 * Signature hero composition. Read left to right (top to bottom on phones):
 * scattered inputs converge on a clock ring; the disc gives up one quarter of
 * its time, which leaves as a red square of value; on the other side the work
 * continues as an ordered matrix of identical operations.
 *
 * The finished state is the default render, so the composition is complete as
 * a static image. Motion: a one-time construction intro, then a slow loop in
 * which an input travels into the ring and one more operation completes.
 */

type Input = { x: number; y: number; s: number; rot?: number; filled?: boolean };

type Scene = {
  w: number;
  h: number;
  cx: number;
  cy: number;
  r: number;
  gap: number;
  ring: number;
  /** Convergence point on the ring and the point where output leaves it. */
  p: [number, number];
  q: [number, number];
  inputs: Input[];
  matrix: { x: number; y: number; cols: number; rows: number; step: number; size: number };
  /** Axis extents: [x1, x2] horizontal, [y1, y2] vertical. */
  axes: { h: [number, number]; v: [number, number] };
  grid: number;
};

const WIDE: Scene = {
  w: 1200,
  h: 600,
  cx: 600,
  cy: 300,
  r: 176,
  gap: 22,
  ring: 228,
  p: [372, 300],
  q: [828, 300],
  inputs: [
    { x: 92, y: 132, s: 14, rot: 18 },
    { x: 214, y: 96, s: 10, filled: true },
    { x: 150, y: 228, s: 18 },
    { x: 276, y: 186, s: 12, rot: 34, filled: true },
    { x: 64, y: 318, s: 12, filled: true },
    { x: 206, y: 344, s: 16, rot: 12 },
    { x: 118, y: 438, s: 10 },
    { x: 262, y: 470, s: 14, rot: 26, filled: true },
    { x: 176, y: 532, s: 12 },
  ],
  matrix: { x: 880, y: 180, cols: 7, rows: 7, step: 40, size: 14 },
  axes: { h: [340, 860], v: [40, 560] },
  grid: 40,
};

const NARROW: Scene = {
  w: 400,
  h: 540,
  cx: 200,
  cy: 262,
  r: 96,
  gap: 12,
  ring: 126,
  p: [200, 136],
  q: [200, 388],
  inputs: [
    { x: 34, y: 34, s: 10, rot: 20 },
    { x: 96, y: 66, s: 8, filled: true },
    { x: 150, y: 22, s: 12 },
    { x: 232, y: 58, s: 10, rot: 30, filled: true },
    { x: 290, y: 18, s: 8 },
    { x: 352, y: 54, s: 12, rot: 12 },
    { x: 62, y: 98, s: 8 },
    { x: 330, y: 100, s: 8, filled: true },
  ],
  matrix: { x: 60, y: 440, cols: 8, rows: 3, step: 40, size: 12 },
  axes: { h: [40, 360], v: [120, 404] },
  grid: 40,
};

const LOOP_MS = 1400;
/** Round coordinates so server and browser maths render identical markup. */
const round = (n: number) => Math.round(n * 100) / 100;

export function HeroGraphic({ className = "" }: { className?: string }) {
  const [ref, view] = useViewport<HTMLDivElement>(0.15);
  const reduced = usePrefersReducedMotion();
  const [tick, setTick] = useState(0);
  const looping = view.visible && !reduced;

  useEffect(() => {
    if (!looping) return;
    // Start the loop after the intro has finished.
    let id: number | undefined;
    const start = window.setTimeout(() => {
      id = window.setInterval(() => setTick((t) => t + 1), LOOP_MS);
    }, 2400);
    return () => {
      window.clearTimeout(start);
      window.clearInterval(id);
    };
  }, [looping]);

  return (
    <div ref={ref} data-anim="" data-in={view.entered ? "" : undefined} className={className}>
      <Composition scene={WIDE} tick={tick} looping={looping} className="hidden h-auto w-full md:block" />
      <Composition scene={NARROW} tick={tick} looping={looping} className="block h-auto w-full md:hidden" />
    </div>
  );
}

function Composition({ scene: s, tick, looping, className }: { scene: Scene; tick: number; looping: boolean; className: string }) {
  const sq = squareRect(s.cx, s.cy, s.r, s.gap);
  const ticks = Array.from({ length: 60 }, (_, i) => i);
  const cells = s.matrix.cols * s.matrix.rows;
  // Column-major order so the matrix fills left to right.
  const base = Math.round(cells * 0.45);
  const filled = base + (tick % (cells - base + 1));
  const travelling = looping && tick > 0 ? s.inputs[tick % s.inputs.length] : null;
  const pid = `g${s.w}`;
  const d = (sec: number) => ({ "--d": `${sec}s` }) as CSSProperties;

  return (
    <svg viewBox={`0 0 ${s.w} ${s.h}`} className={className} aria-hidden="true" fill="none">
      <defs>
        <pattern id={pid} width={s.grid} height={s.grid} patternUnits="userSpaceOnUse">
          <path d={`M${s.grid} 0H0V${s.grid}`} stroke="var(--color-line)" strokeWidth="1" />
        </pattern>
      </defs>

      {/* Fine architectural grid */}
      <rect className="a-fade" style={d(0)} width={s.w} height={s.h} fill={`url(#${pid})`} />

      {/* Construction axes and the diagonal along which value leaves */}
      <g stroke="var(--color-muted)" strokeWidth="1" opacity="0.45">
        <path className="a-draw" style={d(0.1)} pathLength={1} d={`M${s.axes.h[0]} ${s.cy}H${s.axes.h[1]}`} />
        <path className="a-draw" style={d(0.15)} pathLength={1} d={`M${s.cx} ${s.axes.v[0]}V${s.axes.v[1]}`} />
      </g>
      <path
        className="a-draw"
        style={d(1.1)}
        pathLength={1}
        d={`M${s.cx} ${s.cy}L${sq.x + sq.size + s.gap * 1.6} ${sq.y - s.gap * 1.6}`}
        stroke="var(--color-brand)"
        strokeWidth="1"
      />

      {/* Clock ring: 60 ticks, every fifth one longer */}
      <g stroke="var(--color-ink)" strokeWidth="1.25">
        {ticks.map((i) => {
          const a = (i / 60) * Math.PI * 2 - Math.PI / 2;
          const major = i % 5 === 0;
          const r1 = s.ring - (major ? s.ring * 0.075 : s.ring * 0.035);
          const r2 = s.ring;
          const c = Math.cos(a);
          const n = Math.sin(a);
          return (
            <line
              key={i}
              className="a-fade"
              style={d(0.2 + i * 0.012)}
              x1={round(s.cx + c * r1)}
              y1={round(s.cy + n * r1)}
              x2={round(s.cx + c * r2)}
              y2={round(s.cy + n * r2)}
              strokeWidth={major ? 1.5 : 1}
            />
          );
        })}
      </g>

      {/* Where the quarter used to be */}
      <circle cx={s.cx} cy={s.cy} r={s.r} stroke="var(--color-muted)" strokeWidth="1" strokeDasharray="3 5" opacity="0.6" />

      {/* Inputs: irregular, unaligned, each with its own line to the ring */}
      <g stroke="var(--color-muted)" strokeWidth="1" opacity="0.55">
        {s.inputs.map((p, i) => (
          <path key={i} className="a-draw" style={d(0.6 + i * 0.05)} pathLength={1} d={`M${p.x} ${p.y}L${s.p[0]} ${s.p[1]}`} />
        ))}
      </g>
      {s.inputs.map((p, i) => (
        <rect
          key={i}
          className="a-fade"
          style={d(0.4 + i * 0.05)}
          x={p.x - p.s / 2}
          y={p.y - p.s / 2}
          width={p.s}
          height={p.s}
          transform={p.rot ? `rotate(${p.rot} ${p.x} ${p.y})` : undefined}
          fill={p.filled ? "var(--color-ink)" : "var(--color-white)"}
          stroke="var(--color-ink)"
          strokeWidth="1.25"
        />
      ))}
      <rect x={s.p[0] - 3} y={s.p[1] - 3} width="6" height="6" fill="var(--color-ink)" className="a-fade" style={d(0.9)} />

      {/* Travelling input (loop only) */}
      {travelling && (
        <rect
          key={tick}
          width="6"
          height="6"
          x="-3"
          y="-3"
          fill="var(--color-ink)"
          className="hero-travel"
          style={
            {
              "--x1": `${travelling.x}px`,
              "--y1": `${travelling.y}px`,
              "--x2": `${s.p[0]}px`,
              "--y2": `${s.p[1]}px`,
            } as CSSProperties
          }
        />
      )}

      {/* The disc: three quarters of time stay */}
      <path className="a-fade" style={d(0.3)} d={discPath(s.cx, s.cy, s.r)} fill="var(--color-ink)" />
      {/* Intro only: the quarter is still in place before it leaves */}
      <path
        className="a-out"
        style={d(1.2)}
        d={`M${s.cx} ${s.cy}V${s.cy - s.r}A${s.r} ${s.r} 0 0 1 ${s.cx + s.r} ${s.cy}Z`}
        fill="var(--color-ink)"
      />
      {/* ...and leaves the circle as a square of value */}
      <g className="a-move" style={{ ...d(1.2), "--fx": `${-s.gap}px`, "--fy": `${s.gap}px` } as CSSProperties}>
        <rect className="a-fade" style={d(1.2)} x={sq.x} y={sq.y} width={sq.size} height={sq.size} fill="var(--color-brand)" />
      </g>

      {/* Output: one line out, then an ordered matrix of identical operations */}
      <path
        className="a-draw"
        style={d(1.4)}
        pathLength={1}
        d={
          s.w > 600
            ? `M${s.q[0]} ${s.q[1]}H${s.matrix.x - s.matrix.step / 2}`
            : `M${s.q[0]} ${s.q[1]}V${s.matrix.y - s.matrix.step / 2}`
        }
        stroke="var(--color-ink)"
        strokeWidth="1"
      />
      <rect x={s.q[0] - 3} y={s.q[1] - 3} width="6" height="6" fill="var(--color-ink)" className="a-fade" style={d(1.4)} />
      {Array.from({ length: cells }, (_, i) => {
        const col = Math.floor(i / s.matrix.rows);
        const row = i % s.matrix.rows;
        const x = s.matrix.x + col * s.matrix.step;
        const y = s.matrix.y + row * s.matrix.step;
        const on = i < filled;
        return (
          <rect
            key={i}
            className="a-scale"
            style={d(1.5 + col * 0.08 + row * 0.02)}
            x={x - s.matrix.size / 2}
            y={y - s.matrix.size / 2}
            width={s.matrix.size}
            height={s.matrix.size}
            fill={on ? "var(--color-ink)" : "var(--color-white)"}
            stroke="var(--color-ink)"
            strokeWidth="1.25"
          />
        );
      })}
    </svg>
  );
}
