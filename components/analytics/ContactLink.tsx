"use client";

import type { ReactNode } from "react";
import { trackContact, type ContactMethod } from "@/lib/analytics";

/** Outbound contact link (Telegram / email / phone) with a contact event. */
export function ContactLink({
  method,
  href,
  placement,
  className,
  children,
}: {
  method: ContactMethod;
  href: string;
  placement: string;
  className?: string;
  children: ReactNode;
}) {
  const external = method === "telegram";
  return (
    <a
      href={href}
      className={className}
      onClick={() => trackContact(method, placement)}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}
