import Link from "next/link";
import { caseSlots, caseStatusLabel, type CaseStudy } from "@/content/cases";
import { services } from "@/content/services";
import { ContactSection } from "@/components/forms/ContactSection";
import { CaseMediaView } from "./CaseMediaView";
import { CaseTile } from "./CaseTile";

/** Template for an individual case study page. All content comes from content/cases.ts. */
export function CaseStudyView({ item }: { item: CaseStudy }) {
  const service = services.find((s) => s.key === item.category);
  const meta = [
    { k: "Напрям", v: service ? <Link href={`/${service.slug}`} className="underline underline-offset-4 hover:text-brand">{service.title}</Link> : null },
    { k: "Статус", v: caseStatusLabel[item.status] },
    { k: "Клієнт", v: item.client ? (item.client.public ? item.client.name : item.client.industry ?? null) : null },
    { k: "Рік", v: item.year ?? null },
  ].filter((m) => m.v);

  const blocks = [
    { k: "Мета", v: item.objective },
    { k: "Що заважало", v: item.challenge },
    { k: "Що зробили", v: item.solution },
  ];
  const others = caseSlots(2, (c) => c.slug !== item.slug);

  return (
    <article>
      <header className="frame pt-16 pb-12 md:pt-24">
        <Link href="/keisy" className="text-[14px] text-muted hover:text-ink">
          ← Усі роботи
        </Link>
        <h1 className="mt-8 max-w-[960px] text-h1 font-semibold">{item.title}</h1>
        <p className="mt-6 max-w-[680px] text-lead text-muted">{item.summary}</p>
      </header>

      <dl className="frame-flush grid grid-cols-2 gap-px border-y border-line bg-line md:grid-cols-4">
        {meta.map((m) => (
          <div key={m.k} className="bg-white px-5 py-5 sm:px-8 lg:px-10">
            <dt className="text-[13px] text-muted">{m.k}</dt>
            <dd className="mt-1.5 text-[15px] font-medium">{m.v}</dd>
          </div>
        ))}
      </dl>

      <div className="frame-flush border-b border-line">
        <div className="aspect-[16/9] overflow-hidden bg-ink/[0.03]">
          <CaseMediaView media={item.cover} priority sizes="(min-width: 1240px) 1240px, 100vw" />
        </div>
      </div>

      {item.results && item.results.length > 0 && (
        <section className="frame-flush grid gap-px border-b border-line bg-line sm:grid-cols-3">
          {item.results.map((r) => (
            <div key={r.label} className="bg-white px-5 py-10 sm:px-8 lg:px-10">
              <p className="text-[48px] leading-none font-semibold tracking-[-0.05em]">{r.value}</p>
              <p className="mt-3 text-[15px] text-muted">{r.label}</p>
              {r.note && <p className="mt-2 text-[13px] text-muted">{r.note}</p>}
            </div>
          ))}
        </section>
      )}

      <section className="frame">
        {blocks.map((b) => (
          <div key={b.k} className="grid gap-4 border-b border-line py-12 md:grid-cols-12">
            <h2 className="text-[15px] font-medium text-muted md:col-span-3">{b.k}</h2>
            <p className="text-[19px] leading-[1.65] tracking-[-0.01em] md:col-span-8">{b.v}</p>
          </div>
        ))}
        <div className="grid gap-4 border-b border-line py-12 md:grid-cols-12">
          <h2 className="text-[15px] font-medium text-muted md:col-span-3">Можливості</h2>
          <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2 md:col-span-8">
            {item.features.map((f) => (
              <li key={f} className="flex gap-3 text-[16px] leading-[1.6]">
                <span className="mt-[9px] size-1.5 shrink-0 bg-ink" aria-hidden="true" />
                {f}
              </li>
            ))}
          </ul>
        </div>
        <div className="grid gap-4 py-12 md:grid-cols-12">
          <h2 className="text-[15px] font-medium text-muted md:col-span-3">Технології</h2>
          <p className="text-[16px] leading-[1.6] md:col-span-8">{item.technology.join(" · ")}</p>
        </div>
      </section>

      {item.media && item.media.length > 0 && (
        <section className="frame-flush grid gap-px border-t border-line bg-line md:grid-cols-2">
          {item.media.map((m) => (
            <figure key={m.src} className={`bg-white p-3 sm:p-4 ${m.type === "image" && m.width / m.height > 1.9 ? "md:col-span-2" : ""}`}>
              <div className="overflow-hidden bg-ink/[0.03]">
                <CaseMediaView media={m} sizes="(min-width: 768px) 50vw, 100vw" />
              </div>
              {m.caption && <figcaption className="mt-3 text-[13px] text-muted">{m.caption}</figcaption>}
            </figure>
          ))}
        </section>
      )}

      {others.some(Boolean) && (
        <section className="border-t border-line">
          <div className="frame pt-20 pb-10">
            <h2 className="text-h2 font-semibold">Інші роботи</h2>
          </div>
          <div className="frame-flush grid gap-px border-t border-line bg-line sm:grid-cols-2">
            {others.map((c, i) => (
              <CaseTile key={c?.slug ?? i} item={c} />
            ))}
          </div>
        </section>
      )}

      <ContactSection placement={`case_${item.slug}`} service={item.category} title="Хочете схоже рішення?" />
    </article>
  );
}
