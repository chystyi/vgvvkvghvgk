import { caseSlots, type CaseStudy } from "@/content/cases";
import { CaseCard } from "./CaseCard";

/**
 * Always renders `count` positions so the section keeps its rhythm while case
 * content is being prepared; real cases replace reserved slots automatically.
 */
export function CaseGrid({ count = 3, filter }: { count?: number; filter?: (c: CaseStudy) => boolean }) {
  const slots = caseSlots(count, filter);
  return (
    <div className={`grid gap-x-6 gap-y-10 sm:grid-cols-2 ${count % 3 === 0 ? "lg:grid-cols-3" : "lg:grid-cols-2"}`}>
      {slots.map((item, i) => (
        <CaseCard key={item?.slug ?? `slot-${i}`} item={item} />
      ))}
    </div>
  );
}
