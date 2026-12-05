// Client-side tracking helpers. Nothing here loads or sends anything unless:
//   1. NEXT_PUBLIC_ANALYTICS_ENABLED === "true" (launch approval switch),
//   2. the relevant ID is configured, and
//   3. the visitor accepted analytics cookies.
// Without consent, gtag/fbq are never defined and every call is a no-op.

type Gtag = (...args: unknown[]) => void;
type Fbq = ((...args: unknown[]) => void) & { callMethod?: unknown; queue?: unknown[] };

declare global {
  interface Window {
    gtag?: Gtag;
    fbq?: Fbq;
    dataLayer?: unknown[];
  }
}

const v = (s: string | undefined) => (s && s.trim() ? s.trim() : undefined);

export const analyticsConfig = {
  enabled: process.env.NEXT_PUBLIC_ANALYTICS_ENABLED === "true",
  gaId: v(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID),
  pixelId: v(process.env.NEXT_PUBLIC_META_PIXEL_ID),
  adsId: v(process.env.NEXT_PUBLIC_GOOGLE_ADS_ID),
  adsLeadLabel: v(process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL),
};

export const trackingConfigured =
  analyticsConfig.enabled && Boolean(analyticsConfig.gaId || analyticsConfig.pixelId || analyticsConfig.adsId);

// ---- Consent -----------------------------------------------------------------

export type Consent = "granted" | "denied";
const CONSENT_KEY = "rtp_consent_v1";
export const CONSENT_EVENT = "rtp:consent";
export const CONSENT_OPEN_EVENT = "rtp:consent-open";

export function getConsent(): Consent | null {
  try {
    const value = localStorage.getItem(CONSENT_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

export function setConsent(value: Consent) {
  try {
    localStorage.setItem(CONSENT_KEY, value);
  } catch {
    /* storage unavailable: choice applies to this page view only */
  }
  window.dispatchEvent(new CustomEvent<Consent>(CONSENT_EVENT, { detail: value }));
}

// ---- Events ------------------------------------------------------------------

/**
 * Fires conversion events for a successful inquiry exactly once per lead id.
 * The same id is passed to Meta as eventID and to Google Ads as transaction_id,
 * so a future server-side (Conversions API) event can be deduplicated too.
 */
export function trackLead(lead: { id: string; service: string; source: "site_form" }) {
  const key = `rtp_lead_${lead.id}`;
  try {
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, "1");
  } catch {
    /* ignore */
  }
  const { adsId, adsLeadLabel } = analyticsConfig;
  window.gtag?.("event", "generate_lead", { service: lead.service, form: lead.source, lead_id: lead.id });
  if (adsId && adsLeadLabel) {
    window.gtag?.("event", "conversion", { send_to: `${adsId}/${adsLeadLabel}`, transaction_id: lead.id });
  }
  window.fbq?.("track", "Lead", { content_category: lead.service }, { eventID: lead.id });
}

export type ContactMethod = "telegram" | "email" | "phone";

export function trackContact(method: ContactMethod, placement: string) {
  window.gtag?.("event", "contact_click", { method, placement });
  window.fbq?.("track", "Contact", { content_name: method, content_category: placement });
}

export function trackCta(placement: string) {
  window.gtag?.("event", "cta_click", { placement });
}
