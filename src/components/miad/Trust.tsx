import { BadgeDollarSign, CalendarX2, FileText, MousePointerClick, MonitorSmartphone } from "lucide-react";
import { SectionTitle } from "./Section";

const points = [
  { icon: BadgeDollarSign, title: "سعر واضح", text: "اعرف السعر الكامل والعربون قبل تأكيد الحجز." },
  { icon: CalendarX2, title: "سياسة مفهومة", text: "راجع شروط الإلغاء والاسترداد ضمن ملخص الموعد." },
  { icon: FileText, title: "ملفات منظمة", text: "التخصص والمدينة والتقييم والموعد في مكان واحد." },
  { icon: MousePointerClick, title: "حجز بسيط", text: "ثلاث خطوات قصيرة دون صفحات إضافية." },
  { icon: MonitorSmartphone, title: "حضوري وعن بُعد", text: "اختر طريقة الجلسة التي تناسب يومك." },
];

export function Trust() {
  return (
    <section className="px-4 py-16 md:py-20" aria-labelledby="trust-title">
      <div className="mx-auto max-w-6xl">
        <SectionTitle eyebrow="الوضوح أولاً" title="تفاصيل تساعدك على الاختيار" desc="صممنا المعلومات المهمة لتكون ظاهرة قبل الضغط على تأكيد الحجز." />
        <h2 id="trust-title" className="sr-only">الثقة والشفافية</h2>
        <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {points.map((p) => (
            <article key={p.title} className="rounded-2xl border border-border bg-card p-5">
              <p.icon className="size-5 text-primary" />
              <h3 className="mt-4 font-bold">{p.title}</h3>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">{p.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
