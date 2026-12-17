import { useRouter } from "@tanstack/react-router";
import { MapPin, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ExternalCatalog } from "@/lib/external-catalog";
import type { Filters } from "@/lib/booking";
import { SectionTitle } from "./Section";
import { SmartFilters } from "./SmartFilters";
import { categories } from "./data";

export function ExternalTrainers({ catalog, filters, onChange, onReset }: {
  catalog: ExternalCatalog; filters: Filters; onChange: (patch: Partial<Filters>) => void; onReset: () => void;
}) {
  const router = useRouter();
  const list = catalog.trainers.filter((trainer) => {
    const services = catalog.services.filter((service) => service.trainer_id === trainer.id);
    const category = categories.find((item) => item.id === trainer.category || item.title === trainer.category);
    return (!filters.query || [trainer.name_ar, trainer.category, trainer.city_ar ?? "", ...services.map((service) => service.name_ar)].some((value) => value.includes(filters.query.trim())))
      && (!filters.city || trainer.city_ar === filters.city)
      && (!filters.category || category?.id === filters.category)
      && (!filters.minRating || (trainer.rating !== null && trainer.rating >= filters.minRating))
      && (!filters.maxPrice || services.some((service) => service.price_halalas <= (filters.maxPrice ?? 0) * 100))
      && (!filters.mode || services.some((service) => service.mode === filters.mode));
  });
  return <section id="trainers" className="px-4 py-16 md:py-20"><div className="mx-auto max-w-6xl">
    <SectionTitle eyebrow="المدربون والخدمات" title="اختر جلستك القادمة" />
    <SmartFilters filters={filters} resultCount={list.length} onChange={onChange} onReset={onReset} citiesList={[...new Set(catalog.trainers.flatMap((trainer) => trainer.city_ar ? [trainer.city_ar] : []))]} live />
    {catalog.error ? <div role="alert" className="mt-8 border-y border-border py-8 text-center"><p>{catalog.error}</p><Button variant="outline" className="mt-4" onClick={() => { router.invalidate().catch(() => undefined); }}>إعادة المحاولة</Button></div>
      : list.length === 0 ? <div role="status" className="mt-8 border-y border-border py-10 text-center"><p className="font-bold">لا توجد بيانات متاحة للعرض حالياً</p><p className="mt-2 text-sm text-muted-foreground">لم تصل سجلات مدربين مطابقة. قد تكون البيانات غير مضافة أو غير متاحة للعرض العام.</p></div>
      : <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{list.map((trainer) => <article key={trainer.id} className="card-lux overflow-hidden">
        {trainer.image_url ? <img src={trainer.image_url} alt={trainer.name_ar} className="aspect-[16/10] w-full object-cover" /> : <div className="grid aspect-[16/10] place-items-center bg-surface"><UserRound className="size-16 text-muted-foreground" /></div>}
        <div className="p-5"><h3 className="text-xl font-bold">{trainer.name_ar}</h3><p className="mt-1 text-primary">{trainer.category}</p>{trainer.city_ar && <p className="mt-2 flex items-center gap-1 text-sm text-muted-foreground"><MapPin className="size-4" />{trainer.city_ar}</p>}
          <ul className="mt-4 divide-y divide-border">{catalog.services.filter((service) => service.trainer_id === trainer.id).map((service) => <li key={service.id} className="py-3"><p className="font-medium">{service.name_ar}</p><p className="mt-1 text-sm text-muted-foreground">{service.duration_minutes} دقيقة · {service.price_halalas / 100} ر.س</p></li>)}</ul>
          <Button disabled className="mt-4 w-full">الحجز قيد التهيئة</Button>
        </div></article>)}</div>}
    <p className="mt-5 text-center text-xs leading-6 text-muted-foreground">لا يتم تأكيد أي حجز قبل نجاح حفظه. الدفع غير مفعّل حالياً.</p>
  </div></section>;
}