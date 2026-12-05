import type { Metadata } from "next";
import { ServicePage } from "@/components/service/ServicePage";
import { serviceBySlug } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

const s = serviceBySlug("rozrobka");

export const metadata: Metadata = pageMetadata({ title: s.metaTitle, description: s.metaDescription, path: "/rozrobka" });

export default function DevelopmentPage() {
  return <ServicePage slug="rozrobka" />;
}
