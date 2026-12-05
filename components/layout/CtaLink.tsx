"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { FORM_ANCHOR } from "@/lib/site";
import { trackCta } from "@/lib/analytics";

/**
 * "Обговорити проєкт": scrolls to the inquiry form on the current page when
 * there is one (landing pages), otherwise opens the contact page.
 */
export function CtaLink({
  className,
  children,
  placement,
  onNavigate,
}: {
  className?: string;
  children: ReactNode;
  placement: string;
  onNavigate?: () => void;
}) {
  return (
    <Link
      href="/kontakty"
      className={className}
      onClick={(e) => {
        trackCta(placement);
        onNavigate?.();
        const target = document.getElementById(FORM_ANCHOR);
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
        const first = target.querySelector<HTMLInputElement>("input:not([type=hidden]):not([tabindex='-1'])");
        window.setTimeout(() => first?.focus({ preventScroll: true }), 450);
      }}
    >
      {children}
    </Link>
  );
}
