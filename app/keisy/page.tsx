import type { Metadata } from "next";
import { CaseGrid } from "@/components/cases/CaseGrid";
import { CtaSection } from "@/components/forms/CtaSection";
import { ReviewNote } from "@/components/ui/ReviewNote";
import { allCases } from "@/content/cases";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Кейси",
  description: "Проєкти RTP з автоматизації бізнес-процесів, AI-асистентів, автоматизації інтернет-магазинів та індивідуальної розробки.",
  path: "/keisy",
});

export default function CasesPage() {
  const count = Math.max(6, Math.ceil(allCases().length / 3) * 3);
  return (
    <>
      <section>
        <div className="frame pt-14 pb-16 md:pt-20 md:pb-20">
          <p className="label">Кейси</p>
          <h1 className="mt-8 max-w-[820px] text-h1 font-semibold">Проєкти, які ми можемо показати</h1>
          <p className="mt-6 max-w-[620px] text-lead text-muted">
            Що було на старті, що ми зробили і як це працює. Клієнтські впровадження, власні продукти й прототипи
            позначені окремо.
          </p>
          {allCases().length === 0 && (
            <ReviewNote>Кейси ще не додані. Наповніть content/cases.ts — сітка заповниться автоматично.</ReviewNote>
          )}
        </div>
      </section>
      <section className="border-t border-line">
        <div className="frame py-16 md:py-20">
          <CaseGrid count={count} />
        </div>
      </section>
      <CtaSection placement="cases_cta" title="Обговорімо ваш проєкт" />
    </>
  );
}
