import Link from "next/link";
import { caseStatusLabel, type CaseStudy } from "@/content/cases";
import { services } from "@/content/services";
import { Arrow } from "@/components/ui/Arrow";
import { CaseMediaView } from "./CaseMediaView";

const categoryLabel = (key: CaseStudy["category"]) => services.find((s) => s.key === key)?.title ?? "";

/**
 * One case position inside a shared-border grid. With `item === null` it is a
 * plain reserved surface with the final proportions: no text, no link, hidden
 * from assistive technology, so there are no empty pages or broken links.
 */
export function CaseTile({ item, size = "md", className = "" }: { item: CaseStudy | null; size?: "md" | "lg"; className?: string }) {
  const media = size === "lg" ? "aspect-[16/10] lg:aspect-auto lg:min-h-full" : "aspect-[16/10]";

  if (!item) {
    return (
      <div aria-hidden="true" className={`bg-white p-3 sm:p-4 ${className}`}>
        <div className={`${media} h-full w-full bg-ink/[0.03]`} />
      </div>
    );
  }

  return (
    <Link href={`/keisy/${item.slug}`} className={`group flex flex-col bg-white p-3 sm:p-4 ${className}`}>
      <div className={`${media} relative flex-1 overflow-hidden bg-ink/[0.03]`}>
        <div className="absolute inset-0 transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.015]">
          <CaseMediaView media={item.cover} sizes={size === "lg" ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"} />
        </div>
      </div>
      <div className="flex items-end justify-between gap-6 px-1 pt-4 pb-1">
        <div>
          <p className="text-[13px] text-muted">
            {categoryLabel(item.category)} · {caseStatusLabel[item.status]}
          </p>
          <h3 className="mt-1 text-[19px] leading-snug font-semibold tracking-[-0.025em]">{item.title}</h3>
        </div>
        <Arrow />
      </div>
    </Link>
  );
}
