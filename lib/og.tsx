import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { LOGO_WIDTH, WORDMARK_DX, WORDMARK_PATH } from "./wordmark";

export const ogSize = { width: 1200, height: 630 };

const fonts = Promise.all([
  readFile(join(process.cwd(), "assets/fonts/Geist-SemiBold.ttf")),
  readFile(join(process.cwd(), "assets/fonts/GeistMono-Regular.ttf")),
]);

/** Open Graph card in the site's visual language: white, ink, one red accent. */
export async function ogImage({ eyebrow, title }: { eyebrow: string; title: string }) {
  const [sans, mono] = await fonts;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#FFFFFF",
          padding: "72px 80px",
          borderLeft: "1px solid #E5E5E5",
          fontFamily: "Geist",
          color: "#101010",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <svg width={LOGO_WIDTH * 1.6} height={32 * 1.6} viewBox={`0 0 ${LOGO_WIDTH} 32`} fill="none">
            <circle cx="16" cy="16" r="12.5" stroke="#101010" strokeWidth="3" />
            <path d="M8.5 18H16L22.5 9.5" stroke="#8C4148" strokeWidth="3" strokeLinejoin="miter" />
            <path transform={`translate(${WORDMARK_DX} 0)`} fill="#101010" d={WORDMARK_PATH} />
          </svg>
          <div style={{ fontFamily: "Geist Mono", fontSize: 22, color: "#666666" }}>Routine to Profit</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontFamily: "Geist Mono", fontSize: 24, color: "#8C4148", marginBottom: 28 }}>{eyebrow}</div>
          <div style={{ fontSize: 68, lineHeight: 1.04, letterSpacing: "-0.04em", maxWidth: 980 }}>{title}</div>
        </div>
        <div style={{ display: "flex", height: 1, background: "#E5E5E5" }} />
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Geist", data: sans, weight: 600, style: "normal" },
        { name: "Geist Mono", data: mono, weight: 400, style: "normal" },
      ],
    },
  );
}
