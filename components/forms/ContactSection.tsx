import type { ServiceKey } from "@/content/services";
import { FORM_ANCHOR, site } from "@/lib/site";
import { ContactLink } from "@/components/analytics/ContactLink";
import { Arrow } from "@/components/ui/Arrow";
import { LeadForm } from "./LeadForm";

/** The closing black section with the inquiry form; present on every landing page. */
export function ContactSection({
  title = "Обговорімо ваш проєкт.",
  service,
  placement,
  asPageTitle = false,
}: {
  asPageTitle?: boolean;
  title?: string;
  service?: ServiceKey;
  placement: string;
}) {
  const Heading = asPageTitle ? "h1" : "h2";
  return (
    <section id={FORM_ANCHOR} aria-labelledby={`${FORM_ANCHOR}-title`} className="on-dark scroll-mt-14 bg-ink text-white">
      <div className="frame grid gap-14 py-20 md:py-28 lg:grid-cols-12 lg:border-white/10">
        <div className="flex flex-col lg:col-span-5">
          <Heading id={`${FORM_ANCHOR}-title`} className="text-h1 font-semibold">
            {title}
          </Heading>
          <p className="mt-6 max-w-[380px] text-lead opacity-60">Кількох речень достатньо — далі уточнимо самі.</p>
          <ContactLink method="telegram" href={site.telegramUrl} placement={`${placement}_direct`} className="link mt-10 text-white lg:mt-auto">
            Або напишіть у Telegram {site.telegramHandle} <Arrow />
          </ContactLink>
        </div>
        <div className="lg:col-span-6 lg:col-start-7 lg:pt-3">
          <LeadForm service={service} placement={placement} />
        </div>
      </div>
    </section>
  );
}
