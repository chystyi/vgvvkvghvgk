import Link from "next/link";
import { HeroGraphic } from "@/components/graphics/HeroGraphic";
import { CtaLink } from "@/components/layout/CtaLink";
import { CTA_LABEL } from "@/lib/site";

export function Hero() {
  return (
    <section>
      <div className="frame flex flex-col items-center pt-14 pb-12 text-center md:pt-20 md:pb-14">
        <h1 className="text-hero font-semibold">
          <span className="block text-muted">Менше рутини.</span>
          <span className="block">Більше прибутку.</span>
        </h1>
        <p className="mt-6 max-w-[720px] text-lead text-muted md:mt-8">
          Автоматизація та розробка програмних рішень для вашого бізнесу.
        </p>
        <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row md:mt-10">
          <CtaLink className="btn-primary" placement="hero">
            {CTA_LABEL}
          </CtaLink>
          <Link href="#roboty" className="btn-secondary">
            Наші роботи
          </Link>
        </div>
      </div>
      <div className="frame-flush border-t border-line">
        <HeroGraphic />
      </div>
    </section>
  );
}
