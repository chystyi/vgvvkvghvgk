import type { Metadata } from "next";
import { ServicePage } from "@/components/service/ServicePage";
import { serviceBySlug } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

const s = serviceBySlug("avtomatyzatsiia");

export const metadata: Metadata = pageMetadata({ title: s.metaTitle, description: s.metaDescription, path: "/avtomatyzatsiia" });

export default function AutomationPage() {
  return <ServicePage slug="avtomatyzatsiia" />;
}
