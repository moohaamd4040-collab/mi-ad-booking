import { Search, CalendarCheck, CircleCheckBig } from "lucide-react";
import { SectionTitle } from "./Section";

const steps = [
  { icon: Search, number: "01", title: "اكتشف", text: "اختر المدرب أو التخصص المناسب لك." },
  { icon: CalendarCheck, number: "02", title: "احجز", text: "حدد الموعد وراجع تفاصيل السعر والعربون." },
  { icon: CircleCheckBig, number: "03", title: "أكد", text: "استلم ملخص حجزك واستعد لجلسة مميزة." },
];

export function HowItWorks() {
  return (
    <section id="how" className="bg-surface px-4 py-16 md:py-20">
      <div className="mx-auto max-w-5xl">
        <SectionTitle eyebrow="كيف تعمل المنصة" title="ثلاث خطوات لحجزك" desc="من البحث إلى ملخص الموعد، بتجربة واضحة وقصيرة." />
        <ol className="relative mt-12 grid gap-8 md:grid-cols-3 md:gap-6">
          <div aria-hidden className="absolute bottom-7 right-7 top-7 w-px bg-primary/25 md:bottom-auto md:left-[16%] md:right-[16%] md:top-7 md:h-px md:w-auto" />
          {steps.map((s) => (
            <li key={s.number} className="relative flex gap-5 md:flex-col md:items-center md:text-center">
              <span className="relative z-10 grid size-14 shrink-0 place-items-center rounded-full border border-primary bg-background text-primary">
                <s.icon className="size-6" />
                <span dir="ltr" className="absolute -left-2 -top-2 grid size-7 place-items-center rounded-full bg-primary text-[11px] font-bold text-primary-foreground">{s.number}</span>
              </span>
              <div className="min-w-0 pt-1 md:pt-0">
                <h3 className="text-xl font-bold">{s.title}</h3>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
