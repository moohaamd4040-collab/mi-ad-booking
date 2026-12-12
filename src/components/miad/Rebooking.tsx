import { CalendarClock, RotateCcw, Video } from "lucide-react";
import { pastBooking, trainers, type Trainer } from "./data";
import { DemoTag } from "./Section";

export function Rebooking({ onRebook }: { onRebook: (trainer: Trainer) => void }) {
  const trainer = trainers.find((t) => t.id === pastBooking.trainerId);
  if (!trainer) return null;
  return (
    <section className="px-4 py-16 md:py-20" aria-labelledby="rebook-title">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl border border-primary/30 bg-surface p-6 md:p-10">
        <div className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
          <div className="min-w-0">
            <DemoTag />
            <h2 id="rebook-title" className="mt-4 text-2xl font-extrabold md:text-3xl">احجز جلستك السابقة مرة أخرى</h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground">اختصار للحجز المتكرر: استرجع المدرب والخدمة، ثم اختر موعداً جديداً.</p>
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-sm">
              <span className="font-bold text-primary">{trainer.name}</span>
              <span>{pastBooking.service}</span>
              <span className="inline-flex items-center gap-1.5 text-muted-foreground"><CalendarClock className="size-4" />{pastBooking.date}</span>
              <span className="inline-flex items-center gap-1.5 text-muted-foreground"><Video className="size-4" />عن بُعد</span>
            </div>
          </div>
          <button type="button" onClick={() => onRebook(trainer)} className="btn-gold w-full px-6 py-3 md:w-auto"><RotateCcw className="size-4" />إعادة الحجز التجريبي</button>
        </div>
      </div>
    </section>
  );
}
