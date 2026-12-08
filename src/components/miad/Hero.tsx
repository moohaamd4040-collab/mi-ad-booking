import { useState, type FormEvent } from "react";
import { Search } from "lucide-react";

export function Hero({ onSearch }: { onSearch: (q: string) => void }) {
  const [q, setQ] = useState("");
  const submit = (e: FormEvent) => {
    e.preventDefault();
    onSearch(q);
    document.getElementById("trainers")?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <section id="home" className="hero-glow relative px-4 pb-16 pt-14 md:pb-24 md:pt-24">
      <div className="mx-auto max-w-3xl text-center">
        <span className="inline-block rounded-full border border-primary/40 bg-gold-soft px-4 py-1 text-xs font-medium text-primary">
          أكثر من ٥٠٠ مدرب معتمد · بيانات تجريبية
        </span>
        <h1 className="mt-6 text-4xl font-extrabold leading-tight md:text-6xl">
          احجز جلستك التدريبية <span className="text-primary">بسهولة</span>
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">
          منصتك الموحدة لحجز الجلسات الفردية والجماعية مع نخبة المدربين والمراكز المعتمدة في السعودية والخليج، مع تأكيد فوري عبر واتساب.
        </p>
        <form onSubmit={submit} role="search" className="mx-auto mt-9 flex max-w-2xl flex-col gap-2 rounded-2xl border border-primary/30 bg-card p-2 shadow-gold sm:flex-row">
          <label className="relative flex-1">
            <span className="sr-only">ابحث باسم المدرب أو التخصص أو المدينة</span>
            <Search className="pointer-events-none absolute right-3 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
            <input value={q} onChange={(e) => { setQ(e.target.value); onSearch(e.target.value); }} placeholder="اسم المدرب، التخصص، أو المدينة" className="field border-transparent bg-transparent pr-10" />
          </label>
          <button type="submit" className="btn-gold px-8 py-3">ابحث الآن</button>
        </form>
      </div>
    </section>
  );
}
