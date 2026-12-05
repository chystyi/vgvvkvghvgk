import type { Metadata } from "next";
import { LeadForm } from "@/components/forms/LeadForm";
import { ContactLink } from "@/components/analytics/ContactLink";
import { FORM_ANCHOR, site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Контакти",
  description: "Обговорімо автоматизацію вашого бізнесу. Залиште заявку або напишіть RTP у Telegram.",
  path: "/kontakty",
});

export default function ContactPage() {
  const channels = [
    { k: "Telegram", v: site.telegramHandle, href: site.telegramUrl, method: "telegram" as const },
    { k: "Email", v: site.email, href: `mailto:${site.email}`, method: "email" as const },
    ...(site.phone ? [{ k: "Телефон", v: site.phone, href: `tel:${site.phone.replace(/[^+\d]/g, "")}`, method: "phone" as const }] : []),
  ];
  return (
    <section id={FORM_ANCHOR} className="scroll-mt-16">
      <div className="frame grid gap-14 pt-14 pb-24 md:pt-20 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="label">Контакти</p>
          <h1 className="mt-8 text-h1 font-semibold">Обговорімо ваш проєкт</h1>
          <p className="mt-6 max-w-[440px] text-lead text-muted">
            Розкажіть, який процес забирає найбільше часу. Ми поставимо кілька уточнювальних питань і запропонуємо, як
            його вирішити.
          </p>
          <dl className="mt-12 border-t border-line">
            {channels.map((c) => (
              <div key={c.k} className="flex items-baseline justify-between gap-6 border-b border-line py-5">
                <dt className="label">{c.k}</dt>
                <dd>
                  <ContactLink method={c.method} href={c.href} placement="contact_page" className="text-[17px] font-medium hover:text-brand">
                    {c.v}
                  </ContactLink>
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="lg:col-span-7">
          <LeadForm placement="contact_page" />
        </div>
      </div>
    </section>
  );
}
