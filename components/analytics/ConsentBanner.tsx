"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CONSENT_OPEN_EVENT, setConsent, trackingConfigured } from "@/lib/analytics";
import { useConsent, useHydrated } from "@/lib/hooks";

/** Shown only when tracking is configured and approved, and no choice was made yet. */
export function ConsentBanner() {
  const consent = useConsent();
  const hydrated = useHydrated();
  const [reopened, setReopened] = useState(false);

  useEffect(() => {
    if (!trackingConfigured) return;
    const reopen = () => setReopened(true);
    window.addEventListener(CONSENT_OPEN_EVENT, reopen);
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, reopen);
  }, []);

  if (!trackingConfigured || !hydrated || (consent !== null && !reopened)) return null;

  const choose = (value: "granted" | "denied") => {
    setConsent(value);
    setReopened(false);
  };

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Налаштування cookie"
      className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-[560px] rounded-lg border border-line bg-white p-5 shadow-[0_8px_30px_rgba(16,16,16,0.08)] sm:inset-x-auto sm:right-5 sm:bottom-5"
    >
      <p className="text-[14px] leading-[1.6] text-ink">
        Ми використовуємо аналітичні та рекламні cookie (Google, Meta), щоб розуміти, звідки приходять відвідувачі, і
        оцінювати рекламу. Вони вмикаються лише з вашої згоди.{" "}
        <Link href="/polityka-konfidentsiinosti#cookie" className="underline underline-offset-4 hover:text-brand">
          Докладніше
        </Link>
      </p>
      <div className="mt-4 flex gap-2">
        <button type="button" className="btn-primary btn-sm" onClick={() => choose("granted")}>
          Погодитись
        </button>
        <button type="button" className="btn-secondary btn-sm" onClick={() => choose("denied")}>
          Відмовитись
        </button>
      </div>
    </div>
  );
}

export function ConsentSettingsButton({ className }: { className?: string }) {
  if (!trackingConfigured) return null;
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new Event(CONSENT_OPEN_EVENT))}
    >
      Налаштування cookie
    </button>
  );
}
