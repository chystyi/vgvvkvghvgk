import type { Metadata } from "next";
import { site } from "./site";

export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  noindex = false,
}: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
  noindex?: boolean;
}): Metadata {
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: site.locale,
      siteName: site.fullName,
      url: path,
      title: absoluteTitle ? title : `${title} — RTP`,
      description,
    },
    twitter: { card: "summary_large_image", title: absoluteTitle ? title : `${title} — RTP`, description },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

export const organizationJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.fullName,
  alternateName: "RTP",
  description: site.descriptor,
  url: site.url,
  logo: `${site.url}/brand/rtp-mark.svg`,
  email: site.email,
  ...(site.phone ? { telephone: site.phone } : {}),
  areaServed: { "@type": "Country", name: "Україна" },
  availableLanguage: ["uk"],
  sameAs: [site.telegramUrl],
});

export const serviceJsonLd = (s: { title: string; metaDescription: string; slug: string }) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: s.title,
  description: s.metaDescription,
  url: `${site.url}/${s.slug}`,
  areaServed: { "@type": "Country", name: "Україна" },
  provider: { "@type": "ProfessionalService", name: site.fullName, url: site.url },
});
