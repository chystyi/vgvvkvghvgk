"use client";

import { useEffect, useState } from "react";
import { scenarios } from "@/content/scenarios";
import { tools, type ToolId } from "@/content/integrations";
import { CtaLink } from "@/components/layout/CtaLink";
import { Arrow } from "@/components/ui/Arrow";
import { usePrefersReducedMotion, useViewport } from "@/lib/hooks";

const STEP_MS = 900;
const HOLD_STEPS = 3; // pause on the completed state before replaying

/** Four illustrative workflows that run step by step while in view. */
export function Scenarios({ initial = 0, heading = true }: { initial?: number; heading?: boolean }) {
  const [active, setActive] = useState(initial);
  const [tick, setTick] = useState(0);
  const [ref, view] = useViewport<HTMLDivElement>(0.3);
  const reduced = usePrefersReducedMotion();
  const s = scenarios[active];
  const total = s.steps.length;
  const live = view.visible && !reduced;

  useEffect(() => {
    if (!live) return;
    const id = window.setInterval(() => setTick((t) => (t >= total + HOLD_STEPS ? 0 : t + 1)), STEP_MS);
    return () => window.clearInterval(id);
  }, [live, total]);

  // Before the first view (and with reduced motion) the workflow is shown complete.
  const progress = !view.entered || reduced ? total : Math.min(tick, total);
  const choose = (i: number) => {
    setActive(i);
    setTick(0);
  };

  return (
    <section aria-labelledby="scenarios-title" className="border-b border-line">
      <div className="wrap py-14 md:py-28">
        <div className={heading ? "grid gap-6 lg:grid-cols-12 lg:items-end" : "sr-only"}>
          <h2 id="scenarios-title" className="text-h2 font-medium lg:col-span-7">
            Як це працює на практиці
          </h2>
          <p className="text-[15px] leading-[1.6] text-muted lg:col-span-5 lg:text-right">Приклади сценаріїв, які ми будуємо. Це ілюстрація можливостей, а не опис клієнтських проєктів.</p>
        </div>

        <div role="tablist" aria-label="Сценарії" className="-mx-5 mt-10 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0">
          {scenarios.map((x, i) => (
            <button
              key={x.id}
              type="button"
              role="tab"
              aria-selected={i === active}
              onClick={() => choose(i)}
              className={`h-10 shrink-0 rounded-full border px-4 text-[14px] whitespace-nowrap transition-colors ${
                i === active ? "border-fg bg-fg text-bg" : "border-line text-muted hover:border-muted hover:text-fg"
              }`}
            >
              {x.title}
            </button>
          ))}
        </div>

        <div ref={ref} role="tabpanel" className="mt-6 border border-line bg-surface">
          <div className="grid lg:grid-cols-[150px_1fr_150px]">
            <Tools ids={s.from} label="Звідки" on={progress >= 1} className="border-b border-line lg:border-r lg:border-b-0" />
            <ol className="grid gap-0 p-5 sm:p-6 lg:grid-cols-5 lg:p-8">
              {s.steps.map((step, i) => {
                const state = i < progress - 1 ? "done" : i === progress - 1 ? "active" : "pending";
                const reached = i < progress;
                return (
                  <li key={`${s.id}-${i}`} className="relative flex gap-4 pb-6 last:pb-0 lg:flex-col lg:gap-0 lg:pr-4 lg:pb-0">
                    {/* Connector to the next step */}
                    {i < s.steps.length - 1 && (
                      <span aria-hidden="true" className="absolute top-8 bottom-0 left-[15px] w-px bg-line lg:top-[15px] lg:right-0 lg:bottom-auto lg:left-8 lg:h-px lg:w-auto">
                        <span
                          className={`absolute inset-0 origin-top bg-fg transition-transform duration-700 ease-[var(--ease-in-out-soft)] lg:origin-left ${
                            i < progress - 1 ? "scale-100" : "scale-y-0 lg:scale-x-0 lg:scale-y-100"
                          }`}
                        />
                      </span>
                    )}
                    <span
                      className={`relative z-10 flex size-8 shrink-0 items-center justify-center border font-mono text-[12px] transition-colors duration-300 ${
                        state === "active" ? "border-brand bg-brand text-fg" : reached ? "border-fg bg-bg text-fg" : "border-line bg-bg text-muted"
                      }`}
                    >
                      {reached && state !== "active" ? "✓" : String(i + 1).padStart(2, "0")}
                    </span>
                    <span className={`pt-1 text-[15px] leading-snug transition-colors duration-300 lg:mt-4 lg:pt-0 ${reached ? "text-fg" : "text-muted"}`}>{step}</span>
                  </li>
                );
              })}
            </ol>
            <Tools ids={s.to} label="Куди" on={progress >= total} className="border-t border-line lg:border-t-0 lg:border-l" />
          </div>
          <div className="flex flex-col gap-4 border-t border-line px-5 py-5 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
            <p className="text-[16px] leading-[1.5]">{s.result}</p>
            <CtaLink className="link shrink-0 text-muted hover:text-fg" placement={`scenario_${s.id}`}>
              Обговорити схожий сценарій <Arrow />
            </CtaLink>
          </div>
        </div>
      </div>
    </section>
  );
}

function Tools({ ids, label, on, className = "" }: { ids: ToolId[]; label: string; on: boolean; className?: string }) {
  return (
    <div className={`flex items-center gap-3 px-5 py-4 sm:px-6 lg:flex-col lg:items-start lg:justify-center lg:gap-4 lg:px-6 lg:py-8 ${className}`}>
      <span className="w-14 shrink-0 font-mono text-[12px] text-muted lg:w-auto">{label}</span>
      <div className="flex flex-wrap gap-2">
        {ids.map((id) => (
          <ToolChip key={id} id={id} on={on} />
        ))}
      </div>
    </div>
  );
}

export function ToolChip({ id, on = false }: { id: ToolId; on?: boolean }) {
  const t = tools[id];
  return (
    <span title={t.name} className={`flex h-10 items-center justify-center border bg-bg transition-colors duration-300 ${on ? "border-muted" : "border-line"} ${t.logo ? "w-10" : "px-2.5"}`}>
      {t.logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={t.logo} alt={t.name} width={18} height={18} className={`size-[18px] logo-mono ${on ? "logo-mono-on" : ""}`} />
      ) : (
        <span className={`text-[12px] whitespace-nowrap transition-colors ${on ? "text-fg" : "text-muted"}`}>{t.name}</span>
      )}
    </span>
  );
}
