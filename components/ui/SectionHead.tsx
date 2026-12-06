import type { ReactNode } from "react";

/** Section heading row: one headline, optionally a quiet link on the right. */
export function SectionHead({ title, aside, id, className = "" }: { title: ReactNode; aside?: ReactNode; id?: string; className?: string }) {
  return (
    <div className={`frame flex flex-wrap items-end justify-between gap-x-10 gap-y-5 pt-20 pb-10 md:pt-28 md:pb-14 ${className}`}>
      <h2 id={id} className="max-w-[760px] text-h2 font-semibold">
        {title}
      </h2>
      {aside}
    </div>
  );
}
