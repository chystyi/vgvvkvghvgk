import type { MetadataRoute } from "next";
import { services } from "@/content/services";
import { allCases } from "@/content/cases";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (p: string) => `${site.url}${p}`;
  return [
    { url: url("/"), priority: 1 },
    ...services.map((s) => ({ url: url(`/${s.slug}`), priority: 0.9 })),
    { url: url("/keisy"), priority: 0.7 },
    ...allCases().map((c) => ({ url: url(`/keisy/${c.slug}`), priority: 0.6 })),
    { url: url("/kontakty"), priority: 0.7 },
    { url: url("/polityka-konfidentsiinosti"), priority: 0.2 },
  ];
}
