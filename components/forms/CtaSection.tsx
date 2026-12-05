import type { ServiceKey } from "@/content/services";
import { FORM_ANCHOR, site } from "@/lib/site";
import { ContactLink } from "@/components/analytics/ContactLink";
import { Reveal } from "@/components/ui/Reveal";
import Image from "next/image";
import { LeadForm } from "./LeadForm";

const next = [
  "Читаємо заявку і, якщо потрібно, ставимо кілька уточнювальних питань.",
  "Домовляємося про коротку розмову, щоб розібратися в процесі.",
  "Пропонуємо рішення з обсягом робіт, строками й вартістю.",
];

export function CtaSection({
  index,
  title = "Заплануймо автоматизацію вашого бізнесу",
  lead = "Опишіть, що забирає час у вас або у вашої команди. Кількох речень достатньо.",
  service,
  placement,
}: {
  index?: string;
  title?: string;
  lead?: string;
  service?: ServiceKey;
  placement: string;
}) {
  return (
    <section id={FORM_ANCHOR} className="scroll-mt-16 border-t border-line bg-mist">
      <div className="frame grid gap-12 py-20 md:py-28 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <p className="label">
            {index && <span className="text-brand">{index}</span>}
            {index && <span className="mx-2 text-line">/</span>}
            Заявка
          </p>
          <h2 className="mt-6 text-h2 font-semibold">{title}</h2>
          <p className="mt-5 max-w-[460px] text-lead text-muted">{lead}</p>

          <div className="mt-10 border-t border-line pt-8">
            <p className="label mb-5">Що буде далі</p>
            <ol className="space-y-4">
              {next.map((t, i) => (
                <li key={t} className="grid grid-cols-[28px_1fr] text-[15px] leading-[1.6]">
                  <span className="label pt-[5px] text-brand">0{i + 1}</span>
                  {t}
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-10 border-t border-line pt-8">
            <p className="text-[15px] text-muted">Зручніше написати одразу?</p>
            <ContactLink method="telegram" href={site.telegramUrl} placement={`${placement}_direct`} className="link-arrow mt-2 text-[17px]">
              <Image src="/logos/telegram.svg" alt="" width={18} height={18} unoptimized className="size-[18px]" />
              Написати в Telegram {site.telegramHandle}
            </ContactLink>
          </div>
        </Reveal>
        <div className="lg:col-span-7">
          <LeadForm defaultService={service} placement={placement} />
        </div>
      </div>
    </section>
  );
}
