import { ProcessGlyph } from "@/components/graphics/ProcessGlyph";

export const processSteps = [
  { title: "Аналіз", text: "Розбираємо процес і визначаємо, що дасть найбільший ефект." },
  { title: "Розробка", text: "Будуємо рішення на ваших сервісах і даних." },
  { title: "Запуск", text: "Тестуємо, переносимо в роботу й навчаємо команду." },
  { title: "Підтримка", text: "Стежимо за роботою і розвиваємо систему разом із бізнесом." },
];

/**
 * Four stages as one composition: the circle fills a quarter at a time, the
 * current quarter in red.
 */
export function Process({ title = "Як ми працюємо" }: { title?: string }) {
  return (
    <section aria-labelledby="process-title" className="border-t border-line">
      <div className="frame pt-20 pb-10 md:pt-28 md:pb-14">
        <h2 id="process-title" className="text-h2 font-semibold">
          {title}
        </h2>
      </div>
      <ol className="frame-flush grid grid-cols-2 gap-px border-t border-line bg-line lg:grid-cols-4">
        {processSteps.map((s, i) => (
          <li key={s.title} className="bg-white px-5 pt-8 pb-9 sm:px-8 md:pt-12 md:pb-14 lg:px-10">
            <ProcessGlyph step={i + 1} />
            <h3 className="mt-8 text-h3 font-semibold">{s.title}</h3>
            <p className="mt-3 max-w-[260px] text-[15.5px] leading-[1.55] text-muted">{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
