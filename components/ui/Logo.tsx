import { WORDMARK_DX, WORDMARK_PATH, LOGO_WIDTH } from "@/lib/wordmark";
import { MARK_DISC, MARK_SQUARE } from "@/lib/mark";

type Props = { className?: string; accent?: boolean };

function Shapes({ accent }: { accent: boolean }) {
  return (
    <>
      <path d={MARK_DISC} fill="currentColor" />
      <rect
        x={MARK_SQUARE.x}
        y={MARK_SQUARE.y}
        width={MARK_SQUARE.size}
        height={MARK_SQUARE.size}
        fill={accent ? "var(--color-brand)" : "currentColor"}
      />
    </>
  );
}

/** The RTP mark: a quarter of the circle (time) leaves it as a square (value). */
export function Mark({ className, accent = false }: Props) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <Shapes accent={accent} />
    </svg>
  );
}

export function Logo({ className, accent = false }: Props) {
  return (
    <svg viewBox={`0 0 ${LOGO_WIDTH} 32`} className={className} role="img" aria-label="RTP">
      <Shapes accent={accent} />
      <path transform={`translate(${WORDMARK_DX} 0)`} fill="currentColor" d={WORDMARK_PATH} />
    </svg>
  );
}
