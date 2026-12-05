import { Reveal } from "@/components/ui/Reveal";

export const processSteps = [
  {
    title: "Обговорюємо завдання",
    body: "Ви розповідаєте, як зараз працює процес і що в ньому заважає. Ставимо питання, дивимося на сервіси, якими ви користуєтесь.",
    get: "Розуміння, що можна автоматизувати і з чого почати.",
  },
  {
    title: "Пропонуємо рішення",
    body: "Описуємо, як працюватиме система: які сервіси з’єднуємо, що відбувається на кожному кроці, де залишається контроль людини.",
    get: "Опис рішення з обсягом робіт, строками й вартістю.",
  },
  {
    title: "Розробляємо та тестуємо",
    body: "Будуємо поетапно і показуємо проміжні результати. Перед запуском перевіряємо систему на ваших реальних даних.",
    get: "Робоче рішення, перевірене на ваших даних.",
  },
  {
    title: "Впроваджуємо та підтримуємо",
    body: "Запускаємо, пояснюємо команді, як усе працює, і стежимо за системою після запуску. Допрацьовуємо, коли змінюються процеси.",
    get: "Інструкції, доступи й технічну підтримку.",
  },
];

export function Process() {
  return (
    <ol className="grid gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-2 lg:grid-cols-4">
      {processSteps.map((s, i) => (
        <Reveal as="li" key={s.title} delay={i * 80} className="flex flex-col bg-white p-6 md:p-7">
          <span className="font-mono text-[13px] text-brand">0{i + 1}</span>
          <h3 className="mt-8 text-h3 font-semibold">{s.title}</h3>
          <p className="mt-3 text-[15px] leading-[1.65] text-muted">{s.body}</p>
          <div className="mt-auto pt-8">
            <p className="border-t border-line pt-4 text-[14px] leading-[1.55]">
              <span className="label mb-2 block">Ви отримуєте</span>
              {s.get}
            </p>
          </div>
        </Reveal>
      ))}
    </ol>
  );
}
