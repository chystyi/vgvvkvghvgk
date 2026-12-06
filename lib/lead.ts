// Shared lead validation. Runs in the browser for instant feedback and again on
// the server, which is the only source of truth.

import type { Attribution } from "./attribution";

export const SERVICE_VALUES = ["automation", "ai", "ecommerce", "development", "unsure"] as const;
export type LeadService = (typeof SERVICE_VALUES)[number];

export type LeadField = "name" | "contact" | "company" | "service" | "message";

export type LeadPayload = {
  name: string;
  contact: string;
  company?: string;
  service: LeadService;
  message: string;
  /** Honeypot — must stay empty. */
  website?: string;
  /** ms timestamp when the form was rendered. */
  startedAt?: number;
  page?: string;
  attribution?: Attribution | null;
};

export type LeadData = Omit<LeadPayload, "website" | "startedAt">;

export const LIMITS = { name: 80, contact: 80, company: 120, message: 2000 } as const;

const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim().slice(0, max) : "";

/** Telegram username / t.me link, or a phone number with 9–15 digits. */
export function isValidContact(value: string) {
  const v = value.trim();
  if (/^(https?:\/\/)?t\.me\/[a-zA-Z][a-zA-Z0-9_]{3,31}\/?$/.test(v)) return true;
  if (/^@[a-zA-Z][a-zA-Z0-9_]{3,31}$/.test(v)) return true;
  if (/^[+\d\s().-]+$/.test(v)) {
    const digits = v.replace(/\D/g, "");
    return digits.length >= 9 && digits.length <= 15;
  }
  return false;
}

export function validateLead(
  raw: unknown,
): { ok: true; data: LeadData; honeypot: boolean; startedAt?: number } | { ok: false; errors: Partial<Record<LeadField, string>> } {
  const r = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const name = clean(r.name, LIMITS.name);
  const contact = clean(r.contact, LIMITS.contact);
  const company = clean(r.company, LIMITS.company);
  const message = clean(r.message, LIMITS.message);
  // The service is captured from the page the form is on; anything else is "unsure".
  const service: LeadService = (SERVICE_VALUES as readonly string[]).includes(r.service as string) ? (r.service as LeadService) : "unsure";

  const errors: Partial<Record<LeadField, string>> = {};
  if (name.length < 2) errors.name = "Вкажіть, як до вас звертатися.";
  if (!contact) errors.contact = "Вкажіть Telegram або номер телефону.";
  else if (!isValidContact(contact)) errors.contact = "Схоже, тут помилка. Приклад: @username або +380 67 123 45 67.";
  if (message.length < 5) errors.message = "Опишіть завдання хоча б одним реченням.";

  if (Object.keys(errors).length) return { ok: false, errors };

  const attribution =
    r.attribution && typeof r.attribution === "object"
      ? Object.fromEntries(
          Object.entries(r.attribution as Record<string, unknown>)
            .filter(([, v]) => typeof v === "string")
            .slice(0, 12)
            .map(([k, v]) => [clean(k, 32), clean(v, 200)]),
        )
      : null;

  return {
    ok: true,
    honeypot: clean(r.website, 200).length > 0,
    startedAt: typeof r.startedAt === "number" ? r.startedAt : undefined,
    data: {
      name,
      contact,
      company: company || undefined,
      service,
      message,
      page: clean(r.page, 200) || undefined,
      attribution,
    },
  };
}
