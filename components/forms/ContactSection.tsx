import type { ServiceKey } from "@/content/services";
import { FORM_ANCHOR, site } from "@/lib/site";
import { ContactLink } from "@/components/analytics/ContactLink";
import { Arrow } from "@/components/ui/Arrow";
import { LeadForm } from "./LeadForm";

/** Inquiry panel; present on every landing page. */
export function ContactSection({
  title = "Обговорімо ваш проєкт",
  service,
  placement,
  asPageTitle = false,
}: {
  title?: string;
  service?: ServiceKey;
  placement: string;
  asPageTitle?: boolean;
}) {
  const Heading = asPageTitle ? "h1" : "h2";
  return (
    <section id={FORM_ANCHOR} aria-labelledby={`${FORM_ANCHOR}-title`} className="scroll-mt-16 border-b border-line">
      <div className="wrap py-14 md:py-28">
        <div className="grid border border-line lg:grid-cols-12">
          <div className="flex flex-col border-b border-line p-6 sm:p-8 lg:col-span-5 lg:border-r lg:border-b-0 lg:p-10">
            <Heading id={`${FORM_ANCHOR}-title`} className="text-h2 font-medium">
              {title}
            </Heading>
            <p className="mt-5 max-w-[380px] text-lead text-muted">Опишіть задачу кількома реченнями — ми уточнимо деталі й запропонуємо рішення.</p>
            <ContactLink method="telegram" href={site.telegramUrl} placement={`${placement}_direct`} className="link mt-10 text-muted hover:text-fg lg:mt-auto lg:pt-10">
              Або напишіть у Telegram {site.telegramHandle} <Arrow />
            </ContactLink>
          </div>
          <div className="bg-surface p-6 sm:p-8 lg:col-span-7 lg:p-10">
            <LeadForm service={service} placement={placement} />
          </div>
        </div>
      </div>
    </section>
  );
}
