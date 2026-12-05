import Link from "next/link";
import { services } from "@/content/services";
import { Arrow } from "@/components/ui/Arrow";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceVisual } from "./ServiceVisual";

export function ServicesGrid() {
  return (
    <div className="grid gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-2">
      {services.map((s, i) => (
        <Reveal key={s.slug} delay={(i % 2) * 80} className="bg-white">
          <Link href={`/${s.slug}`} className="group flex h-full flex-col">
            <ServiceVisual kind={s.key} />
            <div className="flex flex-1 flex-col p-6 md:p-8">
              <span className="font-mono text-[13px] text-brand">{s.n}</span>
              <h3 className="mt-4 text-[24px] leading-tight font-semibold tracking-[-0.025em]">{s.title}</h3>
              <p className="mt-3 max-w-[460px] text-[16px] leading-[1.6] text-muted">{s.card}</p>
              <span className="link-arrow mt-auto pt-8">
                Детальніше
                <Arrow />
              </span>
            </div>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}
