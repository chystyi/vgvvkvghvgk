import { ogImage, ogSize } from "@/lib/og";

export const alt = "RTP — менше рутини, більше прибутку";
export const size = ogSize;
export const contentType = "image/png";

export default async function Image() {
  return ogImage({ eyebrow: "Студія автоматизації бізнесу та індивідуальної розробки", title: "Менше рутини. Більше прибутку." });
}
