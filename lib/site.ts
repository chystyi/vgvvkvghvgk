// Site-wide configuration. Public values come from NEXT_PUBLIC_* variables so
// they can differ between preview and production without code changes.
// Every default below is either a real, already-published RTP contact or
// explicitly marked for founder review in FOUNDER_REVIEW.md.

const env = (v: string | undefined) => (v && v.trim() ? v.trim() : undefined);

const siteUrl = (env(process.env.NEXT_PUBLIC_SITE_URL) ?? "http://localhost:3000").replace(/\/$/, "");

const telegramUrl = env(process.env.NEXT_PUBLIC_TELEGRAM_URL) ?? "https://t.me/rtp_agency";

export const site = {
  name: "RTP",
  fullName: "RTP — Routine to Profit",
  descriptor: "Студія автоматизації бізнесу та індивідуальної розробки",
  url: siteUrl,
  locale: "uk_UA",
  telegramUrl,
  telegramHandle: "@" + telegramUrl.replace(/^https?:\/\/t\.me\//, "").replace(/\/.*$/, ""),
  email: env(process.env.NEXT_PUBLIC_CONTACT_EMAIL) ?? "solutions@rtp-agency.com",
  /** Optional. Shown only when set. */
  phone: env(process.env.NEXT_PUBLIC_CONTACT_PHONE),
  /** Search engines are kept out until launch is approved. */
  allowIndexing: process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true",
};

/**
 * Founder / team block for the "Про студію" section.
 * FOUNDER REVIEW: intentionally empty. Do not fill with invented data.
 * When provided, the section renders it automatically.
 */
export const founder: null | {
  name: string;
  role: string;
  bio: string;
  /** Path under /public, e.g. "/team/founder.jpg" */
  photo?: string;
  telegram?: string;
} = null;

/**
 * Legal identity of the personal-data controller, shown in the privacy policy.
 * FOUNDER REVIEW: required before launch (e.g. ФОП name, РНОКПП/ЄДРПОУ, address).
 */
export const legalEntity: null | {
  name: string;
  code?: string;
  address?: string;
} = null;

export const nav = [
  { href: "/#posluhy", label: "Послуги" },
  { href: "/keisy", label: "Кейси" },
  { href: "/#pro-studiiu", label: "Про студію" },
  { href: "/kontakty", label: "Контакти" },
] as const;

export const CTA_LABEL = "Обговорити проєкт";
/** Anchor of the inquiry section that exists on every landing page. */
export const FORM_ANCHOR = "zaiavka";
