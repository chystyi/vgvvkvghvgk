"use client";

import { useSyncExternalStore } from "react";
import { CONSENT_EVENT, getConsent, type Consent } from "./analytics";

const REDUCE = "(prefers-reduced-motion: reduce)";

/** True when the visitor asked for reduced motion. Server render assumes motion. */
export function usePrefersReducedMotion() {
  return useSyncExternalStore(
    (cb) => {
      const mq = matchMedia(REDUCE);
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => matchMedia(REDUCE).matches,
    () => false,
  );
}

/** Stored analytics consent; null until the visitor chooses (and on the server). */
export function useConsent(): Consent | null {
  return useSyncExternalStore(
    (cb) => {
      window.addEventListener(CONSENT_EVENT, cb);
      window.addEventListener("storage", cb);
      return () => {
        window.removeEventListener(CONSENT_EVENT, cb);
        window.removeEventListener("storage", cb);
      };
    },
    getConsent,
    () => null,
  );
}

/** False during SSR and hydration, true afterwards. */
export function useHydrated() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}
