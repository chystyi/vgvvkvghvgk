import { Ecosystem } from "@/components/graphics/Ecosystem";

/** How RTP connects the tools a business already uses. */
export function Integrations() {
  return (
    <section id="intehratsii" aria-labelledby="integrations-title" className="scroll-mt-16 border-b border-line">
      <div className="wrap py-14 md:py-28">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 id="integrations-title" className="text-h2 font-medium lg:col-span-7">
            З’єднуємо інструменти, якими ви вже користуєтесь
          </h2>
          <p className="text-[15px] leading-[1.6] text-muted lg:col-span-5 lg:text-right">
            Месенджери, CRM, таблиці, магазини, доставка й AI-моделі працюють як одна система. Без заміни звичних сервісів.
          </p>
        </div>
        <div className="mt-12 border border-line">
          <Ecosystem />
        </div>
        <p className="mt-4 text-[13px] leading-[1.6] text-muted">
          Приклади сервісів з відкритим API, з якими можна інтегруватися. Логотипи належать їхнім власникам і не означають
          партнерства.
        </p>
      </div>
    </section>
  );
}
