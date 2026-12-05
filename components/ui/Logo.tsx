import { WORDMARK_DX, WORDMARK_PATH, LOGO_WIDTH } from "@/lib/wordmark";

/** The RTP mark: a clock whose hands draw a flat line (routine) turning upward (profit). */
export function Mark({ className, accent = false }: { className?: string; accent?: boolean }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
      <circle cx="16" cy="16" r="12.5" stroke="currentColor" strokeWidth="3" />
      <path
        d="M8.5 18H16L22.5 9.5"
        stroke={accent ? "var(--color-brand)" : "currentColor"}
        strokeWidth="3"
        strokeLinejoin="miter"
        strokeMiterlimit="8"
      />
    </svg>
  );
}

export function Logo({ className, accent = false }: { className?: string; accent?: boolean }) {
  return (
    <svg viewBox={`0 0 ${LOGO_WIDTH} 32`} className={className} role="img" aria-label="RTP" fill="none">
      <circle cx="16" cy="16" r="12.5" stroke="currentColor" strokeWidth="3" />
      <path
        d="M8.5 18H16L22.5 9.5"
        stroke={accent ? "var(--color-brand)" : "currentColor"}
        strokeWidth="3"
        strokeLinejoin="miter"
        strokeMiterlimit="8"
      />
      <path transform={`translate(${WORDMARK_DX} 0)`} fill="currentColor" d={WORDMARK_PATH} />
    </svg>
  );
}
