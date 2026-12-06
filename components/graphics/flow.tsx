"use client";

import { useEffect, useRef } from "react";

export type Pt = [number, number];

/** SVG path for an orthogonal polyline with softened corners. */
export function routePath(pts: Pt[], radius = 8) {
  if (pts.length < 2) return "";
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    const [x2, y2] = pts[i + 1];
    const l1 = Math.hypot(x1 - x0, y1 - y0);
    const l2 = Math.hypot(x2 - x1, y2 - y1);
    const r = Math.min(radius, l1 / 2, l2 / 2);
    if (r < 0.5) {
      d += `L${x1} ${y1}`;
      continue;
    }
    const ax = x1 - ((x1 - x0) / l1) * r;
    const ay = y1 - ((y1 - y0) / l1) * r;
    const bx = x1 + ((x2 - x1) / l2) * r;
    const by = y1 + ((y2 - y1) / l2) * r;
    d += `L${round(ax)} ${round(ay)}Q${x1} ${y1} ${round(bx)} ${round(by)}`;
  }
  const last = pts[pts.length - 1];
  return d + `L${last[0]} ${last[1]}`;
}

const round = (n: number) => Math.round(n * 100) / 100;

function pointAt(pts: Pt[], t: number): Pt {
  const lens = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  const total = lens.reduce((a, b) => a + b, 0);
  let dist = t * total;
  for (let i = 0; i < lens.length; i++) {
    if (dist <= lens[i] || i === lens.length - 1) {
      const k = lens[i] ? Math.min(1, dist / lens[i]) : 0;
      return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k];
    }
    dist -= lens[i];
  }
  return pts[pts.length - 1];
}

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/**
 * A small square that travels once along a polyline. Animated with
 * requestAnimationFrame directly on the element (no React re-renders).
 */
export function Runner({
  pts,
  duration = 1400,
  size = 7,
  color = "var(--color-fg)",
  onDone,
}: {
  pts: Pt[];
  duration?: number;
  size?: number;
  color?: string;
  onDone?: () => void;
}) {
  const ref = useRef<SVGRectElement>(null);
  const done = useRef(onDone);
  useEffect(() => {
    done.current = onDone;
  }, [onDone]);
  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const [x, y] = pointAt(pts, ease(t));
      const el = ref.current;
      if (el) {
        el.setAttribute("transform", `translate(${x} ${y})`);
        el.setAttribute("opacity", t < 0.08 ? String(t / 0.08) : t > 0.92 ? String((1 - t) / 0.08) : "1");
      }
      if (t < 1) raf = requestAnimationFrame(tick);
      else done.current?.();
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [pts, duration]);
  return <rect ref={ref} x={-size / 2} y={-size / 2} width={size} height={size} fill={color} opacity="0" />;
}
