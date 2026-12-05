import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyView } from "@/components/cases/CaseStudyView";
import { CtaSection } from "@/components/forms/CtaSection";
import { allCases, caseBySlug } from "@/content/cases";
import { pageMetadata } from "@/lib/seo";

// With Cache Components the list must not be empty. Until real cases exist a
// reserved placeholder param is generated and resolves to 404; it is never
// linked and is excluded from the sitemap.
const PLACEHOLDER = "__reserved__";

// Fully static: an unknown slug is resolved before responding, so notFound()
// returns a real HTTP 404 instead of a streamed 200.
export const ensureStatic = "navigation";

export async function generateStaticParams() {
  const list = allCases();
  return list.length ? list.map((c) => ({ slug: c.slug })) : [{ slug: PLACEHOLDER }];
}

export async function generateMetadata({ params }: PageProps<"/keisy/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const item = caseBySlug(slug);
  if (!item) return { title: "Кейс не знайдено", robots: { index: false } };
  return pageMetadata({ title: item.title, description: item.summary, path: `/keisy/${item.slug}` });
}

export default async function CasePage({ params }: PageProps<"/keisy/[slug]">) {
  const { slug } = await params;
  const item = caseBySlug(slug);
  if (!item) notFound();
  return (
    <>
      <CaseStudyView item={item} />
      <CtaSection placement={`case_${item.slug}`} service={item.category} title="Хочете схоже рішення?" />
    </>
  );
}
