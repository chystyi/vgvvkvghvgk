import type { ReactNode } from "react";

/**
 * Marks content that needs founder input. Rendered only in development, so the
 * production site never shows internal notes. Every note is also listed in
 * FOUNDER_REVIEW.md.
 */
export function ReviewNote({ children }: { children: ReactNode }) {
  if (process.env.NODE_ENV === "production") return null;
  return (
    <div role="note" className="my-4 border border-dashed border-brand px-4 py-3 font-mono text-[12px] leading-relaxed text-brand">
      FOUNDER REVIEW · {children}
    </div>
  );
}
