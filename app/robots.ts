import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// Indexing stays off until NEXT_PUBLIC_ALLOW_INDEXING=true (launch approval),
// so previews and the pre-launch site never end up in search results.
export default function robots(): MetadataRoute.Robots {
  if (!site.allowIndexing) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/"] },
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
