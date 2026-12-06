import type { Metadata } from "next";
import { ContactSection } from "@/components/forms/ContactSection";
import { ContactLink } from "@/components/analytics/ContactLink";
import { Faq, faqJsonLd } from "@/components/ui/Faq";
import { JsonLd } from "@/components/ui/JsonLd";
import { homeFaq } from "@/content/faq";
import { site } from "@/lib/site";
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
    <>
      <JsonLd data={faqJsonLd(homeFaq)} />
      <ContactSection placement="contact_page" asPageTitle />
      <section aria-label="Канали зв’язку">
        <dl className="frame-flush grid gap-px bg-line md:grid-cols-3">
          {channels.map((c) => (
            <div key={c.k} className="bg-white px-5 py-8 sm:px-8 lg:px-10">
              <dt className="text-[14px] text-muted">{c.k}</dt>
              <dd className="mt-2">
                <ContactLink method={c.method} href={c.href} placement="contact_page" className="text-[19px] font-semibold tracking-[-0.02em] hover:text-brand">
                  {c.v}
                </ContactLink>
              </dd>
            </div>
          ))}
        </dl>
      </section>
      <section aria-labelledby="faq-title" className="border-t border-line">
        <div className="frame grid gap-8 py-20 md:py-28 lg:grid-cols-12">
          <h2 id="faq-title" className="text-h2 font-semibold lg:col-span-4">
            Часті питання
          </h2>
          <div className="lg:col-span-8">
            <Faq items={homeFaq} />
          </div>
        </div>
      </section>
    </>
  );
}
