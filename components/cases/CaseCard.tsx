import Link from "next/link";
import { caseStatusLabel, type CaseStudy } from "@/content/cases";
import { services } from "@/content/services";
import { Arrow } from "@/components/ui/Arrow";
import { CaseMediaView } from "./CaseMediaView";

const categoryLabel = (key: CaseStudy["category"]) => services.find((s) => s.key === key)?.title ?? "";

/**
 * A case study card, or — when `item` is null — a quiet reserved slot with the
 * same proportions. Reserved slots are not links and are hidden from assistive
 * technology, so there are no empty pages or broken links.
 */
export function CaseCard({ item }: { item: CaseStudy | null }) {
  const aspect = "aspect-[4/3]";

  if (!item) {
    return (
      <div aria-hidden="true">
        <div className={`${aspect} rounded-lg border border-line bg-mist`} />
        <div className="h-[92px]" />
      </div>
    );
  }

  return (
    <Link href={`/keisy/${item.slug}`} className="group block">
      <div className={`${aspect} overflow-hidden rounded-lg border border-line bg-mist`}>
        <div className="h-full w-full transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.02]">
          <CaseMediaView media={item.cover} sizes="(min-width: 1024px) 33vw, 100vw" />
        </div>
      </div>
      <div className="min-h-[92px] pt-5">
        <p className="label">
          {categoryLabel(item.category)} · {caseStatusLabel[item.status]}
        </p>
        <h3 className="mt-2.5 flex items-center gap-2 text-[19px] leading-snug font-semibold tracking-[-0.02em]">
          {item.title}
          <Arrow />
        </h3>
        <p className="mt-1.5 line-clamp-2 text-[15px] leading-[1.55] text-muted">{item.summary}</p>
      </div>
    </Link>
  );
}
