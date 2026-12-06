"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { services, type ServiceKey } from "@/content/services";
import { ServiceGraphic } from "@/components/graphics/ServiceGraphic";
import { Arrow } from "@/components/ui/Arrow";
import { SELECT_EVENT } from "@/lib/select";

/**
 * One panel instead of four cards: choose a service, see what it looks like
 * in practice. Small screens use horizontal pills instead of the side list.
 */
export function Explorer() {
  const [active, setActive] = useState<ServiceKey>(services[0].key);

  useEffect(() => {
    const on = (e: Event) => setActive((e as CustomEvent<ServiceKey>).detail);
    window.addEventListener(SELECT_EVENT, on);
    return () => window.removeEventListener(SELECT_EVENT, on);
  }, []);

  const s = services.find((x) => x.key === active)!;

  return (
    <section id="pryklady" aria-labelledby="pryklady-title" className="scroll-mt-16 border-b border-line">
      <div className="wrap py-14 md:py-28">
        <h2 id="pryklady-title" className="max-w-[640px] text-h2 font-medium">
          Чотири напрями, одна інженерна команда
        </h2>

        {/* Desktop: one panel with a service switcher */}
        <div className="mt-12 hidden border border-line lg:grid lg:grid-cols-12">
          <div role="tablist" aria-label="Послуги" aria-orientation="vertical" className="flex flex-col border-r border-line lg:col-span-4">
            {services.map((x) => {
              const on = x.key === active;
              return (
                <button
                  key={x.key}
                  role="tab"
                  type="button"
                  id={`tab-${x.key}`}
                  aria-selected={on}
                  aria-controls="pryklady-panel"
                  onClick={() => setActive(x.key)}
                  onKeyDown={(e) => {
                    const i = services.findIndex((y) => y.key === active);
                    const n = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
                    if (!n) return;
                    e.preventDefault();
                    const next = services[(i + n + services.length) % services.length].key;
                    setActive(next);
                    document.getElementById(`tab-${next}`)?.focus();
                  }}
                  tabIndex={on ? 0 : -1}
                  className={`flex flex-1 items-center justify-between gap-4 border-b border-line px-8 py-8 text-left text-[22px] leading-tight font-medium tracking-[-0.03em] transition-colors last:border-b-0 ${
                    on ? "bg-surface text-fg" : "text-muted hover:text-fg"
                  }`}
                >
                  {x.title}
                  <span className={`size-2.5 shrink-0 transition-colors ${on ? "bg-brand" : "bg-transparent"}`} aria-hidden="true" />
                </button>
              );
            })}
          </div>
          <div id="pryklady-panel" role="tabpanel" aria-labelledby={`tab-${active}`} className="lg:col-span-8">
            <div className="border-b border-line">
              <ServiceGraphic key={active} kind={active} />
            </div>
            <Detail s={s} />
          </div>
        </div>

        {/* Mobile and tablet: the same switcher as horizontal pills */}
        <div className="mt-8 lg:hidden">
          <div role="tablist" aria-label="Послуги" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0">
            {services.map((x) => (
              <button
                key={x.key}
                type="button"
                role="tab"
                aria-selected={x.key === active}
                onClick={() => setActive(x.key)}
                className={`h-10 shrink-0 rounded-full border px-4 text-[14px] whitespace-nowrap transition-colors ${
                  x.key === active ? "border-fg bg-fg text-bg" : "border-line text-muted"
                }`}
              >
                {x.title}
              </button>
            ))}
          </div>
          <article className="mt-4 border border-line">
            <div className="border-b border-line">
              <ServiceGraphic key={active} kind={active} />
            </div>
            <Detail s={s} />
          </article>
        </div>
      </div>
    </section>
  );
}

function Detail({ s }: { s: (typeof services)[number] }) {
  return (
    <div className="grid gap-6 px-5 py-7 sm:px-8 md:grid-cols-12 md:py-8">
      <p className="text-[19px] leading-[1.45] tracking-[-0.015em] md:col-span-12">{s.line}</p>
      <ul className="space-y-3 md:col-span-8">
        {s.examples.map((e) => (
          <li key={e} className="flex gap-3 text-[16px] leading-[1.55]">
            <span className="mt-[9px] size-1.5 shrink-0 bg-muted" aria-hidden="true" />
            {e}
          </li>
        ))}
      </ul>
      <div className="md:col-span-4 md:self-end md:text-right">
        <Link href={`/${s.slug}`} className="link">
          Детальніше <Arrow />
        </Link>
      </div>
    </div>
  );
}
