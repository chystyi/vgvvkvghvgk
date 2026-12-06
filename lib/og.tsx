import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { LOGO_WIDTH, WORDMARK_DX, WORDMARK_PATH } from "./wordmark";
import { MARK_DISC, MARK_SQUARE, discPath, squareRect } from "./mark";

export const ogSize = { width: 1200, height: 630 };

const FG = "#EDEDED";
const MUTED = "#A1A1A1";
const BG = "#000000";
const RED = "#78464B";
const LINE = "#262626";

const font = readFile(join(process.cwd(), "assets/fonts/Geist-SemiBold.ttf"));

/** Open Graph card (dark): the headline on the left, the mark large on the right. */
export async function ogImage({ eyebrow, title }: { eyebrow: string; title: string }) {
  const sans = await font;
  const cx = 930;
  const cy = 330;
  const r = 150;
  const sq = squareRect(cx, cy, r, 20);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: BG, fontFamily: "Geist", color: FG }}>
        <svg width="1200" height="630" viewBox="0 0 1200 630" style={{ position: "absolute", left: 0, top: 0 }}>
          {Array.from({ length: 31 }, (_, i) => (
            <path key={`v${i}`} d={`M${i * 40} 0V630`} stroke={LINE} strokeWidth="1" />
          ))}
          {Array.from({ length: 16 }, (_, i) => (
            <path key={`h${i}`} d={`M0 ${i * 40 + 30}H1200`} stroke={LINE} strokeWidth="1" />
          ))}
          <path d={discPath(cx, cy, r)} fill={FG} />
          <rect x={sq.x} y={sq.y} width={sq.size} height={sq.size} fill={RED} />
        </svg>
        <div style={{ position: "absolute", left: 72, top: 64, display: "flex" }}>
          <svg width={LOGO_WIDTH * 1.5} height={48} viewBox={`0 0 ${LOGO_WIDTH} 32`}>
            <path d={MARK_DISC} fill={FG} />
            <rect x={MARK_SQUARE.x} y={MARK_SQUARE.y} width={MARK_SQUARE.size} height={MARK_SQUARE.size} fill={RED} />
            <path transform={`translate(${WORDMARK_DX} 0)`} fill={FG} d={WORDMARK_PATH} />
          </svg>
        </div>
        <div style={{ position: "absolute", left: 72, bottom: 72, width: 640, display: "flex", flexDirection: "column", background: BG, padding: "8px 8px 8px 0" }}>
          <div style={{ fontSize: 26, color: MUTED, marginBottom: 20, letterSpacing: "-0.01em" }}>{eyebrow}</div>
          <div style={{ fontSize: 64, lineHeight: 1.02, letterSpacing: "-0.045em" }}>{title}</div>
        </div>
      </div>
    ),
    { ...ogSize, fonts: [{ name: "Geist", data: sans, weight: 600, style: "normal" }] },
  );
}
