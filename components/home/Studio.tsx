import { founder } from "@/lib/site";
import { ReviewNote } from "@/components/ui/ReviewNote";

/** About RTP: a short editorial statement. No invented history or team. */
export function Studio() {
  return (
    <section id="studiia" aria-label="Студія" className="scroll-mt-14 border-t border-line">
      <div className="frame grid gap-8 py-20 md:py-32 lg:grid-cols-12">
        <p className="text-[15px] font-medium text-muted lg:col-span-3 lg:pt-3">Студія</p>
        <div className="lg:col-span-9">
          <p className="max-w-[880px] text-[clamp(1.5rem,1.1rem+1.3vw,2.25rem)] leading-[1.2] font-semibold tracking-[-0.04em]">
            RTP — незалежна інженерна студія автоматизації та розробки.{" "}
            <span className="text-muted">
              Ми перетворюємо рутинні процеси, які щотижня забирають години, на системи, що працюють самі. Пишемо код,
              коли потрібна надійність, і беремо готові інструменти, коли їх достатньо. Відповідаємо за результат від
              аналізу до підтримки.
            </span>
          </p>
          {!founder && <ReviewNote>Блок про засновника/команду порожній — додайте дані в lib/site.ts → founder.</ReviewNote>}
          {founder && (
            <p className="mt-10 text-[16px] text-muted">
              <span className="font-medium text-ink">{founder.name}</span> · {founder.role}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
