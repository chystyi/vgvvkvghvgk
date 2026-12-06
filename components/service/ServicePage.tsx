import Link from "next/link";
import { services, serviceBySlug, type ServiceSlug } from "@/content/services";
import { ServiceGraphic } from "@/components/graphics/ServiceGraphic";
import { ContactSection } from "@/components/forms/ContactSection";
import { Scenarios } from "@/components/home/Scenarios";
import { CtaLink } from "@/components/layout/CtaLink";
import { ContactLink } from "@/components/analytics/ContactLink";
import { JsonLd } from "@/components/ui/JsonLd";
import { Arrow } from "@/components/ui/Arrow";
import { ReviewNote } from "@/components/ui/ReviewNote";
import { CTA_LABEL, site } from "@/lib/site";
import { serviceJsonLd } from "@/lib/seo";

/** The illustrative scenario that opens first on each service page. */
const SCENARIO = { automation: 0, ecommerce: 1, ai: 2, development: 3 } as const;

/** Independent landing page for one service — an ad destination. */
export function ServicePage({ slug }: { slug: ServiceSlug }) {
  const s = serviceBySlug(slug);
  const others = services.filter((o) => o.slug !== slug);
  const odd = s.useCases.length % 2 === 1;

  return (
    <>
      <JsonLd data={serviceJsonLd(s)} />

      <section className="border-b border-line">
        <div className="wrap grid items-center gap-y-10 pt-14 pb-14 md:pt-20 lg:min-h-[calc(88svh-4rem)] lg:grid-cols-12 lg:gap-x-10 lg:py-12">
          <div className="lg:col-span-5">
            <p className="flex items-center gap-2.5 text-[14px] text-muted">
              <span className="size-2 bg-brand" aria-hidden="true" />
              {s.title}
            </p>
            <h1 className="mt-6 text-h1 font-medium">{s.h1}</h1>
            <p className="mt-6 max-w-[480px] text-lead text-muted">{s.card}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <CtaLink className="btn-primary" placement={`service_${s.key}_hero`}>
                {CTA_LABEL}
              </CtaLink>
              <ContactLink method="telegram" href={site.telegramUrl} placement={`service_${s.key}_hero`} className="btn-secondary">
                Telegram
              </ContactLink>
            </div>
          </div>
          <div className="-mx-5 sm:mx-0 lg:col-span-7">
            <ServiceGraphic kind={s.key} />
          </div>
        </div>
      </section>

      <section aria-labelledby="use-title" className="border-b border-line">
        <div className="wrap py-14 md:py-28">
          <h2 id="use-title" className="text-h2 font-medium">
            {s.useCasesTitle}
          </h2>
          <ul className="mt-12 grid border-t border-l border-line md:grid-cols-2">
            {s.useCases.map((u, i) => (
              <li
                key={u.title}
                className={`border-r border-b border-line p-6 sm:p-8 ${odd && i === s.useCases.length - 1 ? "md:col-span-2" : ""}`}
              >
                <h3 className="text-[19px] leading-snug font-medium tracking-[-0.02em]">{u.title}</h3>
                <p className="mt-2 max-w-[520px] text-[15.5px] leading-[1.6] text-muted">{u.body}</p>
              </li>
            ))}
          </ul>
          {s.note && (
            <>
              <p className="mt-6 text-[14px] text-muted">{s.note}</p>
              <ReviewNote>Підтвердьте перелік платформ — показуємо лише ті, з якими готові працювати.</ReviewNote>
            </>
          )}
        </div>
      </section>

      <Scenarios initial={SCENARIO[s.key]} />

      <ContactSection service={s.key} placement={`service_${s.key}`} />

      <nav aria-label="Інші послуги" className="border-b border-line">
        <div className="wrap grid md:grid-cols-3">
          {others.map((o, i) => (
            <Link
              key={o.slug}
              href={`/${o.slug}`}
              className={`group flex items-center justify-between gap-4 border-line py-7 text-muted transition-colors hover:text-fg max-md:border-b max-md:last:border-b-0 ${i > 0 ? "md:border-l md:pl-8" : ""} ${i < 2 ? "md:pr-8" : ""}`}
            >
              <span className="text-[16px] font-medium tracking-[-0.015em]">{o.title}</span>
              <Arrow />
            </Link>
          ))}
        </div>
      </nav>
    </>
  );
}
