import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { ContactLink } from "@/components/analytics/ContactLink";
import { ConsentSettingsButton } from "@/components/analytics/ConsentBanner";
import { services } from "@/content/services";
import { site } from "@/lib/site";

export function Footer() {
  const year = process.env.BUILD_YEAR;
  return (
    <footer className="border-t border-line bg-white">
      <div className="frame grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <Logo className="h-7 w-auto text-ink" accent />
          <p className="mt-5 max-w-[300px] text-[15px] leading-[1.6] text-muted">
            Routine to Profit. Студія автоматизації бізнесу та індивідуальної розробки.
          </p>
        </div>
        <div className="md:col-span-3">
          <p className="label mb-4">Послуги</p>
          <ul className="space-y-2.5">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/${s.slug}`} className="text-[15px] text-ink/80 hover:text-ink">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-2">
          <p className="label mb-4">Студія</p>
          <ul className="space-y-2.5 text-[15px]">
            <li><Link href="/keisy" className="text-ink/80 hover:text-ink">Кейси</Link></li>
            <li><Link href="/#pro-studiiu" className="text-ink/80 hover:text-ink">Про студію</Link></li>
            <li><Link href="/kontakty" className="text-ink/80 hover:text-ink">Контакти</Link></li>
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="label mb-4">Зв’язок</p>
          <ul className="space-y-2.5 text-[15px]">
            <li>
              <ContactLink method="telegram" href={site.telegramUrl} placement="footer" className="text-ink/80 hover:text-ink">
                Telegram
              </ContactLink>
            </li>
            <li>
              <ContactLink method="email" href={`mailto:${site.email}`} placement="footer" className="text-ink/80 hover:text-ink">
                {site.email}
              </ContactLink>
            </li>
            {site.phone && (
              <li>
                <ContactLink method="phone" href={`tel:${site.phone.replace(/[^+\d]/g, "")}`} placement="footer" className="text-ink/80 hover:text-ink">
                  {site.phone}
                </ContactLink>
              </li>
            )}
          </ul>
        </div>
      </div>
      <div className="frame flex flex-col gap-3 border-t border-line py-6 text-[13px] text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© {year} RTP — Routine to Profit</p>
        <div className="flex gap-5">
          <Link href="/polityka-konfidentsiinosti" className="hover:text-ink">
            Політика конфіденційності
          </Link>
          <ConsentSettingsButton className="hover:text-ink" />
        </div>
      </div>
    </footer>
  );
}
