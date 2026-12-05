import { ogImage, ogSize } from "@/lib/og";
import { serviceBySlug } from "@/content/services";

const s = serviceBySlug("avtomatyzatsiia");

export const alt = s.title;
export const size = ogSize;
export const contentType = "image/png";

export default async function Image() {
  return ogImage({ eyebrow: `${s.n} / ${s.title}`, title: s.h1 });
}
