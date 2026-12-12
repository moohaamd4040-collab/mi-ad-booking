import type { FormEvent } from "react";
import { Search, MapPin, MonitorSmartphone } from "lucide-react";
import { categories, cities, type SessionMode } from "./data";
import type { Filters } from "@/lib/booking";

type Props = { filters: Filters; onChange: (p: Partial<Filters>) => void };

function go() {
  document.getElementById("trainers")?.scrollIntoView({ behavior: "smooth" });
}

function submit(e: FormEvent) {
  e.preventDefault();
  go();
}

export function Hero({ filters, onChange }: Props) {
  return (
    <section id="home" className="hero-glow relative px-4 pb-14 pt-12 md:pb-20 md:pt-20">
      <div className="mx-auto max-w-4xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-gold-soft px-4 py-1.5 text-xs font-medium text-primary">
          <span className="size-1.5 rounded-full bg-primary" /> منصة حجز الجلسات في السعودية والخليج
        </span>
        <h1 className="mt-6 text-[2.1rem] font-extrabold leading-[1.3] md:text-6xl md:leading-[1.25]">
          موعدك المناسب، <span className="text-primary">مع الشخص المناسب.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">
          اكتشف نخبة المدربين والاستشاريين في السعودية والخليج، واختر جلستك القادمة بسهولة ووضوح.
        </p>
        <form onSubmit={submit} role="search" className="mx-auto mt-8 grid gap-2 rounded-2xl border border-primary/25 bg-card p-2 text-right shadow-gold md:grid-cols-[1.6fr_1fr_1fr_auto]">
          <label className="relative">
            <span className="sr-only">اسم المدرب أو التخصص</span>
            <Search className="pointer-events-none absolute right-3 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
            <input value={filters.query} onChange={(e) => onChange({ query: e.target.value })} placeholder="اسم المدرب أو التخصص" className="field border-transparent bg-surface pr-10" />
          </label>
          <label className="relative">
            <span className="sr-only">المدينة</span>
            <MapPin className="pointer-events-none absolute right-3 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
            <select value={filters.city} onChange={(e) => onChange({ city: e.target.value })} className="field appearance-none border-transparent bg-surface pr-10">
              <option value="">كل المدن</option>
              {cities.map((c) => <option key={c}>{c}</option>)}
            </select>
          </label>
          <label className="relative">
            <span className="sr-only">نوع الجلسة</span>
            <MonitorSmartphone className="pointer-events-none absolute right-3 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
            <select value={filters.mode ?? ""} onChange={(e) => onChange({ mode: toMode(e.target.value) })} className="field appearance-none border-transparent bg-surface pr-10">
              <option value="">حضوري أو عن بُعد</option>
              <option value="in-person">حضوري</option>
              <option value="online">عن بُعد</option>
            </select>
          </label>
          <button type="submit" className="btn-gold px-7 py-3 text-base">اكتشف المواعيد</button>
        </form>
        <div className="mx-auto mt-5 flex max-w-3xl flex-wrap justify-center gap-2">
          {categories.map((c) => (
            <button key={c.id} type="button" aria-pressed={filters.category === c.id} className="chip"
              onClick={() => { onChange({ category: filters.category === c.id ? null : c.id }); go(); }}>
              {c.title}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function toMode(v: string): SessionMode | null {
  return v === "online" || v === "in-person" ? v : null;
}
