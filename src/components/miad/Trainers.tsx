import { CalendarClock, Clock3, MapPin, MonitorSmartphone, SearchX, Star } from "lucide-react";
import { dayLabel, modeLabel, type Trainer } from "./data";
import { type Filters } from "@/lib/booking";
import { DemoTag, SectionTitle } from "./Section";
import { SmartFilters } from "./SmartFilters";
import { VerifiedBadge } from "./VerifiedBadge";

type Props = {
  list: Trainer[];
  filters: Filters;
  onChange: (patch: Partial<Filters>) => void;
  onBook: (trainer: Trainer, quickSlot?: boolean) => void;
  onReset: () => void;
};

export function Trainers({ list, filters, onChange, onBook, onReset }: Props) {
  return (
    <section id="trainers" className="px-4 py-16 md:py-20">
      <div className="mx-auto max-w-6xl">
        <SectionTitle eyebrow="المدربون" title="نخبة المدربين المميزين" desc="قارن الموعد والسعر والتقييم، ثم اختر الجلسة المناسبة." action={<DemoTag className="self-start sm:self-auto" />} />
        <SmartFilters filters={filters} resultCount={list.length} onChange={onChange} onReset={onReset} />
        {list.length === 0 ? (
          <div className="mx-auto mt-10 max-w-md rounded-2xl border border-dashed border-primary/40 bg-card p-8 text-center md:p-10">
            <SearchX className="mx-auto size-10 text-primary" />
            <h3 className="mt-4 text-lg font-bold">لا يوجد مدربون مطابقون</h3>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">جرّب اسماً أو مدينة مختلفة، أو امسح الفلاتر لعرض جميع المدربين.</p>
            <button type="button" onClick={onReset} className="btn-ghost mt-6">عرض جميع المدربين</button>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {list.map((t) => (
              <article key={t.id} className="card-lux group flex flex-col overflow-hidden">
                <div className="relative aspect-[16/10] overflow-hidden sm:aspect-[4/5]">
                  <img src={t.image} alt={`صورة تجريبية للمدرب ${t.name}`} loading="lazy" width={768} height={960} className="size-full object-cover object-top transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-card to-transparent" />
                  {t.verifiedDemo && <div className="absolute right-3 top-3"><VerifiedBadge /></div>}
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full border border-border bg-background/90 px-2.5 py-1 text-xs text-muted-foreground backdrop-blur"><MonitorSmartphone className="size-3.5 text-primary" />{t.modes.map((m) => modeLabel[m]).join(" · ")}</span>
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-2">
                    <h3 className="min-w-0 truncate text-lg font-bold">{t.name}</h3>
                    <span className="flex shrink-0 items-center gap-1 text-sm font-bold text-primary"><Star className="size-4 fill-current" />{t.rating}</span>
                  </div>
                  <p className="mt-1 text-sm text-primary/90">{t.specialty}</p>
                  <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1"><MapPin className="size-3.5" />{t.city} · {t.reviews} تقييم</span>
                    <span className="inline-flex items-center gap-1"><Clock3 className="size-3.5" />{t.duration} دقيقة</span>
                  </div>
                  <div className="mb-4 mt-4 rounded-xl border border-primary/30 bg-gold-soft p-3">
                    <div className="flex items-start gap-2">
                      <CalendarClock className="mt-0.5 size-4 shrink-0 text-primary" />
                      <div className="min-w-0">
                        <p className="text-xs text-muted-foreground">أقرب موعد {dayLabel(t.nextDay)}</p>
                        <p className="mt-0.5 font-bold text-primary">{t.nextTime}</p>
                      </div>
                      <button type="button" onClick={() => onBook(t, true)} className="mr-auto shrink-0 text-xs font-bold text-primary underline decoration-primary/40 underline-offset-4 hover:text-primary-hover">احجز هذا الموعد</button>
                    </div>
                  </div>
                  <div className="mt-auto flex items-center justify-between gap-3 border-t border-border pt-4">
                    <p className="shrink-0"><span className="text-xl font-extrabold">{t.price}</span> <span className="text-[11px] text-muted-foreground">ر.س / جلسة</span></p>
                    <button type="button" onClick={() => onBook(t)} className="btn-gold px-4 py-2">احجز موعداً</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
        <p className="mt-6 text-center text-xs leading-6 text-muted-foreground">* جميع الأسماء والأسعار والتقييمات والمواعيد وشارات التوثيق بيانات تجريبية للعرض فقط.</p>
      </div>
    </section>
  );
}
