"use client";

import { useEffect, useState } from "react";
import { services, type ServiceKey } from "@/content/services";
import { CoreGraphic } from "@/components/graphics/CoreGraphic";
import { CtaLink } from "@/components/layout/CtaLink";
import { ContactLink } from "@/components/analytics/ContactLink";
import { usePrefersReducedMotion, useViewport } from "@/lib/hooks";
import { selectService } from "@/lib/select";
import { CTA_LABEL, site } from "@/lib/site";

const CYCLE_MS = 2600;

/**
 * First screen as one composition: the promise on the left, the RTP core in
 * the centre, the four services on the right. Pointing at a service lights its
 * module; otherwise the modules take turns slowly while the hero is visible.
 */
export function HomeHero() {
  const [ref, view] = useViewport<HTMLDivElement>(0.2);
  const reduced = usePrefersReducedMotion();
  const [hover, setHover] = useState<ServiceKey | null>(null);
  const [tick, setTick] = useState(0);
  const cycling = view.visible && !reduced && hover === null;

  useEffect(() => {
    if (!cycling) return;
    const id = window.setInterval(() => setTick((t) => t + 1), CYCLE_MS);
    return () => window.clearInterval(id);
  }, [cycling]);

  const auto = view.entered && !reduced && tick > 0 ? services[(tick - 1) % services.length].key : null;
  const active = hover ?? auto;

  return (
    <section className="border-b border-line">
      <div className="wrap grid items-center gap-y-10 pt-14 pb-14 md:pt-20 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-12 lg:gap-x-6 lg:py-10">
        <div className="lg:col-span-5">
          <h1 className="text-hero font-medium">
            <span className="block text-muted">Менше рутини.</span>
            <span className="block">Більше прибутку.</span>
          </h1>
          <p className="mt-6 max-w-[400px] text-lead text-muted">Автоматизуємо процеси й розробляємо програмні рішення для бізнесу.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <CtaLink className="btn-primary" placement="hero">
              {CTA_LABEL}
            </CtaLink>
            <ContactLink method="telegram" href={site.telegramUrl} placement="hero" className="btn-secondary">
              Telegram
            </ContactLink>
          </div>
        </div>

        <div ref={ref} data-anim="" data-in={view.entered ? "" : undefined} className="-mx-5 sm:mx-0 lg:col-span-4 lg:-mx-12 xl:-mx-16">
          <CoreGraphic active={active} pulse={tick} />
        </div>

        <nav aria-label="Послуги" className="lg:col-span-3 lg:pl-10">
          <ul className="border-t border-line lg:border-t-0">
            {services.map((s) => {
              const on = active === s.key;
              return (
                <li key={s.key} className="border-b border-line lg:border-b-0">
                  <a
                    href="#pryklady"
                    onMouseEnter={() => setHover(s.key)}
                    onMouseLeave={() => setHover(null)}
                    onFocus={() => setHover(s.key)}
                    onBlur={() => setHover(null)}
                    onClick={() => selectService(s.key)}
                    className={`flex items-center gap-3 py-4 text-[16px] tracking-[-0.01em] transition-colors lg:py-2 ${on ? "text-fg" : "text-muted hover:text-fg"}`}
                  >
                    <span className={`size-2 shrink-0 transition-colors ${on ? "bg-brand" : "bg-line"}`} aria-hidden="true" />
                    {s.title}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </section>
  );
}
