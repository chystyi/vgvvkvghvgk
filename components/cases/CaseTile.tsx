import Link from "next/link";
import { caseStatusLabel, type CaseStudy } from "@/content/cases";
import { services } from "@/content/services";
import { Arrow } from "@/components/ui/Arrow";
import { CaseMediaView } from "./CaseMediaView";

const categoryLabel = (key: CaseStudy["category"]) => services.find((s) => s.key === key)?.title ?? "";

/**
 * One case position. With `item === null` it is a plain dark surface with the
 * final proportions: no text, no link, hidden from assistive technology.
 */
export function CaseTile({ item, size = "md", className = "" }: { item: CaseStudy | null; size?: "md" | "lg"; className?: string }) {
  const media = size === "lg" ? "aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[420px]" : "aspect-[16/10]";

  if (!item) {
    return <div aria-hidden="true" className={`${media} border border-line bg-surface ${className}`} />;
  }

  return (
    <Link href={`/keisy/${item.slug}`} className={`group flex flex-col border border-line bg-surface ${className}`}>
      <div className={`${media} relative flex-1 overflow-hidden`}>
        <div className="absolute inset-0 transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.015]">
          <CaseMediaView media={item.cover} sizes={size === "lg" ? "(min-width: 1024px) 58vw, 100vw" : "(min-width: 1024px) 42vw, 100vw"} />
        </div>
      </div>
      <div className="flex items-end justify-between gap-6 border-t border-line px-5 py-4">
        <div>
          <p className="text-[13px] text-muted">
            {categoryLabel(item.category)} · {caseStatusLabel[item.status]}
          </p>
          <h3 className="mt-1 text-[18px] leading-snug font-medium tracking-[-0.02em]">{item.title}</h3>
        </div>
        <Arrow />
      </div>
    </Link>
  );
}
