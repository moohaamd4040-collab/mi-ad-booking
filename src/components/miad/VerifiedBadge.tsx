import { useId } from "react";
import { BadgeCheck } from "lucide-react";

export function VerifiedBadge() {
  const tipId = useId();
  return (
    <span className="group relative inline-flex">
      <button type="button" aria-describedby={tipId} className="inline-flex min-h-8 items-center gap-1 rounded-full border border-primary/50 bg-background/90 px-2.5 py-1 text-[11px] font-bold text-primary backdrop-blur focus-visible:outline-2 focus-visible:outline-ring">
        <BadgeCheck className="size-3.5 shrink-0" /> مدرب موثّق <span className="font-normal text-muted-foreground">· تجريبي</span>
      </button>
      <span id={tipId} role="tooltip" className="pointer-events-none absolute left-0 top-full z-20 mt-2 w-56 rounded-lg border border-border bg-popover p-3 text-xs leading-6 text-muted-foreground opacity-0 shadow-gold transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">
        في المنصة الفعلية تعني الشارة مراجعة هوية المدرب ومؤهلاته. هنا شارة عرض تجريبية فقط ولا تمثل أي توثيق حقيقي.
      </span>
    </span>
  );
}
