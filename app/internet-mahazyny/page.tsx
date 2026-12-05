import type { Metadata } from "next";
import { ServicePage } from "@/components/service/ServicePage";
import { serviceBySlug } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

const s = serviceBySlug("internet-mahazyny");

export const metadata: Metadata = pageMetadata({ title: s.metaTitle, description: s.metaDescription, path: "/internet-mahazyny" });

export default function EcommercePage() {
  return <ServicePage slug="internet-mahazyny" />;
}
