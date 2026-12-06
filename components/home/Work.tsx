import Link from "next/link";
import { caseSlots } from "@/content/cases";
import { CaseTile } from "@/components/cases/CaseTile";
import { Arrow } from "@/components/ui/Arrow";

/** Three featured positions; plain dark surfaces until real cases are added. */
export function Work() {
  const [a, b, c] = caseSlots(3);
  return (
    <section id="roboty" aria-labelledby="roboty-title" className="scroll-mt-16 border-b border-line">
      <div className="wrap py-14 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="roboty-title" className="text-h2 font-medium">
            Роботи
          </h2>
          <Link href="/keisy" className="link text-muted hover:text-fg">
            Усі роботи <Arrow />
          </Link>
        </div>
        <div className="mt-12 grid gap-4 lg:grid-cols-12 lg:gap-6">
          <CaseTile item={a} size="lg" className="lg:col-span-7" />
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1 lg:gap-6">
            <CaseTile item={b} />
            <CaseTile item={c} />
          </div>
        </div>
      </div>
    </section>
  );
}
