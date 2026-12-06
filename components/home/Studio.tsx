import { MARK } from "@/lib/mark";
import { founder } from "@/lib/site";
import { ReviewNote } from "@/components/ui/ReviewNote";

const points = [
  { title: "Що будуємо", text: "Автоматизації та інтеграції, AI-асистентів, вебзастосунки й внутрішні системи." },
  { title: "Під ваші процеси", text: "Працюємо з сервісами, які у вас уже є, і змінюємо лише те, що справді заважає." },
  { title: "Впровадження під ключ", text: "Розробка, інтеграція з вашими системами, тестування й запуск — на нашому боці." },
  { title: "Підтримка після запуску", text: "Стежимо за роботою системи й допрацьовуємо її, коли змінюються ваші процеси." },
];

/** About RTP: what we build and how. No invented history, team or numbers. */
export function Studio() {
  return (
    <section id="studiia" aria-labelledby="studio-title" className="scroll-mt-16 border-b border-line">
      <div className="wrap grid gap-12 py-14 md:py-28 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 id="studio-title" className="text-h2 font-medium">
            Будуємо навколо ваших задач
          </h2>
          <p className="mt-5 max-w-[440px] text-lead text-muted">
            RTP — незалежна студія автоматизації та розробки. Спершу розбираємося, як працює ваш бізнес, і лише потім
            пропонуємо рішення.
          </p>
          <Construction />
          {!founder && <ReviewNote>Блок про засновника/команду порожній — додайте дані в lib/site.ts → founder.</ReviewNote>}
        </div>
        <ul className="grid self-start border-t border-l border-line sm:grid-cols-2 lg:col-span-7">
          {points.map((p, i) => (
            <li key={p.title} className="border-r border-b border-line p-6 sm:p-8">
              <span className="font-mono text-[12px] text-muted">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-6 text-[20px] leading-tight font-medium tracking-[-0.025em]">{p.title}</h3>
              <p className="mt-2 text-[15px] leading-[1.6] text-muted">{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** The mark's construction drawing: radius, gap and the square that left the circle. */
function Construction() {
  const k = 7;
  const cx = MARK.cx * k;
  const cy = MARK.cy * k;
  const r = MARK.r * k;
  const g = MARK.gap * k;
  const sq = { x: cx + g, y: cy - g - r, s: r };
  const pad = 24;
  return (
    <svg viewBox={`${-pad} ${-pad} ${32 * k + pad * 2} ${32 * k + pad * 2}`} className="mt-12 hidden w-full max-w-[320px] lg:block" aria-hidden="true" fill="none">
      <path d={`M${cx - r - 16} ${cy}H${sq.x + r + 16}M${cx} ${sq.y - 16}V${cy + r + 16}`} stroke="var(--color-line)" strokeWidth="1" />
      <circle cx={cx} cy={cy} r={r} stroke="var(--color-muted)" strokeOpacity="0.5" strokeDasharray="3 4" />
      <path d={`M${cx} ${cy}V${cy - r}A${r} ${r} 0 1 0 ${cx + r} ${cy}Z`} fill="var(--color-surface)" stroke="var(--color-fg)" strokeWidth="1.25" />
      <rect x={sq.x} y={sq.y} width={sq.s} height={sq.s} fill="var(--color-brand)" stroke="var(--color-fg)" strokeWidth="1.25" />
      {/* radius */}
      <path d={`M${cx} ${cy}L${cx - r * 0.707} ${cy + r * 0.707}`} stroke="var(--color-muted)" strokeWidth="1" />
      <text x={cx - r * 0.42} y={cy + r * 0.3} fill="var(--color-muted)" fontSize="11" fontFamily="var(--font-geist-mono)">r</text>
      {/* gap */}
      <path d={`M${cx} ${cy - r - 10}H${sq.x}`} stroke="var(--color-muted)" strokeWidth="1" />
      <text x={cx + 2} y={cy - r - 14} fill="var(--color-muted)" fontSize="11" fontFamily="var(--font-geist-mono)">g</text>
      {/* square side = r */}
      <path d={`M${sq.x + sq.s + 10} ${sq.y}V${sq.y + sq.s}`} stroke="var(--color-muted)" strokeWidth="1" />
      <text x={sq.x + sq.s + 14} y={sq.y + sq.s / 2 + 4} fill="var(--color-muted)" fontSize="11" fontFamily="var(--font-geist-mono)">r</text>
    </svg>
  );
}
