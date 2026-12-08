import type { ReactNode } from "react";

export function SectionTitle({ eyebrow, title, desc, action }: { eyebrow: string; title: string; desc?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-sm font-bold text-primary">{eyebrow}</p>
        <h2 className="mt-1.5 text-2xl font-extrabold leading-snug md:text-4xl">{title}</h2>
        {desc && <p className="mt-2 max-w-xl text-sm leading-7 text-muted-foreground md:text-base">{desc}</p>}
      </div>
      {action}
    </div>
  );
}

export function DemoTag({ className = "" }: { className?: string }) {
  return <span className={`inline-flex items-center rounded-full border border-dashed border-primary/50 px-2.5 py-0.5 text-[11px] font-medium text-primary ${className}`}>بيانات تجريبية</span>;
}
