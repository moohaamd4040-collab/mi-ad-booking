import { CalendarCheck, ShieldCheck, MessageCircle } from "lucide-react";
import { SectionTitle } from "./Section";

const steps = [
  { icon: CalendarCheck, title: "اختر المدرب والموعد المناسب", text: "تصفّح الملفات والتقييمات واختر الوقت الذي يناسبك." },
  { icon: ShieldCheck, title: "ادفع العربون بأمان", text: "ادفع جزءاً من قيمة الجلسة لتثبيت موعدك." },
  { icon: MessageCircle, title: "استلم تأكيد حجزك على واتساب", text: "تصلك تفاصيل الحجز والتذكير مباشرة على جوالك." },
];

export function HowItWorks() {
  return (
    <section id="how" className="px-4 py-16">
      <div className="mx-auto max-w-5xl">
        <SectionTitle eyebrow="كيف يعمل مَوْعِدي" title="ثلاث خطوات لحجزك" />
        <ol className="relative mt-12 grid gap-10 md:grid-cols-3 md:gap-6">
          <div aria-hidden className="absolute right-7 top-7 bottom-7 w-px bg-primary/30 md:inset-x-[16%] md:bottom-auto md:right-[16%] md:h-px md:w-auto" />
          {steps.map((s, i) => (
            <li key={s.title} className="relative flex gap-5 md:flex-col md:items-center md:text-center">
              <span className="relative z-10 grid size-14 shrink-0 place-items-center rounded-full border border-primary bg-background text-primary">
                <s.icon className="size-6" />
                <span className="absolute -top-1 -left-1 grid size-6 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground">{i + 1}</span>
              </span>
              <div>
                <h3 className="text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
