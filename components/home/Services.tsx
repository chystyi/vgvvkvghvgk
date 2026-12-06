import Link from "next/link";
import { services } from "@/content/services";
import { ServiceGraphic } from "@/components/graphics/ServiceGraphic";
import { SectionHead } from "@/components/ui/SectionHead";
import { Arrow } from "@/components/ui/Arrow";

export function Services() {
  return (
    <section id="posluhy" aria-labelledby="posluhy-title" className="border-t border-line">
      <SectionHead id="posluhy-title" title="Що ми робимо" />
      <div className="frame-flush grid gap-px border-t border-line bg-line md:grid-cols-2">
        {services.map((s) => (
          <Link key={s.slug} href={`/${s.slug}`} className="group flex flex-col bg-white">
            <ServiceGraphic kind={s.key} className="border-b border-line" />
            <div className="flex flex-1 flex-col px-5 pt-7 pb-8 sm:px-8 md:px-10 md:pt-9 md:pb-10">
              <h3 className="text-h3 font-semibold">{s.title}</h3>
              <p className="mt-3 max-w-[440px] text-[16px] leading-[1.55] text-muted">{s.line}</p>
              <span className="link mt-6">
                Детальніше <Arrow />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
