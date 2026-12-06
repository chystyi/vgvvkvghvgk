import Link from "next/link";
import { caseSlots } from "@/content/cases";
import { CaseTile } from "@/components/cases/CaseTile";
import { SectionHead } from "@/components/ui/SectionHead";
import { Arrow } from "@/components/ui/Arrow";

/**
 * Selected work: one large featured position and two secondary ones. Until the
 * founder adds case studies the positions stay as plain reserved surfaces.
 */
export function Work() {
  const [a, b, c] = caseSlots(3);
  return (
    <section id="roboty" aria-labelledby="roboty-title" className="scroll-mt-14 border-t border-line">
      <SectionHead
        id="roboty-title"
        title="Вибрані роботи"
        aside={
          <Link href="/keisy" className="link">
            Усі роботи <Arrow />
          </Link>
        }
      />
      <div className="frame-flush grid gap-px border-t border-line bg-line lg:grid-cols-12">
        <CaseTile item={a} size="lg" className="lg:col-span-8" />
        <div className="grid gap-px sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
          <CaseTile item={b} />
          <CaseTile item={c} />
        </div>
      </div>
    </section>
  );
}
