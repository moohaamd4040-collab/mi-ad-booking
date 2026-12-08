import { MapPin, Star, SearchX } from "lucide-react";
import { categories, type CategoryId, type Trainer } from "./data";
import { SectionTitle } from "./Categories";

type Props = { list: Trainer[]; query: string; category: CategoryId | null; onBook: (t: Trainer) => void; onReset: () => void };

export function Trainers({ list, query, category, onBook, onReset }: Props) {
  const catTitle = categories.find((c) => c.id === category)?.title;
  const filtered = Boolean(query.trim() || category);
  return (
    <section id="trainers" className="px-4 py-16">
      <div className="mx-auto max-w-6xl">
        <SectionTitle eyebrow="المدربون" title="نخبة المدربين المميزين" />
        {filtered && (
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-sm text-muted-foreground">
            <span>النتائج:</span>
            {catTitle && <span className="rounded-full border border-primary/40 px-3 py-1 text-primary">{catTitle}</span>}
            {query.trim() && <span className="rounded-full border border-primary/40 px-3 py-1 text-primary">«{query.trim()}»</span>}
            <button type="button" onClick={onReset} className="underline-offset-4 hover:text-primary hover:underline">مسح الفلاتر</button>
          </div>
        )}
        {list.length === 0 ? (
          <div className="mx-auto mt-10 max-w-md rounded-2xl border border-dashed border-primary/40 bg-card p-10 text-center">
            <SearchX className="mx-auto size-10 text-primary" />
            <h3 className="mt-4 text-lg font-bold">لا يوجد مدربون مطابقون</h3>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">جرّب البحث باسم مدرب آخر أو مدينة مختلفة مثل الرياض أو جدة، أو اختر تخصصاً آخر.</p>
            <button type="button" onClick={onReset} className="btn-ghost mt-6">عرض جميع المدربين</button>
          </div>
        ) : (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {list.map((t) => (
              <article key={t.id} className="card-lux group overflow-hidden">
                <div className="aspect-[4/5] overflow-hidden">
                  <img src={t.image} alt={`صورة المدرب ${t.name}`} loading="lazy" width={768} height={960} className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-lg font-bold">{t.name}</h3>
                    <span className="flex items-center gap-1 text-sm font-bold text-primary"><Star className="size-4 fill-current" />{t.rating}</span>
                  </div>
                  <p className="mt-1 text-sm text-primary/90">{t.specialty}</p>
                  <p className="mt-2 flex items-center gap-1 text-sm text-muted-foreground"><MapPin className="size-4" />{t.city} · {t.reviews} تقييم</p>
                  <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                    <p><span className="text-xl font-extrabold">{t.price}</span> <span className="text-xs text-muted-foreground">ر.س / جلسة</span></p>
                    <button type="button" onClick={() => onBook(t)} className="btn-gold px-4 py-2">احجز موعداً</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
        <p className="mt-6 text-center text-xs text-muted-foreground">* جميع الأسماء والأسعار والتقييمات بيانات تجريبية للعرض فقط.</p>
      </div>
    </section>
  );
}
