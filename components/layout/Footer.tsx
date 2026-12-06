import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { ContactLink } from "@/components/analytics/ContactLink";
import { ConsentSettingsButton } from "@/components/analytics/ConsentBanner";
import { services } from "@/content/services";
import { site } from "@/lib/site";

export function Footer() {
  const year = process.env.BUILD_YEAR;
  const link = "text-[14px] text-muted transition-colors hover:text-ink";
  return (
    <footer className="border-t border-line bg-white">
      <div className="frame grid gap-10 py-14 md:grid-cols-12">
        <div className="md:col-span-4">
          <Link href="/" aria-label="RTP — на головну" className="inline-block">
            <Logo className="h-7 w-auto text-ink" accent />
          </Link>
        </div>
        <ul className="space-y-2.5 md:col-span-4">
          {services.map((s) => (
            <li key={s.slug}>
              <Link href={`/${s.slug}`} className={link}>
                {s.title}
              </Link>
            </li>
          ))}
        </ul>
        <ul className="space-y-2.5 md:col-span-2">
          <li>
            <Link href="/keisy" className={link}>
              Роботи
            </Link>
          </li>
          <li>
            <Link href="/#studiia" className={link}>
              Студія
            </Link>
          </li>
          <li>
            <Link href="/kontakty" className={link}>
              Контакти
            </Link>
          </li>
        </ul>
        <ul className="space-y-2.5 md:col-span-2">
          <li>
            <ContactLink method="telegram" href={site.telegramUrl} placement="footer" className={link}>
              Telegram
            </ContactLink>
          </li>
          <li>
            <ContactLink method="email" href={`mailto:${site.email}`} placement="footer" className={link}>
              Email
            </ContactLink>
          </li>
          {site.phone && (
            <li>
              <ContactLink method="phone" href={`tel:${site.phone.replace(/[^+\d]/g, "")}`} placement="footer" className={link}>
                {site.phone}
              </ContactLink>
            </li>
          )}
        </ul>
      </div>
      <div className="frame flex flex-col gap-3 border-t border-line py-5 text-[13px] text-muted sm:flex-row sm:items-center sm:justify-between">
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
