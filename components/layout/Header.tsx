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
    <header className="sticky top-0 z-40 border-b border-line bg-bg">
      <div className="wrap flex h-16 items-center justify-between gap-6">
        <Link href="/" aria-label="RTP — на головну" className="-m-1 p-1 text-fg">
          <Logo className="h-[24px] w-auto" accent />
        </Link>

        <nav aria-label="Основна навігація" className="hidden flex-1 items-center gap-1 pl-4 md:flex">
          <div ref={servicesRef} className="relative" onMouseEnter={hoverOpen} onMouseLeave={hoverClose}>
            <button
              type="button"
              aria-expanded={servicesOpen}
              aria-controls={panelId}
              onClick={() => setServicesOpen((o) => !o)}
              className={`flex h-9 items-center gap-1.5 rounded-full px-3 text-[14px] transition-colors hover:text-fg ${
                onServicePage || servicesOpen ? "text-fg" : "text-muted"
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
              <ul className="w-[400px] overflow-hidden rounded-lg border border-line bg-surface">
                {services.map((s) => (
                  <li key={s.slug} className="border-b border-line last:border-b-0">
                    <Link href={`/${s.slug}`} className="group flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-bg">
                      <span>
                        <span className="block text-[14px] font-medium text-fg">{s.title}</span>
                        <span className="mt-1 block text-[13px] leading-snug text-muted">{s.short}</span>
                      </span>
                      <Arrow />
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
              className={`flex h-9 items-center rounded-full px-3 text-[14px] transition-colors hover:text-fg ${
                isActive(item.href) ? "text-fg" : "text-muted"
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
              <span className={`absolute left-0 h-[1.5px] w-full bg-fg transition-transform duration-300 ${menuOpen ? "top-1/2 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-[1.5px] w-full bg-fg transition-transform duration-300 ${menuOpen ? "top-1/2 -rotate-45" : "top-full"}`} />
            </span>
          </button>
        </div>
      </div>

      <div
        id={mobileId}
        hidden={!menuOpen}
        className="fixed inset-x-0 top-16 bottom-0 overflow-y-auto border-t border-line bg-bg md:hidden"
      >
        <nav aria-label="Мобільна навігація" className="wrap flex min-h-full flex-col py-6">
          <ul>
            {nav.slice(1).map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={() => setMenuOpen(false)} className="block py-2 text-[34px] leading-[1.15] font-medium tracking-[-0.04em]">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-10 mb-2 text-[14px] text-muted">Послуги</p>
          <ul className="border-t border-line">
            {services.map((s) => (
              <li key={s.slug} className="border-b border-line">
                <Link href={`/${s.slug}`} onClick={() => setMenuOpen(false)} className="flex items-center justify-between gap-3 py-4 text-[17px] font-medium tracking-[-0.015em]">
                  {s.title}
                  <Arrow />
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
