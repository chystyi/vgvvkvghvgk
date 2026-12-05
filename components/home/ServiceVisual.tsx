import type { ServiceKey } from "@/content/services";

/*
 * Small schematic for each service card. Static by default; on card hover the
 * red highlight runs through the steps in order (parent needs `group`).
 */

const step = (i: number) => ({ transitionDelay: `${i * 140}ms` });

function Chip({ children, i, accent = false }: { children: React.ReactNode; i: number; accent?: boolean }) {
  return (
    <span
      style={step(i)}
      className={`rounded-[4px] border bg-white px-2.5 py-1.5 font-mono text-[11px] leading-none whitespace-nowrap transition-colors duration-300 ${
        accent ? "border-ink text-ink" : "border-line text-muted group-hover:border-ink group-hover:text-ink"
      }`}
    >
      {children}
    </span>
  );
}

function Link_({ i }: { i: number }) {
  return (
    <span className="relative h-px min-w-4 flex-1 bg-line">
      <span
        style={step(i)}
        className="absolute inset-0 origin-left scale-x-0 bg-brand transition-transform duration-300 group-hover:scale-x-100"
      />
    </span>
  );
}

export function ServiceVisual({ kind }: { kind: ServiceKey }) {
  return (
    <div aria-hidden="true" className="diagram-grid flex h-40 items-center justify-center overflow-hidden border-b border-line bg-mist/50 px-6">
      {kind === "automation" && (
        <div className="flex w-full max-w-[300px] items-center">
          <Chip i={0}>Форма</Chip>
          <Link_ i={1} />
          <Chip i={2} accent>CRM</Chip>
          <Link_ i={3} />
          <Chip i={4}>Менеджер</Chip>
        </div>
      )}

      {kind === "ai" && (
        <div className="flex w-full max-w-[280px] flex-col gap-2">
          <span className="self-end rounded-[6px] bg-ink px-3 py-2 text-[12px] leading-none text-white">Чи є розмір M?</span>
          <span className="self-start rounded-[6px] border border-line bg-white px-3 py-2 text-[12px] leading-none text-ink">
            Так, 3 шт. Оформити замовлення?
          </span>
          <span
            style={step(2)}
            className="self-start pl-1 font-mono text-[10.5px] text-muted transition-colors duration-300 group-hover:text-brand"
          >
            ↳ дані зі складу
          </span>
        </div>
      )}

      {kind === "ecommerce" && (
        <ol className="flex w-full max-w-[240px] flex-col gap-2.5">
          {["Оплату отримано", "ТТН створено", "Клієнта сповіщено"].map((t, i) => (
            <li key={t} className="flex items-center gap-3 font-mono text-[11.5px] text-ink">
              <span
                style={step(i)}
                className="flex size-4 items-center justify-center rounded-full border border-line bg-white text-[9px] text-transparent transition-colors duration-300 group-hover:border-brand group-hover:bg-brand group-hover:text-white"
              >
                ✓
              </span>
              {t}
            </li>
          ))}
        </ol>
      )}

      {kind === "development" && (
        <div className="flex w-full max-w-[260px] flex-col items-stretch">
          {["Інтерфейс", "API", "База даних"].map((t, i) => (
            <div key={t} className="flex flex-col items-center">
              {i > 0 && (
                <span className="relative h-3 w-px bg-line">
                  <span style={step(i)} className="absolute inset-0 origin-top scale-y-0 bg-brand transition-transform duration-300 group-hover:scale-y-100" />
                </span>
              )}
              <span
                style={{ ...step(i), marginInline: `${i * 14}px` }}
                className="self-stretch rounded-[4px] border border-line bg-white px-3 py-1.5 text-center font-mono text-[11px] text-muted transition-colors duration-300 group-hover:border-ink group-hover:text-ink"
              >
                {t}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
