import Link from "next/link";
import type { Metadata } from "next";
import { HeroSystem } from "@/components/diagrams/HeroSystem";
import { WorkflowExplorer } from "@/components/diagrams/WorkflowExplorer";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { Process } from "@/components/home/Process";
import { About } from "@/components/home/About";
import { CaseGrid } from "@/components/cases/CaseGrid";
import { CtaSection } from "@/components/forms/CtaSection";
import { CtaLink } from "@/components/layout/CtaLink";
import { Section } from "@/components/ui/Section";
import { Faq, faqJsonLd } from "@/components/ui/Faq";
import { JsonLd } from "@/components/ui/JsonLd";
import { Arrow } from "@/components/ui/Arrow";
import { homeFaq } from "@/content/faq";
import { workflowOrder } from "@/content/workflows";
import { CTA_LABEL } from "@/lib/site";
import { organizationJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "RTP — автоматизація бізнесу та індивідуальна розробка",
  absoluteTitle: true,
  description:
    "Студія автоматизації бізнесу та індивідуальної розробки. Інтегруємо CRM, таблиці, пошту й месенджери, створюємо AI-асистентів і програмні рішення під ваш бізнес.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={organizationJsonLd()} />
      <JsonLd data={faqJsonLd(homeFaq)} />

      {/* Hero */}
      <section className="overflow-hidden">
        <div className="frame pt-16 pb-14 md:pt-24 md:pb-20">
          <p className="label">Студія автоматизації бізнесу та індивідуальної розробки</p>
          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
            <h1 className="text-display font-semibold lg:col-span-7">
              Менше рутини.
              <br />
              <span className="text-brand">Більше прибутку.</span>
            </h1>
            <div className="lg:col-span-5 lg:pb-2">
              <p className="text-lead text-muted">
                Автоматизуємо бізнес-процеси, інтегруємо ваші сервіси та розробляємо програмні рішення під потреби вашого
                бізнесу. Беремо на себе весь шлях: від аналізу до запуску й підтримки.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <CtaLink className="btn-primary" placement="hero">
                  {CTA_LABEL}
                </CtaLink>
                <Link href="#roboty" className="btn-secondary">
                  Наші роботи
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="frame pb-20 md:pb-28">
          <HeroSystem />
          <p className="label mt-4 text-center">
            Приклад: розрізнені сервіси працюють як одна система
          </p>
        </div>
      </section>

      <Section
        id="posluhy"
        index="01"
        label="Послуги"
        title="Чотири напрями — одна інженерна команда"
        lead="Не продаємо шаблонні пакети. Кожне рішення підлаштовуємо під ваші процеси та сервіси, якими ви вже користуєтесь."
      >
        <ServicesGrid />
      </Section>

      <Section
        id="roboty"
        index="02"
        label="Роботи"
        title="Вибрані проєкти"
        aside={
          <Link href="/keisy" className="link-arrow">
            Усі кейси <Arrow />
          </Link>
        }
      >
        <CaseGrid count={3} />
      </Section>

      <Section
        id="shcho-avtomatyzuvaty"
        index="03"
        label="Що можна автоматизувати"
        title="Як це виглядає на практиці"
        lead="Кілька типових процесів: що приходить на вхід, що робить система і що ви отримуєте в результаті."
        tone="mist"
      >
        <div className="rounded-xl border border-line bg-white p-5 md:p-8">
          <WorkflowExplorer ids={workflowOrder} />
        </div>
      </Section>

      <Section
        id="yak-pratsiuiemo"
        index="04"
        label="Як працюємо"
        title="Від першої розмови до системи, що працює щодня"
        lead="Чотири зрозумілі етапи. На кожному ви знаєте, що відбувається і що отримаєте."
      >
        <Process />
      </Section>

      <Section id="pro-studiiu" index="05" label="Про студію" title="Невелика незалежна інженерна студія">
        <About />
      </Section>

      <Section id="pytannia" index="06" label="Питання" title="Часті питання">
        <div className="grid lg:grid-cols-12">
          <div className="lg:col-span-9 lg:col-start-4">
            <Faq items={homeFaq} />
          </div>
        </div>
      </Section>

      <CtaSection index="07" placement="home_cta" />
    </>
  );
}
