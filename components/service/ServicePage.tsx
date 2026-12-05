import Link from "next/link";
import { services, serviceBySlug, type ServiceSlug } from "@/content/services";
import { WorkflowExplorer } from "@/components/diagrams/WorkflowExplorer";
import { Process } from "@/components/home/Process";
import { CaseGrid } from "@/components/cases/CaseGrid";
import { CtaSection } from "@/components/forms/CtaSection";
import { CtaLink } from "@/components/layout/CtaLink";
import { ContactLink } from "@/components/analytics/ContactLink";
import { Section } from "@/components/ui/Section";
import { Faq, faqJsonLd } from "@/components/ui/Faq";
import { JsonLd } from "@/components/ui/JsonLd";
import { Reveal } from "@/components/ui/Reveal";
import { Arrow } from "@/components/ui/Arrow";
import { ReviewNote } from "@/components/ui/ReviewNote";
import { CTA_LABEL, site } from "@/lib/site";
import { serviceJsonLd } from "@/lib/seo";

/** Independent landing page for one service — suitable as an ad destination. */
export function ServicePage({ slug }: { slug: ServiceSlug }) {
  const s = serviceBySlug(slug);
  const others = services.filter((o) => o.slug !== slug);

  return (
    <>
      <JsonLd data={serviceJsonLd(s)} />
      <JsonLd data={faqJsonLd(s.faq)} />

      {/* Hero */}
      <section>
        <div className="frame grid gap-12 pt-14 pb-20 md:pt-20 md:pb-28 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="label">
              <Link href="/#posluhy" className="hover:text-ink">Послуги</Link>
              <span className="mx-2 text-line">/</span>
              <span className="text-brand">{s.n}</span> {s.title}
            </p>
            <h1 className="mt-8 text-h1 font-semibold">{s.h1}</h1>
            <p className="mt-6 max-w-[600px] text-lead text-muted">{s.lead}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <CtaLink className="btn-primary" placement={`service_${s.key}_hero`}>
                {CTA_LABEL}
              </CtaLink>
              <ContactLink method="telegram" href={site.telegramUrl} placement={`service_${s.key}_hero`} className="btn-secondary">
                Написати в Telegram
              </ContactLink>
            </div>
          </div>
          <Reveal className="lg:col-span-5 lg:pt-12">
            <div className="rounded-xl border border-line bg-white">
              <p className="border-b border-line px-6 py-4 font-mono text-[12px] text-muted">{s.situationsTitle}</p>
              <ul>
                {s.situations.map((t) => (
                  <li key={t} className="flex gap-3 border-b border-line px-6 py-4 text-[15px] leading-[1.55] last:border-b-0">
                    <span className="mt-[9px] size-1.5 shrink-0 bg-brand" aria-hidden="true" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <Section index="01" label={s.useCasesTitle} title="Підлаштовуємо під ваші процеси, а не навпаки" lead="Кілька типових задач. Кожне рішення будуємо під сервіси, якими ви вже користуєтесь, і під те, як насправді працює ваша команда.">
        <ul className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {s.useCases.map((u, i) => (
            <Reveal as="li" key={u.title} delay={(i % 4) * 60} className="bg-white p-6">
              <span className="font-mono text-[12px] text-brand">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-5 text-[17px] leading-snug font-semibold tracking-[-0.015em]">{u.title}</h3>
              <p className="mt-2 text-[14.5px] leading-[1.6] text-muted">{u.body}</p>
            </Reveal>
          ))}
        </ul>
        {s.note && (
          <>
            <p className="mt-6 text-[14px] text-muted">{s.note}</p>
            <ReviewNote>Підтвердьте перелік платформ — показуємо лише ті, з якими готові працювати.</ReviewNote>
          </>
        )}
      </Section>

      <Section index="02" label="Як це працює" title="Від входу до результату" lead="Приклади процесів, які ми автоматизуємо в межах цього напряму." tone="mist">
        <div className="rounded-xl border border-line bg-white p-5 md:p-8">
          <WorkflowExplorer ids={s.workflows} />
        </div>
      </Section>

      <Section index="03" label="Що ви отримуєте" title="Не просто код, а робочий процес">
        <ul className="grid gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-2">
          {s.deliverables.map((d) => (
            <li key={d} className="flex items-start gap-4 bg-white p-6 text-[17px] leading-[1.5] md:p-7">
              <span className="mt-[3px] flex size-5 shrink-0 items-center justify-center rounded-full bg-brand text-[11px] text-white" aria-hidden="true">
                ✓
              </span>
              {d}
            </li>
          ))}
        </ul>
      </Section>

      <Section
        index="04"
        label="Кейси"
        title="Проєкти в цьому напрямі"
        aside={
          <Link href="/keisy" className="link-arrow">
            Усі кейси <Arrow />
          </Link>
        }
      >
        <CaseGrid count={2} filter={(c) => c.category === s.key} />
      </Section>

      <Section index="05" label="Як працюємо" title="Чотири зрозумілі етапи" tone="mist">
        <Process />
      </Section>

      <Section index="06" label="Питання" title="Що зазвичай питають">
        <div className="grid lg:grid-cols-12">
          <div className="lg:col-span-9 lg:col-start-4">
            <Faq items={s.faq} />
          </div>
        </div>
      </Section>

      <CtaSection
        index="07"
        service={s.key}
        placement={`service_${s.key}`}
        title="Розкажіть, що хочете змінити"
        lead="Опишіть процес, який забирає найбільше часу. Відповімо й запропонуємо, як його автоматизувати."
      />

      <section className="border-t border-line">
        <div className="frame grid gap-px py-0 md:grid-cols-3">
          {others.map((o) => (
            <Link key={o.slug} href={`/${o.slug}`} className="group flex items-center justify-between gap-4 border-b border-line py-6 md:border-b-0 md:py-8 md:pr-6">
              <span>
                <span className="label">Інший напрям · {o.n}</span>
                <span className="mt-2 block text-[17px] font-medium tracking-[-0.01em]">{o.title}</span>
              </span>
              <Arrow />
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
