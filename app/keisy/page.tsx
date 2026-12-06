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
  const count = Math.max(3, Math.ceil(allCases().length / 3) * 3);
  return (
    <>
      <section className="border-b border-line">
        <div className="wrap pt-16 pb-20 md:pt-24 md:pb-28">
          <h1 className="text-h1 font-medium">Роботи</h1>
          {allCases().length === 0 && (
            <ReviewNote>Кейси ще не додані. Наповніть content/cases.ts — позиції заповняться автоматично.</ReviewNote>
          )}
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {caseSlots(count).map((c, i) => (
              <CaseTile key={c?.slug ?? i} item={c} />
            ))}
          </div>
        </div>
      </section>
      <ContactSection placement="cases_cta" />
    </>
  );
}
