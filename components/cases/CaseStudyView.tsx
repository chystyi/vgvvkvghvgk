import Link from "next/link";
import { caseStatusLabel, type CaseStudy } from "@/content/cases";
import { services } from "@/content/services";
import { CaseMediaView } from "./CaseMediaView";
import { CaseGrid } from "./CaseGrid";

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

  return (
    <article>
      <header className="frame pt-14 pb-12 md:pt-20">
        <p className="label">
          <Link href="/keisy" className="hover:text-ink">Кейси</Link>
          <span className="mx-2 text-line">/</span>
          {service?.title}
        </p>
        <h1 className="mt-6 max-w-[900px] text-h1 font-semibold">{item.title}</h1>
        <p className="mt-6 max-w-[680px] text-lead text-muted">{item.summary}</p>
        <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-line pt-6 md:grid-cols-4">
          {meta.map((m) => (
            <div key={m.k}>
              <dt className="label">{m.k}</dt>
              <dd className="mt-2 text-[15px]">{m.v}</dd>
            </div>
          ))}
        </dl>
      </header>

      <div className="frame">
        <div className="aspect-[16/9] overflow-hidden rounded-xl border border-line bg-mist">
          <CaseMediaView media={item.cover} priority sizes="(min-width: 1240px) 1144px, 100vw" />
        </div>
      </div>

      {item.results && item.results.length > 0 && (
        <section className="frame mt-16 grid gap-6 border-t border-line pt-10 sm:grid-cols-3">
          {item.results.map((r) => (
            <div key={r.label}>
              <p className="text-[44px] leading-none font-semibold tracking-[-0.04em]">{r.value}</p>
              <p className="mt-3 text-[15px] text-muted">{r.label}</p>
              {r.note && <p className="label mt-2">{r.note}</p>}
            </div>
          ))}
        </section>
      )}

      <section className="frame mt-16 md:mt-24">
        {blocks.map((b) => (
          <div key={b.k} className="grid gap-4 border-t border-line py-10 md:grid-cols-12">
            <h2 className="label pt-1.5 md:col-span-3">{b.k}</h2>
            <p className="text-[18px] leading-[1.7] md:col-span-8">{b.v}</p>
          </div>
        ))}
        <div className="grid gap-4 border-t border-line py-10 md:grid-cols-12">
          <h2 className="label pt-1.5 md:col-span-3">Можливості</h2>
          <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2 md:col-span-8">
            {item.features.map((f) => (
              <li key={f} className="flex gap-3 text-[16px] leading-[1.6]">
                <span className="mt-[10px] size-1.5 shrink-0 bg-brand" aria-hidden="true" />
                {f}
              </li>
            ))}
          </ul>
        </div>
        <div className="grid gap-4 border-t border-line py-10 md:grid-cols-12">
          <h2 className="label pt-1.5 md:col-span-3">Технології</h2>
          <ul className="flex flex-wrap gap-2 md:col-span-8">
            {item.technology.map((t) => (
              <li key={t} className="rounded-[4px] border border-line px-2.5 py-1 font-mono text-[12px]">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {item.media && item.media.length > 0 && (
        <section className="frame mt-6 grid gap-6 md:grid-cols-2">
          {item.media.map((m) => (
            <figure key={m.src} className={m.type === "image" && m.width / m.height > 1.9 ? "md:col-span-2" : ""}>
              <div className="overflow-hidden rounded-lg border border-line bg-mist">
                <CaseMediaView media={m} sizes="(min-width: 768px) 50vw, 100vw" />
              </div>
              {m.caption && <figcaption className="label mt-3">{m.caption}</figcaption>}
            </figure>
          ))}
        </section>
      )}

      <section className="frame mt-24 border-t border-line pt-14 pb-4">
        <h2 className="mb-10 text-[28px] font-semibold tracking-[-0.03em]">Інші проєкти</h2>
        <CaseGrid count={3} filter={(c) => c.slug !== item.slug} />
      </section>
    </article>
  );
}
