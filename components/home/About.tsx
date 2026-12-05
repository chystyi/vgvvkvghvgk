import Image from "next/image";
import { founder } from "@/lib/site";
import { ReviewNote } from "@/components/ui/ReviewNote";
import { Reveal } from "@/components/ui/Reveal";

// Principles carried over verbatim in meaning from the published RTP website.
const principles = [
  { title: "Спершу інженерія", body: "Тести, моніторинг, запасні сценарії. Система має працювати й тоді, коли щось пішло не за планом." },
  { title: "Людина під контролем", body: "Там, де потрібне рішення людини, система не діє сама, а передає задачу з усім контекстом." },
  { title: "Результат, який можна перевірити", body: "Домовляємося про мету заздалегідь і перевіряємо її після запуску." },
];

export function About() {
  return (
    <div className="grid gap-12 lg:grid-cols-12">
      <Reveal className="lg:col-span-5">
        <p className="text-[22px] leading-[1.45] font-medium tracking-[-0.015em] md:text-[26px]">
          RTP — це Routine to Profit: перетворюємо рутину на прибуток. Ми невелика незалежна студія, яка поєднує аналіз
          процесів і повноцінну розробку.
        </p>
        <p className="mt-6 text-[16px] leading-[1.7] text-muted">
          Не продаємо шаблонні пакети і не працюємо через посередників. Розбираємося, як влаштований ваш бізнес,
          проєктуємо рішення, пишемо код, впроваджуємо його і залишаємося поруч після запуску.
        </p>
        {founder ? (
          <div className="mt-10 flex items-center gap-4 border-t border-line pt-8">
            {founder.photo && (
              <Image src={founder.photo} alt={founder.name} width={64} height={64} className="size-16 rounded-full object-cover grayscale" />
            )}
            <div>
              <p className="font-medium">{founder.name}</p>
              <p className="text-[14px] text-muted">{founder.role}</p>
            </div>
          </div>
        ) : (
          <ReviewNote>
            Блок засновника/команди: додайте ім’я, роль, фото й коротке біо в lib/site.ts → founder. Також підтвердьте
            формулювання «без посередників».
          </ReviewNote>
        )}
        {founder?.bio && <p className="mt-4 text-[15px] leading-[1.65] text-muted">{founder.bio}</p>}
      </Reveal>
      <div className="lg:col-span-6 lg:col-start-7">
        <ul className="border-t border-line">
          {principles.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 80} className="grid gap-2 border-b border-line py-7 sm:grid-cols-[40px_1fr]">
              <span className="font-mono text-[13px] text-brand">0{i + 1}</span>
              <div>
                <h3 className="text-h3 font-semibold">{p.title}</h3>
                <p className="mt-2 text-[15px] leading-[1.65] text-muted">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </div>
  );
}
