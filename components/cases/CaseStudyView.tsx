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
    { k: "Напрям", v: service ? <Link href={`/${service.slug}`} className="underline underline-offset-4 hover:text-muted">{service.title}</Link> : null },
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
      <header className="wrap pt-16 pb-12 md:pt-24">
        <Link href="/keisy" className="text-[14px] text-muted hover:text-fg">
          ← Усі роботи
        </Link>
        <h1 className="mt-8 max-w-[960px] text-h1 font-medium">{item.title}</h1>
        <p className="mt-6 max-w-[680px] text-lead text-muted">{item.summary}</p>
        <dl className="mt-12 grid grid-cols-2 border-t border-line md:grid-cols-4">
          {meta.map((m) => (
            <div key={m.k} className="pt-5 pr-6">
              <dt className="text-[13px] text-muted">{m.k}</dt>
              <dd className="mt-1.5 text-[15px]">{m.v}</dd>
            </div>
          ))}
        </dl>
      </header>

      <div className="wrap">
        <div className="aspect-[16/9] overflow-hidden border border-line bg-surface">
          <CaseMediaView media={item.cover} priority sizes="(min-width: 1400px) 1340px, 100vw" />
        </div>
      </div>

      {item.results && item.results.length > 0 && (
        <section className="wrap mt-16 grid gap-8 sm:grid-cols-3">
          {item.results.map((r) => (
            <div key={r.label} className="border-t border-line pt-6">
              <p className="text-[48px] leading-none font-medium tracking-[-0.05em]">{r.value}</p>
              <p className="mt-3 text-[15px] text-muted">{r.label}</p>
              {r.note && <p className="mt-2 text-[13px] text-muted">{r.note}</p>}
            </div>
          ))}
        </section>
      )}

      <section className="wrap mt-16">
        {[...blocks, { k: "Можливості", v: item.features.join(" · ") }, { k: "Технології", v: item.technology.join(" · ") }].map((b) => (
          <div key={b.k} className="grid gap-4 border-t border-line py-10 md:grid-cols-12">
            <h2 className="text-[15px] text-muted md:col-span-3">{b.k}</h2>
            <p className="text-[18px] leading-[1.65] md:col-span-8">{b.v}</p>
          </div>
        ))}
      </section>

      {item.media && item.media.length > 0 && (
        <section className="wrap mt-6 grid gap-4 md:grid-cols-2">
          {item.media.map((m) => (
            <figure key={m.src} className={m.type === "image" && m.width / m.height > 1.9 ? "md:col-span-2" : ""}>
              <div className="overflow-hidden border border-line bg-surface">
                <CaseMediaView media={m} sizes="(min-width: 768px) 50vw, 100vw" />
              </div>
              {m.caption && <figcaption className="mt-3 text-[13px] text-muted">{m.caption}</figcaption>}
            </figure>
          ))}
        </section>
      )}

      {others.some(Boolean) && (
        <section className="wrap mt-24">
          <h2 className="text-h2 font-medium">Інші роботи</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {others.map((c, i) => (
              <CaseTile key={c?.slug ?? i} item={c} />
            ))}
          </div>
        </section>
      )}

      <div className="mt-24 border-t border-line">
        <ContactSection placement={`case_${item.slug}`} service={item.category} title="Хочете схоже рішення?" />
      </div>
    </article>
  );
}
