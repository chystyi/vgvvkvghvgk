import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

/** A page section with a hairline top rule, mono index and editorial heading. */
export function Section({
  id,
  index,
  label,
  title,
  lead,
  aside,
  children,
  className = "",
  tone = "white",
}: {
  id?: string;
  index?: string;
  label?: string;
  title?: ReactNode;
  lead?: ReactNode;
  aside?: ReactNode;
  children?: ReactNode;
  className?: string;
  tone?: "white" | "mist";
}) {
  return (
    <section id={id} className={`border-t border-line ${tone === "mist" ? "bg-mist" : "bg-white"} ${className}`}>
      <div className="frame py-20 md:py-28">
        {(title || label) && (
          <Reveal className="mb-12 grid gap-6 md:mb-16 md:grid-cols-12">
            <div className="md:col-span-3">
              {label && (
                <p className="label pt-2">
                  {index && <span className="text-brand">{index}</span>}
                  {index && <span className="mx-2 text-line">/</span>}
                  {label}
                </p>
              )}
            </div>
            <div className="md:col-span-9">
              {title && <h2 className="text-h2 font-semibold">{title}</h2>}
              {(lead || aside) && (
                <div className="mt-5 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                  {lead && <p className="max-w-[640px] text-lead text-muted">{lead}</p>}
                  {aside && <div className="shrink-0">{aside}</div>}
                </div>
              )}
            </div>
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}
