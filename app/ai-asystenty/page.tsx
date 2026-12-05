import type { Metadata } from "next";
import { ServicePage } from "@/components/service/ServicePage";
import { serviceBySlug } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

const s = serviceBySlug("ai-asystenty");

export const metadata: Metadata = pageMetadata({ title: s.metaTitle, description: s.metaDescription, path: "/ai-asystenty" });

export default function AiPage() {
  return <ServicePage slug="ai-asystenty" />;
}
