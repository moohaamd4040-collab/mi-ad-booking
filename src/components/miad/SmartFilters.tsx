import { RotateCcw, SlidersHorizontal } from "lucide-react";
import { categories, cities, type CategoryId, type SessionMode } from "./data";
import { isFiltered, type Filters } from "@/lib/booking";

type Props = {
  filters: Filters;
  resultCount: number;
  onChange: (patch: Partial<Filters>) => void;
  onReset: () => void;
  citiesList?: string[];
  live?: boolean;
};

function categoryValue(value: string): CategoryId | null {
  return categories.find((c) => c.id === value)?.id ?? null;
}

function modeValue(value: string): SessionMode | null {
  return value === "online" || value === "in-person" ? value : null;
}

function numberValue(value: string): number | null {
  return value ? Number(value) : null;
}

export function SmartFilters({ filters, resultCount, onChange, onReset, citiesList = cities, live = false }: Props) {
  return (
    <div className="mt-8 rounded-2xl border border-border bg-surface p-4 md:p-5">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
        <h3 className="flex min-w-0 items-center gap-2 font-bold"><SlidersHorizontal className="size-4 shrink-0 text-primary" />تصفية النتائج</h3>
        <p className="shrink-0 text-xs text-muted-foreground" aria-live="polite">{resultCount} نتائج</p>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
        <label className="min-w-0">
          <span className="mb-1.5 block text-xs text-muted-foreground">المدينة</span>
          <select value={filters.city} onChange={(e) => onChange({ city: e.target.value })} className="field bg-background px-3 text-sm">
            <option value="">كل المدن</option>
            {citiesList.map((city) => <option key={city}>{city}</option>)}
          </select>
        </label>
        <label className="min-w-0">
          <span className="mb-1.5 block text-xs text-muted-foreground">التخصص</span>
          <select value={filters.category ?? ""} onChange={(e) => onChange({ category: categoryValue(e.target.value) })} className="field bg-background px-3 text-sm">
            <option value="">كل التخصصات</option>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
          </select>
        </label>
        <label className="min-w-0">
          <span className="mb-1.5 block text-xs text-muted-foreground">نوع الجلسة</span>
          <select value={filters.mode ?? ""} onChange={(e) => onChange({ mode: modeValue(e.target.value) })} className="field bg-background px-3 text-sm">
            <option value="">الكل</option><option value="in-person">حضوري</option><option value="online">عن بُعد</option>
          </select>
        </label>
        <label className="min-w-0">
          <span className="mb-1.5 block text-xs text-muted-foreground">السعر الأقصى</span>
          <select value={filters.maxPrice ?? ""} onChange={(e) => onChange({ maxPrice: numberValue(e.target.value) })} className="field bg-background px-3 text-sm">
            <option value="">أي سعر</option><option value="180">180 ر.س</option><option value="200">200 ر.س</option><option value="220">220 ر.س</option><option value="300">300 ر.س</option>
          </select>
        </label>
        <label className="col-span-2 min-w-0 md:col-span-1">
          <span className="mb-1.5 block text-xs text-muted-foreground">التقييم الأدنى</span>
          <select value={filters.minRating ?? ""} onChange={(e) => onChange({ minRating: numberValue(e.target.value) })} className="field bg-background px-3 text-sm">
            <option value="">أي تقييم</option><option value="4.7">4.7 فأعلى</option><option value="4.8">4.8 فأعلى</option><option value="4.9">4.9 فأعلى</option>
          </select>
        </label>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-border pt-4">
        {!live && <button type="button" aria-pressed={filters.soonest} onClick={() => onChange({ soonest: !filters.soonest })} className="chip">الأقرب موعداً</button>}
        {!live && <button type="button" aria-pressed={filters.verifiedOnly} onClick={() => onChange({ verifiedOnly: !filters.verifiedOnly })} className="chip">شارة التوثيق التجريبية</button>}
        {isFiltered(filters) && <button type="button" onClick={onReset} className="mr-auto inline-flex min-h-10 items-center gap-1.5 px-2 text-sm text-muted-foreground hover:text-primary"><RotateCcw className="size-4" />مسح الفلاتر</button>}
      </div>
    </div>
  );
}
