"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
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

/**
 * Viewport state for animated graphics. `entered` flips once (used to play the
 * intro), `visible` follows the element so looping motion can pause off-screen.
 */
export function useViewport<T extends Element>(threshold = 0.2) {
  const ref = useRef<T>(null);
  const [state, setState] = useState({ entered: false, visible: false });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => setState((s) => ({ entered: s.entered || e.isIntersecting, visible: e.isIntersecting })),
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, state] as const;
}
