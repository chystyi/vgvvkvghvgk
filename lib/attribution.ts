// Captures ad attribution (UTM parameters, click ids, landing page) for the
// current browser session so it can be attached to an inquiry. Stored only in
// sessionStorage — it is cleared when the tab is closed and is never sent
// anywhere except together with a form submission.

const KEY = "rtp_attribution_v1";
const PARAMS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid", "gclid"] as const;

export type Attribution = Partial<Record<(typeof PARAMS)[number], string>> & {
  landing?: string;
  referrer?: string;
};

export function captureAttribution() {
  try {
    const url = new URL(window.location.href);
    const found: Attribution = {};
    for (const p of PARAMS) {
      const value = url.searchParams.get(p);
      if (value) found[p] = value.slice(0, 200);
    }
    const existing = readAttribution();
    // A new ad click (any UTM / click id) replaces the previous attribution.
    if (Object.keys(found).length > 0 || !existing) {
      const data: Attribution = {
        ...found,
        landing: url.pathname.slice(0, 200),
        referrer: document.referrer ? new URL(document.referrer).hostname : undefined,
      };
      sessionStorage.setItem(KEY, JSON.stringify(data));
    }
  } catch {
    /* ignore */
  }
}

export function readAttribution(): Attribution | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Attribution) : null;
  } catch {
    return null;
  }
}
