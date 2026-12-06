import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { Services } from "@/components/home/Services";
import { Work } from "@/components/home/Work";
import { Process } from "@/components/home/Process";
import { Studio } from "@/components/home/Studio";
import { ContactSection } from "@/components/forms/ContactSection";
import { JsonLd } from "@/components/ui/JsonLd";
import { organizationJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "RTP — автоматизація бізнесу та індивідуальна розробка",
  absoluteTitle: true,
  description:
    "Студія автоматизації бізнесу та індивідуальної розробки. Інтегруємо CRM, таблиці, пошту й месенджери, створюємо AI-асистентів і програмні рішення під ваш бізнес.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={organizationJsonLd()} />
      <Hero />
      <Services />
      <Work />
      <Process />
      <Studio />
      <ContactSection placement="home_cta" />
    </>
  );
}
