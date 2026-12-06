"use client";

import { useEffect, useMemo, useState } from "react";
import { tools, type ToolId } from "@/content/integrations";
import { MARK_DISC, MARK_SQUARE } from "@/lib/mark";
import { usePrefersReducedMotion, useViewport } from "@/lib/hooks";
import { Runner, routePath, type Pt } from "./flow";

/*
 * Infrastructure view of the tools RTP connects: channels on one side,
 * business systems on the other, AI models and team tools above and below,
 * all wired through the RTP core. A data packet travels from a channel,
 * through RTP, into a system; endpoints light up while it passes.
 */

type Node = { id: ToolId; c: Pt; route: Pt[] };
type Layout = { w: number; h: number; core: { x: number; y: number; s: number }; tile: number; inputs: Node[]; outputs: Node[]; extra: Node[]; captions: { x: number; y: number; text: string; anchor?: "start" | "middle" | "end" }[] };

function wide(): Layout {
  const tile = 64;
  const core = { x: 600, y: 300, s: 150 };
  const left: ToolId[] = ["telegram", "instagram", "viber", "whatsapp", "gmail", "site"];
  const right: ToolId[] = ["sheets", "hubspot", "keycrm", "shopify", "novaposhta", "notion"];
  const ys = [70, 162, 254, 346, 438, 530];
  const entry = (k: number) => core.y - 50 + k * 20;
  const bus = (k: number, base: number, dir: 1 | -1) => base + dir * (k < 3 ? 2 - k : k - 3) * 14;
  const inputs = left.map((id, k): Node => {
    const x = 92;
    const bx = bus(k, 330, 1);
    return { id, c: [x, ys[k]], route: [[x + tile / 2, ys[k]], [bx, ys[k]], [bx, entry(k)], [core.x - core.s / 2, entry(k)]] };
  });
  const outputs = right.map((id, k): Node => {
    const x = 1108;
    const bx = bus(k, 870, -1);
    return { id, c: [x, ys[k]], route: [[core.x + core.s / 2, entry(k)], [bx, entry(k)], [bx, ys[k]], [x - tile / 2, ys[k]]] };
  });
  const top: ToolId[] = ["openai", "claude", "gemini"];
  const bottom: ToolId[] = ["slack", "trello", "calendar"];
  const xs = [520, 600, 680];
  const extra = [
    ...top.map((id, k): Node => ({ id, c: [xs[k], 70], route: [[xs[k], 70 + tile / 2], [xs[k], core.y - core.s / 2]] })),
    ...bottom.map((id, k): Node => ({ id, c: [xs[k], 530], route: [[xs[k], 530 - tile / 2], [xs[k], core.y + core.s / 2]] })),
  ];
  return {
    w: 1200,
    h: 600,
    core,
    tile,
    inputs,
    outputs,
    extra,
    captions: [
      { x: 60, y: 22, text: "Канали" },
      { x: 1140, y: 22, text: "Системи", anchor: "end" },
      { x: 720, y: 22, text: "AI-моделі" },
      { x: 720, y: 590, text: "Команда" },
    ],
  };
}

function narrow(): Layout {
  const tile = 56;
  const core = { x: 200, y: 330, s: 112 };
  const top = core.y - core.s / 2;
  const bottomY = core.y + core.s / 2;
  const inRow1: ToolId[] = ["telegram", "instagram", "viber"];
  const inRow2: ToolId[] = ["gmail", "site"];
  const outRow1: ToolId[] = ["sheets", "hubspot"];
  const outRow2: ToolId[] = ["shopify", "keycrm", "novaposhta"];
  const x3 = [70, 200, 330];
  const x2 = [135, 265];
  const entryX = (k: number) => core.x - 40 + k * 20;
  const inputs: Node[] = [
    ...inRow1.map((id, k): Node => {
      const busY = k === 1 ? 196 : 208;
      const ex = entryX([0, 2, 4][k]);
      return { id, c: [x3[k], 52], route: [[x3[k], 52 + tile / 2], [x3[k], busY], [ex, busY], [ex, top]] };
    }),
    ...inRow2.map((id, k): Node => {
      const ex = entryX([1, 3][k]);
      return { id, c: [x2[k], 132], route: [[x2[k], 132 + tile / 2], [x2[k], 220], [ex, 220], [ex, top]] };
    }),
  ];
  const outputs: Node[] = [
    ...outRow1.map((id, k): Node => {
      const ex = entryX([1, 3][k]);
      return { id, c: [x2[k], 528], route: [[ex, bottomY], [ex, 440], [x2[k], 440], [x2[k], 528 - tile / 2]] };
    }),
    ...outRow2.map((id, k): Node => {
      const ex = entryX([0, 2, 4][k]);
      const busY = k === 1 ? 464 : 452;
      return { id, c: [x3[k], 608], route: [[ex, bottomY], [ex, busY], [x3[k], busY], [x3[k], 608 - tile / 2]] };
    }),
  ];
  const extra: Node[] = [
    { id: "openai", c: [44, core.y], route: [[44 + tile / 2, core.y], [core.x - core.s / 2, core.y]] },
    { id: "claude", c: [356, core.y], route: [[356 - tile / 2, core.y], [core.x + core.s / 2, core.y]] },
  ];
  return { w: 400, h: 650, core, tile, inputs, outputs, extra, captions: [] };
}

const STEP_MS = 1500;

export function Ecosystem() {
  const [ref, view] = useViewport<HTMLDivElement>(0.2);
  const reduced = usePrefersReducedMotion();
  const live = view.visible && !reduced;
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!live) return;
    const id = window.setInterval(() => setN((x) => x + 1), STEP_MS);
    return () => window.clearInterval(id);
  }, [live]);

  return (
    <div ref={ref} data-anim="" data-in={view.entered ? "" : undefined}>
      <Map layout={WIDE} n={n} live={live} className="hidden lg:block" />
      <Map layout={NARROW} n={n} live={live} className="mx-auto max-w-[520px] lg:hidden" />
    </div>
  );
}

const WIDE = wide();
const NARROW = narrow();

function Map({ layout: L, n, live, className }: { layout: Layout; n: number; live: boolean; className: string }) {
  // Pair a channel with a system; a different pairing each step.
  const src = live && n > 0 ? L.inputs[n % L.inputs.length] : null;
  const dst = live && n > 0 ? L.outputs[(n * 4 + 1) % L.outputs.length] : null;
  const ai = live && n > 0 && n % 3 === 0 ? L.extra[(n / 3) % 2 === 0 ? 0 : 1] : null;
  const route = useMemo(() => (src && dst ? [...src.route, ...dst.route] : null), [src, dst]);
  const lit = new Set([src?.id, dst?.id, ai?.id].filter(Boolean));
  const all = [...L.inputs, ...L.outputs, ...L.extra];
  const { core } = L;

  return (
    <svg viewBox={`0 0 ${L.w} ${L.h}`} className={`block h-auto w-full ${className}`} fill="none" aria-hidden="true">
      {/* Architectural grid */}
      <defs>
        <pattern id={`eco-grid-${L.w}`} width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0H0V24" stroke="var(--color-line)" strokeWidth="1" opacity="0.45" />
        </pattern>
      </defs>
      <rect width={L.w} height={L.h} fill={`url(#eco-grid-${L.w})`} className="a-fade" />

      {/* Wiring */}
      {all.map((node, i) => {
        const on = lit.has(node.id);
        return (
          <path
            key={node.id}
            d={routePath(node.route)}
            pathLength={1}
            stroke={on ? "var(--color-fg)" : "var(--color-muted)"}
            strokeOpacity={on ? 0.9 : 0.35}
            strokeWidth="1.25"
            className="a-draw hl"
            style={{ "--d": `${0.2 + i * 0.04}s` } as React.CSSProperties}
          />
        );
      })}

      {/* Core */}
      <g className="a-fade" style={{ "--d": "0.1s" } as React.CSSProperties}>
        <rect x={core.x - core.s / 2} y={core.y - core.s / 2} width={core.s} height={core.s} fill="var(--color-surface)" stroke="var(--color-fg)" strokeWidth="1.25" />
        <rect x={core.x - core.s / 2 + 10} y={core.y - core.s / 2 + 10} width={core.s - 20} height={core.s - 20} stroke="var(--color-line)" strokeWidth="1" />
        <g transform={`translate(${core.x - core.s * 0.22} ${core.y - core.s * 0.22}) scale(${(core.s * 0.44) / 32})`}>
          <path d={MARK_DISC} fill="var(--color-fg)" />
          <rect x={MARK_SQUARE.x} y={MARK_SQUARE.y} width={MARK_SQUARE.size} height={MARK_SQUARE.size} fill="var(--color-brand)" />
        </g>
        {/* Ports */}
        {all.map((node) => {
          const end = L.outputs.includes(node) ? node.route[0] : node.route[node.route.length - 1];
          return <rect key={node.id} x={end[0] - 2.5} y={end[1] - 2.5} width="5" height="5" fill={lit.has(node.id) ? "var(--color-fg)" : "var(--color-muted)"} className="hl" />;
        })}
      </g>

      {/* Tool tiles */}
      {all.map((node, i) => (
        <ToolTile key={node.id} node={node} size={L.tile} on={lit.has(node.id)} delay={0.3 + i * 0.03} />
      ))}

      {L.captions.map((c) => (
        <text key={c.text} x={c.x} y={c.y} textAnchor={c.anchor ?? "start"} fill="var(--color-muted)" fontSize="12" fontFamily="var(--font-geist-mono)">
          {c.text}
        </text>
      ))}

      {route && <Runner key={n} pts={route} duration={STEP_MS - 150} color="var(--color-brand)" size={8} />}
      {ai && <Runner key={`ai-${n}`} pts={[...ai.route].reverse()} duration={900} size={6} />}
    </svg>
  );
}

function ToolTile({ node, size, on, delay }: { node: Node; size: number; on: boolean; delay: number }) {
  const t = tools[node.id];
  const [cx, cy] = node.c;
  const x = cx - size / 2;
  const y = cy - size / 2;
  const logo = size * 0.4;
  const words = t.name.split(" ");
  return (
    <g className="a-fade" style={{ "--d": `${delay}s` } as React.CSSProperties}>
      <title>{t.name}</title>
      <rect x={x} y={y} width={size} height={size} fill="var(--color-bg)" stroke={on ? "var(--color-fg)" : "var(--color-line)"} strokeWidth="1.25" className="hl" />
      {t.logo ? (
        <image href={t.logo} x={cx - logo / 2} y={cy - logo / 2} width={logo} height={logo} className={`logo-mono ${on ? "logo-mono-on" : ""}`} />
      ) : (
        <text x={cx} y={cy + (words.length > 1 ? -2 : 4)} textAnchor="middle" fill={on ? "var(--color-fg)" : "var(--color-muted)"} fontSize={size > 60 ? 11 : 10} fontFamily="var(--font-geist-sans)" className="hl">
          {words.length > 1 ? (
            <>
              <tspan x={cx}>{words[0]}</tspan>
              <tspan x={cx} dy="12">
                {words.slice(1).join(" ")}
              </tspan>
            </>
          ) : (
            t.name
          )}
        </text>
      )}
    </g>
  );
}
