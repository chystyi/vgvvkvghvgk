"use client";

import { useId, useState } from "react";
import { CtaLink } from "@/components/layout/CtaLink";
import { Arrow } from "@/components/ui/Arrow";

/*
 * "Скільки коштує ваша рутина?" — an estimate of the labour time spent on
 * repetitive work and of the share automation could release. The dial is the
 * RTP mark: the whole disc is the routine, the extracted red sector is the
 * share that could be automated.
 */

const WEEKS_PER_MONTH = 4.33;

const nf = new Intl.NumberFormat("uk-UA", { maximumFractionDigits: 0 });

type Field = { key: "people" | "hours" | "rate" | "share"; label: string; min: number; max: number; step: number; unit: string };

const FIELDS: Field[] = [
  { key: "people", label: "Працівників із повторюваними задачами", min: 1, max: 100, step: 1, unit: "" },
  { key: "hours", label: "Годин рутини на людину на тиждень", min: 1, max: 30, step: 1, unit: "год" },
  { key: "rate", label: "Вартість години роботи", min: 50, max: 1500, step: 10, unit: "₴" },
  { key: "share", label: "Частка, яку можна автоматизувати", min: 10, max: 90, step: 5, unit: "%" },
];

export function Calculator() {
  const uid = useId();
  const [v, setV] = useState({ people: 5, hours: 8, rate: 200, share: 50 });

  const routineHours = v.people * v.hours * WEEKS_PER_MONTH;
  const released = routineHours * (v.share / 100);
  const value = released * v.rate;

  return (
    <section id="kalkuliator" aria-labelledby="calc-title" className="scroll-mt-16 border-b border-line">
      <div className="wrap py-14 md:py-28">
        <div className="grid border border-line lg:grid-cols-12">
          <div className="border-b border-line p-6 sm:p-8 lg:col-span-6 lg:border-r lg:border-b-0 lg:p-10">
            <h2 id="calc-title" className="text-h2 font-medium">
              Скільки коштує ваша рутина?
            </h2>
            <p className="mt-4 max-w-[460px] text-[16px] leading-[1.6] text-muted">Оцініть, скільки робочого часу команда витрачає на повторювані задачі і скільки з нього можна звільнити.</p>

            <div className="mt-10 space-y-8">
              {FIELDS.map((f) => (
                <div key={f.key}>
                  <div className="flex items-baseline justify-between gap-4">
                    <label htmlFor={`${uid}-${f.key}`} className="text-[14px] text-muted">
                      {f.label}
                    </label>
                    <output htmlFor={`${uid}-${f.key}`} className="shrink-0 font-mono text-[15px] text-fg">
                      {nf.format(v[f.key])}
                      {f.unit && ` ${f.unit}`}
                    </output>
                  </div>
                  <input
                    id={`${uid}-${f.key}`}
                    type="range"
                    min={f.min}
                    max={f.max}
                    step={f.step}
                    value={v[f.key]}
                    onChange={(e) => setV((s) => ({ ...s, [f.key]: Number(e.target.value) }))}
                    className="range mt-3"
                    style={{ "--p": `${((v[f.key] - f.min) / (f.max - f.min)) * 100}%` } as React.CSSProperties}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col bg-surface lg:col-span-6">
            <div className="grid flex-1 items-center gap-8 p-6 sm:grid-cols-[200px_1fr] sm:p-8 lg:p-10">
              <Dial share={v.share} />
              <dl className="space-y-7" aria-live="polite">
                <div>
                  <dt className="text-[14px] text-muted">Часу можна звільнити щомісяця</dt>
                  <dd className="mt-1 text-[clamp(2.25rem,1.6rem+2vw,3.25rem)] leading-none font-medium tracking-[-0.05em]">
                    {nf.format(released)} <span className="text-[0.5em] tracking-[-0.02em] text-muted">год</span>
                  </dd>
                </div>
                <div>
                  <dt className="text-[14px] text-muted">Вартість цього часу</dt>
                  <dd className="mt-1 text-[clamp(2.25rem,1.6rem+2vw,3.25rem)] leading-none font-medium tracking-[-0.05em]">
                    {nf.format(value)} <span className="text-[0.5em] tracking-[-0.02em] text-muted">₴ / міс</span>
                  </dd>
                </div>
                <div className="text-[14px] text-muted">
                  Усього рутини: <span className="text-fg">{nf.format(routineHours)} год</span> на місяць
                </div>
              </dl>
            </div>
            <div className="border-t border-line p-6 sm:px-8 lg:px-10">
              <p className="text-[13px] leading-[1.6] text-muted">
                Розрахунок: працівники × години на тиждень × 4,33 тижня × частка автоматизації × вартість години. Це оцінка
                вартості робочого часу, а не гарантована економія чи прибуток: реальний ефект залежить від ваших процесів.
              </p>
              <CtaLink className="btn-primary mt-6" placement="calculator">
                Обговорити автоматизацію <Arrow />
              </CtaLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** The routine as a disc; the automatable share leaves it as a red sector. */
function Dial({ share }: { share: number }) {
  const c = 100;
  const r = 78;
  const a = (share / 100) * Math.PI * 2;
  const gap = 10;
  // Sector from 12 o'clock clockwise by `a`, pushed out along its bisector.
  const mid = -Math.PI / 2 + a / 2;
  const ox = Math.cos(mid) * gap;
  const oy = Math.sin(mid) * gap;
  const p = (ang: number, rad: number, dx = 0, dy = 0) => `${round(c + dx + Math.cos(ang) * rad)} ${round(c + dy + Math.sin(ang) * rad)}`;
  const start = -Math.PI / 2;
  const end = start + a;
  const large = a > Math.PI ? 1 : 0;
  const sector = `M${round(c + ox)} ${round(c + oy)}L${p(start, r, ox, oy)}A${r} ${r} 0 ${large} 1 ${p(end, r, ox, oy)}Z`;
  const rest = `M${c} ${c}L${p(end, r)}A${r} ${r} 0 ${large ? 0 : 1} 1 ${p(start + Math.PI * 2, r)}Z`;
  return (
    <svg viewBox="0 0 200 200" className="mx-auto block w-[180px] sm:w-full" aria-hidden="true">
      {Array.from({ length: 60 }, (_, i) => {
        const ang = (i / 60) * Math.PI * 2;
        const major = i % 5 === 0;
        return (
          <line
            key={i}
            x1={round(c + Math.cos(ang) * (major ? 86 : 89))}
            y1={round(c + Math.sin(ang) * (major ? 86 : 89))}
            x2={round(c + Math.cos(ang) * 94)}
            y2={round(c + Math.sin(ang) * 94)}
            stroke="var(--color-muted)"
            strokeOpacity={major ? 0.9 : 0.4}
            strokeWidth="1"
          />
        );
      })}
      <path d={rest} fill="var(--color-fg)" />
      <path d={sector} fill="var(--color-brand)" />
    </svg>
  );
}

const round = (n: number) => Math.round(n * 100) / 100;
