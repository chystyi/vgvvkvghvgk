import type { Metadata } from "next";
import { HomeHero } from "@/components/home/HomeHero";
import { Explorer } from "@/components/home/Explorer";
import { Work } from "@/components/home/Work";
import { Integrations } from "@/components/home/Integrations";
import { Scenarios } from "@/components/home/Scenarios";
import { Calculator } from "@/components/home/Calculator";
import { Studio } from "@/components/home/Studio";
import { ContactSection } from "@/components/forms/ContactSection";
import { JsonLd } from "@/components/ui/JsonLd";
import { organizationJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "RTP — автоматизація бізнесу та індивідуальна розробка",
  absoluteTitle: true,
  description:
    "Автоматизуємо бізнес-процеси, створюємо AI-асистентів і чат-ботів, автоматизуємо інтернет-магазини й розробляємо програмні рішення під ваш бізнес.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={organizationJsonLd()} />
      <HomeHero />
      <Explorer />
      <Integrations />
      <Scenarios />
      <Calculator />
      <Studio />
      <Work />
      <ContactSection placement="home_cta" />
    </>
  );
}
