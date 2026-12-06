/*
 * RTP mark geometry, shared by the logo, favicons, Open Graph images and the
 * hero graphic. A disc (time) with its first quarter taken out; the quarter
 * leaves the circle as a square (value). Drawn on a 32-unit box.
 */
export const MARK = { cx: 14.75, cy: 17.25, r: 11.75, gap: 2.5 } as const;

/** Three-quarter disc for any centre/radius. */
export function discPath(cx: number, cy: number, r: number) {
  return `M${cx} ${cy}V${cy - r}A${r} ${r} 0 1 0 ${cx + r} ${cy}Z`;
}

/** The square that left the circle: same side as the radius, offset by the gap. */
export function squareRect(cx: number, cy: number, r: number, gap: number) {
  return { x: cx + gap, y: cy - gap - r, size: r };
}

export const MARK_DISC = discPath(MARK.cx, MARK.cy, MARK.r);
export const MARK_SQUARE = squareRect(MARK.cx, MARK.cy, MARK.r, MARK.gap);
