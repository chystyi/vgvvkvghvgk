"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { Arrow } from "@/components/ui/Arrow";
import { services } from "@/content/services";
import { CTA_LABEL, nav } from "@/lib/site";
import { CtaLink } from "./CtaLink";

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const servicesRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const panelId = useId();
  const mobileId = useId();

  // Close menus on navigation (state adjusted during render, not in an effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMenuOpen(false);
    setServicesOpen(false);
  }

  // Escape / outside click for the services menu.
  useEffect(() => {
    if (!servicesOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setServicesOpen(false);
    const onClick = (e: MouseEvent) => {
      if (!servicesRef.current?.contains(e.target as Node)) setServicesOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [servicesOpen]);

  // Lock scroll while the mobile menu is open.
  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const hoverOpen = () => {
    window.clearTimeout(closeTimer.current);
    setServicesOpen(true);
  };
  const hoverClose = () => {
    closeTimer.current = window.setTimeout(() => setServicesOpen(false), 140);
  };

  const isActive = (href: string) => !href.includes("#") && pathname.startsWith(href);
  const onServicePage = services.some((s) => pathname === `/${s.slug}`);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <div className="frame flex h-16 items-center justify-between gap-6">
        <Link href="/" aria-label="RTP — на головну" className="-m-1 p-1 text-ink">
          <Logo className="h-[26px] w-auto" accent />
        </Link>

        <nav aria-label="Основна навігація" className="hidden flex-1 items-center gap-1 md:flex">
          <div ref={servicesRef} className="relative" onMouseEnter={hoverOpen} onMouseLeave={hoverClose}>
            <button
              type="button"
              aria-expanded={servicesOpen}
              aria-controls={panelId}
              onClick={() => setServicesOpen((o) => !o)}
              className={`flex h-9 items-center gap-1.5 rounded-md px-3 text-[14px] transition-colors hover:text-ink ${
                onServicePage || servicesOpen ? "text-ink" : "text-muted"
              }`}
            >
              Послуги
              <svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true" className={`transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`}>
                <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
              </svg>
            </button>
            <div
              id={panelId}
              hidden={!servicesOpen}
              className="absolute top-full left-0 pt-2"
            >
              <ul className="w-[440px] overflow-hidden rounded-lg border border-line bg-white p-1.5 shadow-[0_12px_32px_rgba(16,16,16,0.08)]">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/${s.slug}`}
                      className="group grid grid-cols-[28px_1fr] gap-x-2 rounded-md px-3 py-3 transition-colors hover:bg-mist"
                    >
                      <span className="label pt-[3px] text-brand">{s.n}</span>
                      <span>
                        <span className="flex items-center gap-1.5 text-[14px] font-medium text-ink">
                          {s.title}
                          <Arrow />
                        </span>
                        <span className="mt-1 block text-[13px] leading-snug text-muted">{s.short}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          {nav.slice(1).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex h-9 items-center rounded-md px-3 text-[14px] transition-colors hover:text-ink ${
                isActive(item.href) ? "text-ink" : "text-muted"
              }`}
              aria-current={isActive(item.href) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <CtaLink className="btn-primary btn-sm hidden sm:inline-flex" placement="header">
            {CTA_LABEL}
          </CtaLink>
          <button
            type="button"
            className="-mr-2 flex h-10 w-10 items-center justify-center md:hidden"
            aria-expanded={menuOpen}
            aria-controls={mobileId}
            aria-label={menuOpen ? "Закрити меню" : "Відкрити меню"}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span className="relative block h-3 w-5" aria-hidden="true">
              <span className={`absolute left-0 h-[1.5px] w-full bg-ink transition-transform duration-300 ${menuOpen ? "top-1/2 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-[1.5px] w-full bg-ink transition-transform duration-300 ${menuOpen ? "top-1/2 -rotate-45" : "top-full"}`} />
            </span>
          </button>
        </div>
      </div>

      <div
        id={mobileId}
        hidden={!menuOpen}
        className="fixed inset-x-0 top-16 bottom-0 overflow-y-auto border-t border-line bg-white md:hidden"
      >
        <nav aria-label="Мобільна навігація" className="frame flex min-h-full flex-col py-6">
          <p className="label mb-3">Послуги</p>
          <ul className="border-t border-line">
            {services.map((s) => (
              <li key={s.slug} className="border-b border-line">
                <Link href={`/${s.slug}`} onClick={() => setMenuOpen(false)} className="flex items-baseline gap-3 py-4 text-[18px] font-medium tracking-[-0.01em]">
                  <span className="label text-brand">{s.n}</span>
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-8 space-y-1">
            {nav.slice(1).map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={() => setMenuOpen(false)} className="block py-2 text-[22px] font-medium tracking-[-0.02em]">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-10">
            <CtaLink className="btn-primary w-full" placement="mobile_menu" onNavigate={() => setMenuOpen(false)}>
              {CTA_LABEL}
            </CtaLink>
          </div>
        </nav>
      </div>
    </header>
  );
}
