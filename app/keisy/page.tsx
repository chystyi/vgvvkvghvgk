import type { Metadata } from "next";
import { CaseTile } from "@/components/cases/CaseTile";
import { ContactSection } from "@/components/forms/ContactSection";
import { ReviewNote } from "@/components/ui/ReviewNote";
import { allCases, caseSlots } from "@/content/cases";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Роботи",
  description: "Проєкти RTP з автоматизації бізнес-процесів, AI-асистентів, автоматизації інтернет-магазинів та індивідуальної розробки.",
  path: "/keisy",
});

export default function CasesPage() {
  const count = Math.max(6, Math.ceil(allCases().length / 3) * 3);
  return (
    <>
      <section>
        <div className="frame pt-16 pb-14 md:pt-24 md:pb-20">
          <h1 className="text-h1 font-semibold">Роботи</h1>
          <p className="mt-6 max-w-[560px] text-lead text-muted">Що було на старті, що ми зробили і як це працює.</p>
          {allCases().length === 0 && (
            <ReviewNote>Кейси ще не додані. Наповніть content/cases.ts — сітка заповниться автоматично.</ReviewNote>
          )}
        </div>
      </section>
      <div className="frame-flush grid gap-px border-t border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {caseSlots(count).map((c, i) => (
          <CaseTile key={c?.slug ?? i} item={c} />
        ))}
      </div>
      <ContactSection placement="cases_cta" />
    </>
  );
}
