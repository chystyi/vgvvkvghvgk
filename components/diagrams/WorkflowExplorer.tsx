"use client";

import { useEffect, useRef, useState } from "react";
import { workflows, type WorkflowId } from "@/content/workflows";
import { usePrefersReducedMotion } from "@/lib/hooks";

/*
 * Interactive input → processing → output diagram. When a tab is selected (or
 * scrolled into view), items light up in the order the process actually runs.
 */

const TICK_MS = 240;

export function WorkflowExplorer({ ids }: { ids: WorkflowId[] }) {
  const [active, setActiveState] = useState<WorkflowId>(ids[0]);
  const [tick, setTick] = useState(0);
  const [inView, setInView] = useState(false);
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const wf = workflows[active];
  const total = wf.input.items.length + wf.steps.length + wf.output.items.length;

  const setActive = (id: WorkflowId) => {
    setActiveState(id);
    setTick(0);
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setInView(true), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reduced || !inView) return;
    const id = window.setInterval(() => {
      setTick((t) => {
        if (t >= total) {
          window.clearInterval(id);
          return t;
        }
        return t + 1;
      });
    }, TICK_MS);
    return () => window.clearInterval(id);
  }, [active, inView, reduced, total]);

  const nIn = wf.input.items.length;
  const nSteps = wf.steps.length;
  const lit = (i: number) => reduced || tick > i;

  const onKeyDown = (e: React.KeyboardEvent) => {
    const i = ids.indexOf(active);
    let next = i;
    if (e.key === "ArrowRight") next = (i + 1) % ids.length;
    else if (e.key === "ArrowLeft") next = (i - 1 + ids.length) % ids.length;
    else return;
    e.preventDefault();
    setActive(ids[next]);
    document.getElementById(`wf-tab-${ids[next]}`)?.focus();
  };

  return (
    <div ref={ref}>
      {ids.length > 1 && (
        <div role="tablist" aria-label="Процеси" onKeyDown={onKeyDown} className="-mx-5 mb-8 flex overflow-x-auto px-5 sm:mx-0 sm:px-0">
          <div className="flex gap-1 rounded-lg border border-line bg-mist p-1">
            {ids.map((id) => {
              const on = id === active;
              return (
                <button
                  key={id}
                  id={`wf-tab-${id}`}
                  role="tab"
                  type="button"
                  aria-selected={on}
                  aria-controls="wf-panel"
                  tabIndex={on ? 0 : -1}
                  onClick={() => setActive(id)}
                  className={`h-9 rounded-md px-4 text-[14px] whitespace-nowrap transition-colors ${
                    on ? "bg-white text-ink shadow-[0_0_0_1px_var(--color-line)]" : "text-muted hover:text-ink"
                  }`}
                >
                  {workflows[id].tab}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div id="wf-panel" role="tabpanel" aria-labelledby={`wf-tab-${active}`} className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h3 className="text-[26px] leading-[1.15] font-semibold tracking-[-0.03em]">{wf.title}</h3>
          <p className="mt-4 text-[16px] leading-[1.65] text-muted">{wf.summary}</p>
          {wf.human && (
            <p className="mt-6 flex items-start gap-2.5 border-t border-line pt-5 text-[14px] text-ink">
              <span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />
              {wf.human}
            </p>
          )}
        </div>

        <div className="lg:col-span-8">
          <div className="grid items-stretch gap-0 md:grid-cols-[1fr_28px_1.15fr_28px_1fr]">
            <Column title={wf.input.title} index="01">
              {wf.input.items.map((t, i) => (
                <Item key={t} text={t} on={lit(i)} />
              ))}
            </Column>
            <Connector on={lit(nIn - 1)} />
            <Column title="RTP обробляє" index="02" strong>
              {wf.steps.map((t, i) => (
                <Item key={t} text={t} on={lit(nIn + i)} numbered={i + 1} />
              ))}
            </Column>
            <Connector on={lit(nIn + nSteps - 1)} />
            <Column title={wf.output.title} index="03">
              {wf.output.items.map((t, i) => (
                <Item key={t} text={t} on={lit(nIn + nSteps + i)} check />
              ))}
            </Column>
          </div>
        </div>
      </div>
    </div>
  );
}

function Column({ title, index, strong = false, children }: { title: string; index: string; strong?: boolean; children: React.ReactNode }) {
  return (
    <div className={`rounded-lg border bg-white ${strong ? "border-ink" : "border-line"}`}>
      <p className="flex items-center justify-between border-b border-line px-4 py-3 font-mono text-[12px] text-muted">
        <span>{title}</span>
        <span className="text-brand">{index}</span>
      </p>
      <ul className="space-y-1 p-2">{children}</ul>
    </div>
  );
}

function Item({ text, on, numbered, check }: { text: string; on: boolean; numbered?: number; check?: boolean }) {
  return (
    <li
      className={`flex items-start gap-2.5 rounded-md px-2.5 py-2.5 text-[14px] leading-snug transition-colors duration-300 ${
        on ? "text-ink" : "text-muted/70"
      }`}
    >
      <span
        className={`mt-[1px] flex h-[18px] min-w-[18px] items-center justify-center rounded-[4px] border font-mono text-[10px] transition-colors duration-300 ${
          on ? (check ? "border-brand bg-brand text-white" : "border-ink text-ink") : "border-line text-transparent"
        }`}
        aria-hidden="true"
      >
        {check ? "✓" : numbered ?? "•"}
      </span>
      {text}
    </li>
  );
}

function Connector({ on }: { on: boolean }) {
  return (
    <div className="flex items-center justify-center py-2 md:py-0" aria-hidden="true">
      <span className="relative block h-6 w-px bg-line md:h-px md:w-full">
        <span
          className={`absolute inset-0 bg-brand transition-transform duration-300 ${on ? "scale-100" : "scale-y-0 md:scale-x-0 md:scale-y-100"} origin-top md:origin-left`}
        />
      </span>
    </div>
  );
}
