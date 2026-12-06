import type { Metadata } from "next";
import { ContactSection } from "@/components/forms/ContactSection";
import { ContactLink } from "@/components/analytics/ContactLink";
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
      <ContactSection placement="contact_page" asPageTitle />
      <section aria-label="Канали зв’язку" className="border-b border-line">
        <dl className="wrap grid md:grid-cols-3">
          {channels.map((c, i) => (
            <div key={c.k} className={`border-line py-8 max-md:border-b max-md:last:border-b-0 ${i > 0 ? "md:border-l md:pl-8" : ""}`}>
              <dt className="text-[14px] text-muted">{c.k}</dt>
              <dd className="mt-2">
                <ContactLink method={c.method} href={c.href} placement="contact_page" className="text-[19px] font-medium tracking-[-0.02em] hover:text-muted">
                  {c.v}
                </ContactLink>
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
