import Link from "next/link";
import { services, serviceBySlug, type ServiceSlug } from "@/content/services";
import { caseSlots } from "@/content/cases";
import { ServiceGraphic } from "@/components/graphics/ServiceGraphic";
import { CaseTile } from "@/components/cases/CaseTile";
import { ContactSection } from "@/components/forms/ContactSection";
import { CtaLink } from "@/components/layout/CtaLink";
import { ContactLink } from "@/components/analytics/ContactLink";
import { SectionHead } from "@/components/ui/SectionHead";
import { Faq, faqJsonLd } from "@/components/ui/Faq";
import { JsonLd } from "@/components/ui/JsonLd";
import { Arrow } from "@/components/ui/Arrow";
import { ReviewNote } from "@/components/ui/ReviewNote";
import { CTA_LABEL, site } from "@/lib/site";
import { serviceJsonLd } from "@/lib/seo";

/** Independent landing page for one service — suitable as an ad destination. */
export function ServicePage({ slug }: { slug: ServiceSlug }) {
  const s = serviceBySlug(slug);
  const others = services.filter((o) => o.slug !== slug);
  const slots = caseSlots(2, (c) => c.category === s.key);

  return (
    <>
      <JsonLd data={serviceJsonLd(s)} />
      <JsonLd data={faqJsonLd(s.faq)} />

      {/* Hero: headline and graphic share one row */}
      <section>
        <div className="frame-flush grid gap-px bg-line lg:grid-cols-2">
          <div className="flex flex-col bg-white px-5 pt-14 pb-12 sm:px-8 md:pt-20 lg:px-10 lg:pb-14">
            <Link href="/#posluhy" className="text-[14px] text-muted hover:text-ink">
              {s.title}
            </Link>
            <h1 className="mt-6 text-h1 font-semibold">{s.h1}</h1>
            <p className="mt-6 max-w-[520px] text-lead text-muted">{s.card}</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row lg:mt-auto lg:pt-12">
              <CtaLink className="btn-primary" placement={`service_${s.key}_hero`}>
                {CTA_LABEL}
              </CtaLink>
              <ContactLink method="telegram" href={site.telegramUrl} placement={`service_${s.key}_hero`} className="btn-secondary">
                Написати в Telegram
              </ContactLink>
            </div>
          </div>
          <div className="relative aspect-[4/3] bg-white lg:aspect-auto">
            <ServiceGraphic kind={s.key} fill className="absolute inset-0" />
          </div>
        </div>
      </section>

      {/* Practical applications: an editorial list, not a wall of cards */}
      <section aria-labelledby="use-title" className="border-t border-line">
        <SectionHead id="use-title" title={s.useCasesTitle} />
        <ul className="frame border-t border-line">
          {s.useCases.map((u) => (
            <li key={u.title} className="grid gap-2 border-b border-line py-6 last:border-b-0 md:grid-cols-12 md:gap-8 md:py-7">
              <h3 className="text-[19px] leading-snug font-semibold tracking-[-0.025em] md:col-span-5 lg:col-span-4">{u.title}</h3>
              <p className="max-w-[620px] text-[16px] leading-[1.6] text-muted md:col-span-7 lg:col-span-8">{u.body}</p>
            </li>
          ))}
        </ul>
        {s.note && (
          <div className="frame pb-10">
            <p className="text-[14px] text-muted">{s.note}</p>
            <ReviewNote>Підтвердьте перелік платформ — показуємо лише ті, з якими готові працювати.</ReviewNote>
          </div>
        )}
      </section>

      {/* Future case studies in this direction */}
      <section aria-labelledby="cases-title" className="border-t border-line">
        <SectionHead
          id="cases-title"
          title="Роботи в цьому напрямі"
          aside={
            <Link href="/keisy" className="link">
              Усі роботи <Arrow />
            </Link>
          }
        />
        <div className="frame-flush grid gap-px border-t border-line bg-line sm:grid-cols-2">
          {slots.map((c, i) => (
            <CaseTile key={c?.slug ?? i} item={c} />
          ))}
        </div>
      </section>

      <section aria-labelledby="faq-title" className="border-t border-line">
        <div className="frame grid gap-8 pt-20 pb-20 md:pt-28 md:pb-28 lg:grid-cols-12">
          <h2 id="faq-title" className="text-h2 font-semibold lg:col-span-4">
            Питання
          </h2>
          <div className="lg:col-span-8">
            <Faq items={s.faq} />
          </div>
        </div>
      </section>

      <ContactSection service={s.key} placement={`service_${s.key}`} />

      <nav aria-label="Інші послуги" className="frame-flush grid gap-px bg-line md:grid-cols-3">
        {others.map((o) => (
          <Link key={o.slug} href={`/${o.slug}`} className="group flex items-center justify-between gap-4 bg-white px-5 py-7 sm:px-8 lg:px-10">
            <span className="text-[16px] font-medium tracking-[-0.015em]">{o.title}</span>
            <Arrow />
          </Link>
        ))}
      </nav>
    </>
  );
}
