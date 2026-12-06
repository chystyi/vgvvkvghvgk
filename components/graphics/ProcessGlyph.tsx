"use client";

import type { CSSProperties } from "react";
import { useViewport } from "@/lib/hooks";

/**
 * A circle that fills one quarter per stage, clockwise from twelve — the same
 * construction as the logo. Completed quarters are ink, the current one red.
 */
export function ProcessGlyph({ step }: { step: 1 | 2 | 3 | 4 | number }) {
  const [ref, view] = useViewport<HTMLDivElement>(0.4);
  const c = 48;
  const r = 44;
  const quarter = (k: number) => {
    const a0 = (k * Math.PI) / 2 - Math.PI / 2;
    const a1 = a0 + Math.PI / 2;
    const p = (n: number) => Math.round(n * 100) / 100;
    return `M${c} ${c}L${p(c + r * Math.cos(a0))} ${p(c + r * Math.sin(a0))}A${r} ${r} 0 0 1 ${p(c + r * Math.cos(a1))} ${p(c + r * Math.sin(a1))}Z`;
  };
  return (
    <div ref={ref} data-anim="" data-in={view.entered ? "" : undefined}>
      <svg viewBox="0 0 96 96" className="size-14 sm:size-20 md:size-24" aria-hidden="true">
        <circle cx={c} cy={c} r={r} fill="none" stroke="var(--color-ink)" strokeWidth="1.25" />
        <path d={`M${c} ${c - r}V${c + r}M${c - r} ${c}H${c + r}`} stroke="var(--color-line)" strokeWidth="1" />
        {Array.from({ length: step }, (_, k) => (
          <path
            key={k}
            d={quarter(k)}
            className="a-fade"
            style={{ "--d": `${0.15 + k * 0.12}s` } as CSSProperties}
            fill={k === step - 1 ? "var(--color-brand)" : "var(--color-ink)"}
          />
        ))}
      </svg>
    </div>
  );
}
