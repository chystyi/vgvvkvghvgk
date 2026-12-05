"use client";

import { useEffect, useRef, useState } from "react";
import { Mark } from "@/components/ui/Logo";
import { usePrefersReducedMotion } from "@/lib/hooks";

/*
 * Hero visualisation: separate business tools become one coordinated system.
 * Each scenario is a real, common process: an input arrives, RTP processes it
 * in visible steps, and the results land in the right tools.
 */

type NodeId = "instagram" | "site" | "gmail" | "crm" | "sheets" | "drive" | "telegram";

const NODES: Record<NodeId, { label: string; short: string; logo?: string; glyph?: string }> = {
  instagram: { label: "Instagram", short: "Instagram", logo: "/logos/instagram.svg" },
  site: { label: "Форма на сайті", short: "Сайт", glyph: "WEB" },
  gmail: { label: "Пошта", short: "Пошта", logo: "/logos/gmail.svg" },
  crm: { label: "CRM", short: "CRM", glyph: "CRM" },
  sheets: { label: "Google Таблиці", short: "Таблиці", logo: "/logos/googlesheets.svg" },
  drive: { label: "Google Диск", short: "Диск", logo: "/logos/googledrive.svg" },
  telegram: { label: "Telegram", short: "Telegram", logo: "/logos/telegram.svg" },
};

const SOURCES: NodeId[] = ["instagram", "site", "gmail"];
const OUTPUTS: NodeId[] = ["crm", "sheets", "drive", "telegram"];

type Scenario = {
  tab: string;
  source: NodeId;
  input: string;
  steps: string[];
  outputs: { node: NodeId; status: string }[];
};

const SCENARIOS: Scenario[] = [
  {
    tab: "Замовлення",
    source: "instagram",
    input: "Нове замовлення",
    steps: ["Розбираю повідомлення", "Перевіряю наявність", "Створюю замовлення"],
    outputs: [
      { node: "crm", status: "Замовлення створено" },
      { node: "sheets", status: "Залишок оновлено" },
      { node: "telegram", status: "Менеджеру: нове" },
    ],
  },
  {
    tab: "Заявка",
    source: "site",
    input: "Нова заявка",
    steps: ["Шукаю клієнта в CRM", "Визначаю напрям", "Призначаю менеджера"],
    outputs: [
      { node: "crm", status: "Угоду додано" },
      { node: "sheets", status: "Рядок у звіті" },
      { node: "telegram", status: "Менеджера сповіщено" },
    ],
  },
  {
    tab: "Рахунок",
    source: "gmail",
    input: "Рахунок у PDF",
    steps: ["Розпізнаю документ", "Звіряю суми", "Готую дані"],
    outputs: [
      { node: "sheets", status: "Дані внесено" },
      { node: "drive", status: "Файл у «Рахунках»" },
      { node: "telegram", status: "Розбіжностей немає" },
    ],
  },
];

const STEP_MS = 950;
const HOLD_STEPS = 3;
const phasesOf = (s: Scenario) => 1 + s.steps.length + s.outputs.length + HOLD_STEPS;

// ---- Geometry ------------------------------------------------------------------

type Box = { x: number; y: number; w: number; h: number }; // centre-based
type Layout = {
  vw: number;
  vh: number;
  node: Record<NodeId, Box>;
  core: Box;
  inPath: Record<NodeId, string>;
  outPath: Record<NodeId, string>;
};

const R = 10; // corner radius of connector bends

function wide(): Layout {
  const vw = 1000, vh = 460, cy = 230;
  const node = {} as Record<NodeId, Box>;
  SOURCES.forEach((id, i) => (node[id] = { x: 130, y: 110 + i * 120, w: 196, h: 64 }));
  OUTPUTS.forEach((id, i) => (node[id] = { x: 870, y: 80 + i * 100, w: 196, h: 64 }));
  const core = { x: 500, y: cy, w: 250, h: 200 };
  const inPath = {} as Record<NodeId, string>;
  const outPath = {} as Record<NodeId, string>;
  const cl = core.x - core.w / 2, cr = core.x + core.w / 2;
  for (const id of SOURCES) {
    const { x, y, w } = node[id];
    const sx = x + w / 2, bx = 300;
    if (y === cy) inPath[id] = `M${sx},${y}H${cl}`;
    else {
      const d = Math.sign(cy - y);
      inPath[id] = `M${sx},${y}H${bx - R}Q${bx},${y} ${bx},${y + d * R}V${cy - d * R}Q${bx},${cy} ${bx + R},${cy}H${cl}`;
    }
  }
  for (const id of OUTPUTS) {
    const { x, y, w } = node[id];
    const ex = x - w / 2, bx = 700, d = Math.sign(y - cy);
    outPath[id] = `M${cr},${cy}H${bx - R}Q${bx},${cy} ${bx},${cy + d * R}V${y - d * R}Q${bx},${y} ${bx + R},${y}H${ex}`;
  }
  return { vw, vh, node, core, inPath, outPath };
}

function narrow(): Layout {
  const vw = 360, vh = 600, cx = 180;
  const node = {} as Record<NodeId, Box>;
  SOURCES.forEach((id, i) => (node[id] = { x: 62 + i * 118, y: 42, w: 108, h: 64 }));
  OUTPUTS.forEach((id, i) => (node[id] = { x: i % 2 === 0 ? 92 : 268, y: i < 2 ? 452 : 542, w: 164, h: 72 }));
  const core = { x: cx, y: 250, w: 290, h: 190 };
  const ct = core.y - core.h / 2, cb = core.y + core.h / 2;
  const inPath = {} as Record<NodeId, string>;
  const outPath = {} as Record<NodeId, string>;
  const busY = 104;
  for (const id of SOURCES) {
    const { x, y, h } = node[id];
    const sy = y + h / 2;
    if (x === cx) inPath[id] = `M${x},${sy}V${ct}`;
    else {
      const d = Math.sign(cx - x);
      inPath[id] = `M${x},${sy}V${busY - R}Q${x},${busY} ${x + d * R},${busY}H${cx - d * R}Q${cx},${busY} ${cx},${busY + R}V${ct}`;
    }
  }
  for (const id of OUTPUTS) {
    const { x, y, w } = node[id];
    const d = Math.sign(x - cx);
    const ex = x - d * (w / 2);
    outPath[id] = `M${cx},${cb}V${y - R}Q${cx},${y} ${cx + d * R},${y}H${ex}`;
  }
  return { vw, vh, node, core, inPath, outPath };
}

const WIDE = wide();
const NARROW = narrow();

// ---- Component -----------------------------------------------------------------

export function HeroSystem() {
  const [{ scenario, phase: rawPhase }, setPos] = useState({ scenario: 0, phase: 0 });
  const animated = !usePrefersReducedMotion();
  const [visible, setVisible] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!animated || !visible) return;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      // Pure updater: advance a step, or move on to the next scenario.
      setPos(({ scenario: sIdx, phase: p }) =>
        p + 1 < phasesOf(SCENARIOS[sIdx]) ? { scenario: sIdx, phase: p + 1 } : { scenario: (sIdx + 1) % SCENARIOS.length, phase: 0 },
      );
    }, STEP_MS);
    return () => window.clearInterval(id);
  }, [animated, visible]);

  const sc = SCENARIOS[scenario];
  // Reduced motion: always show the completed state of the selected scenario.
  const phase = animated ? rawPhase : phasesOf(sc) - 1;
  const stepState = (k: number) => (phase > 1 + k ? "done" : phase === 1 + k ? "current" : "pending");
  const outputActive = (id: NodeId) => {
    const j = sc.outputs.findIndex((o) => o.node === id);
    return j >= 0 && phase >= 1 + sc.steps.length + j;
  };
  const statusOf = (id: NodeId) => sc.outputs.find((o) => o.node === id)?.status;
  const total = phasesOf(sc);

  const select = (i: number) => {
    setPos({ scenario: i, phase: 0 });
  };

  return (
    <div ref={rootRef} className="overflow-hidden rounded-xl border border-line bg-white">
      {/* Scenario tabs */}
      <div className="flex items-stretch justify-between border-b border-line">
        <div role="tablist" aria-label="Приклади процесів" className="flex">
          {SCENARIOS.map((s, i) => {
            const active = i === scenario;
            return (
              <button
                key={s.tab}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => select(i)}
                className={`relative flex h-11 items-center gap-2 border-r border-line px-4 font-mono text-[12px] transition-colors sm:px-5 ${
                  active ? "bg-white text-ink" : "bg-mist/60 text-muted hover:text-ink"
                }`}
              >
                <span className={active ? "text-brand" : ""}>{String(i + 1).padStart(2, "0")}</span>
                {s.tab}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-brand transition-transform ease-linear"
                    style={{
                      transform: `scaleX(${animated ? (phase + 1) / total : 1})`,
                      transitionDuration: animated ? `${STEP_MS}ms` : "0ms",
                    }}
                  />
                )}
              </button>
            );
          })}
        </div>
        <p className="hidden items-center pr-5 font-mono text-[12px] text-muted md:flex">
          {sc.input} → {sc.outputs.length} системи
        </p>
      </div>

      <div className="diagram-grid bg-white" role="tabpanel" aria-label={`${sc.tab}: ${sc.input}`}>
        <p className="sr-only">
          {sc.input} з {NODES[sc.source].label}. RTP: {sc.steps.join(", ")}. Результат:{" "}
          {sc.outputs.map((o) => `${NODES[o.node].label} — ${o.status}`).join("; ")}.
        </p>
        <div className="hidden lg:block">
          <Canvas layout={WIDE} sc={sc} phase={phase} stepState={stepState} outputActive={outputActive} statusOf={statusOf} variant="wide" />
        </div>
        <div className="mx-auto max-w-[420px] px-2 lg:hidden">
          <Canvas layout={NARROW} sc={sc} phase={phase} stepState={stepState} outputActive={outputActive} statusOf={statusOf} variant="narrow" />
        </div>
      </div>
    </div>
  );
}

function Canvas({
  layout,
  sc,
  phase,
  stepState,
  outputActive,
  statusOf,
  variant,
}: {
  layout: Layout;
  sc: Scenario;
  phase: number;
  stepState: (k: number) => "done" | "current" | "pending";
  outputActive: (id: NodeId) => boolean;
  statusOf: (id: NodeId) => string | undefined;
  variant: "wide" | "narrow";
}) {
  const { vw, vh, node, core, inPath, outPath } = layout;
  const pct = (b: Box) => ({
    left: `${((b.x - b.w / 2) / vw) * 100}%`,
    top: `${((b.y - b.h / 2) / vh) * 100}%`,
    width: `${(b.w / vw) * 100}%`,
    height: `${(b.h / vh) * 100}%`,
  });
  const processing = phase >= 1 && phase <= sc.steps.length;

  return (
    <div className="relative w-full" style={{ aspectRatio: `${vw} / ${vh}` }} aria-hidden="true">
      <svg viewBox={`0 0 ${vw} ${vh}`} className="absolute inset-0 h-full w-full" fill="none">
        {SOURCES.map((id) => (
          <Wire key={`in-${id}`} d={inPath[id]} on={sc.source === id} />
        ))}
        {OUTPUTS.map((id) => (
          <Wire key={`out-${id}-${sc.tab}`} d={outPath[id]} on={outputActive(id)} />
        ))}
      </svg>

      {SOURCES.map((id) => (
        <NodeCard key={id} id={id} style={pct(node[id])} active={sc.source === id} status={sc.source === id ? sc.input : undefined} variant={variant} />
      ))}
      {OUTPUTS.map((id) => (
        <NodeCard key={id} id={id} style={pct(node[id])} active={outputActive(id)} status={outputActive(id) ? statusOf(id) : undefined} variant={variant} done />
      ))}

      {/* Core */}
      <div
        className={`absolute flex flex-col rounded-lg border bg-white transition-colors duration-300 ${processing ? "border-brand" : "border-ink"}`}
        style={pct(core)}
      >
        <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
          <span className="flex items-center gap-2 text-[13px] font-semibold tracking-[-0.01em]">
            <Mark className="size-[18px] text-ink" accent />
            RTP
          </span>
          <span className="font-mono text-[11px] text-muted">{processing ? "обробка" : phase === 0 ? "очікує" : "готово"}</span>
        </div>
        <ol className="flex flex-1 flex-col justify-center gap-2 px-4 py-3">
          {sc.steps.map((s, k) => {
            const st = stepState(k);
            return (
              <li
                key={`${sc.tab}-${s}`}
                className={`flex items-center gap-2 font-mono text-[11.5px] leading-tight transition-colors duration-300 ${
                  st === "pending" ? "text-muted/60" : st === "current" ? "text-ink" : "text-ink/70"
                }`}
              >
                <span className={`w-3 shrink-0 ${st === "done" ? "text-brand" : ""}`}>{st === "done" ? "✓" : st === "current" ? "›" : "·"}</span>
                <span>
                  {s}
                  {st === "current" && <span className="caret ml-0.5">_</span>}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

function Wire({ d, on }: { d: string; on: boolean }) {
  return (
    <g>
      <path d={d} stroke="var(--color-line)" strokeWidth="1.25" />
      <path
        d={d}
        pathLength={1}
        stroke="var(--color-brand)"
        strokeWidth="1.5"
        strokeDasharray="1"
        style={{ strokeDashoffset: on ? 0 : 1, transition: on ? "stroke-dashoffset 600ms var(--ease-out-soft)" : "none" }}
      />
      {on && (
        <path
          d={d}
          pathLength={1}
          stroke="var(--color-brand)"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray="0.001 0.999"
          className="[animation:pulse-travel_1.8s_linear_infinite_600ms]"
          style={{ strokeDashoffset: 1 }}
        />
      )}
    </g>
  );
}

function NodeCard({
  id,
  style,
  active,
  status,
  variant,
  done = false,
}: {
  id: NodeId;
  style: React.CSSProperties;
  active: boolean;
  status?: string;
  variant: "wide" | "narrow";
  done?: boolean;
}) {
  const n = NODES[id];
  const compactSource = variant === "narrow" && !done;
  return (
    <div
      className={`absolute flex items-center gap-2.5 rounded-md border bg-white px-3 transition-[border-color] duration-300 ${
        active ? "border-ink" : "border-line"
      } ${compactSource ? "flex-col justify-center gap-1.5 px-1.5 text-center" : ""}`}
      style={style}
    >
      {n.logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={n.logo} alt="" width={20} height={20} className={`size-5 shrink-0 transition-opacity duration-300 ${active ? "opacity-100" : "opacity-60"}`} />
      ) : (
        <span
          className={`flex h-5 shrink-0 items-center rounded-[3px] border px-1 font-mono text-[9px] leading-none transition-colors duration-300 ${
            active ? "border-ink text-ink" : "border-line text-muted"
          }`}
        >
          {n.glyph}
        </span>
      )}
      <span className="min-w-0">
        <span className={`block truncate font-medium leading-tight ${compactSource ? "text-[12px]" : "text-[13px]"} ${active ? "text-ink" : "text-ink/70"}`}>
          {variant === "narrow" ? n.short : n.label}
        </span>
        {!compactSource && (
          <span
            className={`mt-1 block font-mono text-[10.5px] leading-tight transition-opacity duration-300 ${
              variant === "narrow" ? "line-clamp-2" : "truncate"
            } ${status ? "text-brand opacity-100" : "opacity-0"}`}
          >
            {status ?? "—"}
          </span>
        )}
      </span>
    </div>
  );
}
