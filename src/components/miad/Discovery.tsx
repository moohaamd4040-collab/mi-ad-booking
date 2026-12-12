import { Clock, Star, Video, MapPinned, BadgeCheck, ArrowLeft, type LucideIcon } from "lucide-react";
import { trainers } from "./data";
import { emptyFilters, type Filters } from "@/lib/booking";
import { SectionTitle } from "./Section";

type Item = { icon: LucideIcon; title: string; note: string; set: Partial<Filters>; count: number };

const items: Item[] = [
  { icon: Clock, title: "أقرب المواعيد المتاحة اليوم", note: "مرتبة حسب الأقرب", set: { soonest: true }, count: trainers.filter((t) => t.nextDay === 0).length },
  { icon: Star, title: "المدربون الأعلى تقييماً", note: "تقييم 4.8 فأعلى", set: { minRating: 4.8 }, count: trainers.filter((t) => t.rating >= 4.8).length },
  { icon: Video, title: "جلسات عن بُعد", note: "من أي مكان", set: { mode: "online" }, count: trainers.filter((t) => t.modes.includes("online")).length },
  { icon: MapPinned, title: "جلسات حضورية", note: "في مدينتك", set: { mode: "in-person" }, count: trainers.filter((t) => t.modes.includes("in-person")).length },
  { icon: BadgeCheck, title: "المدربون الموثقون", note: "شارة تجريبية", set: { verifiedOnly: true }, count: trainers.filter((t) => t.verifiedDemo).length },
];

export function Discovery({ onPick }: { onPick: (f: Filters) => void }) {
  const pick = (set: Partial<Filters>) => { onPick({ ...emptyFilters, ...set }); document.getElementById("trainers")?.scrollIntoView({ behavior: "smooth" }); };
  return (
    <section className="px-4 py-12 md:py-16">
      <div className="mx-auto max-w-6xl">
        <SectionTitle eyebrow="اكتشاف ذكي" title="اعثر على موعدك القادم"
          action={<button type="button" onClick={() => pick({})} className="btn-ghost self-start">عرض الكل <ArrowLeft className="size-4" /></button>} />
        <div className="-mx-4 mt-8 flex snap-x gap-3 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-5 md:overflow-visible md:px-0">
          {items.map((it) => (
            <button key={it.title} type="button" onClick={() => pick(it.set)} className="card-lux group flex w-[70%] shrink-0 snap-start flex-col gap-4 p-5 text-right sm:w-[42%] md:w-auto">
              <span className="grid size-11 place-items-center rounded-xl bg-gold-soft text-primary"><it.icon className="size-5" /></span>
              <span className="font-bold leading-7">{it.title}</span>
              <span className="mt-auto flex items-center justify-between text-xs text-muted-foreground">
                <span>{it.note}</span><span className="text-primary">{it.count} مدربين</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
