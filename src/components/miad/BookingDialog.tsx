import { useState, type FormEvent } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowLeft, ArrowRight, CalendarPlus, Check, CheckCircle2, MapPin, MonitorSmartphone, Share2, X } from "lucide-react";
import { dayLabel, modeLabel, timeSlots, type SessionMode, type Trainer } from "./data";
import { depositBreakdown } from "@/lib/booking";

export type BookingRequest = {
  trainer: Trainer;
  service?: string;
  quickSlot?: boolean;
};

type Step = 1 | 2 | 3;

const steps: { number: Step; label: string }[] = [
  { number: 1, label: "المدرب والخدمة" },
  { number: 2, label: "الموعد المناسب" },
  { number: 3, label: "مراجعة وتأكيد" },
];
const slotHours: Record<string, string> = {
  "10:00 صباحاً": "10:00", "12:00 ظهراً": "12:00", "4:00 مساءً": "16:00",
  "6:30 مساءً": "18:30", "8:00 مساءً": "20:00", "9:30 مساءً": "21:30",
};

function localDate(offset: number) {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

function displayDate(value: string) {
  if (!value) return "";
  return new Intl.DateTimeFormat("ar-SA", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(new Date(`${value}T12:00:00`));
}

export function BookingDialog({ request, onClose }: { request: BookingRequest | null; onClose: () => void }) {
  return (
    <Dialog.Root open={request !== null} onOpenChange={(open) => { if (!open) onClose(); }}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-background/85 backdrop-blur-sm data-[state=open]:animate-in data-[state=open]:fade-in" />
        <Dialog.Content dir="rtl" className="fixed inset-x-0 bottom-0 z-50 max-h-[94vh] overflow-y-auto rounded-t-3xl border border-primary/30 bg-card p-5 shadow-gold data-[state=open]:animate-in data-[state=open]:slide-in-from-bottom-8 sm:inset-auto sm:left-1/2 sm:top-1/2 sm:w-full sm:max-w-xl sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-2xl sm:p-6">
          {request && <BookingForm key={`${request.trainer.id}-${request.service ?? "default"}-${request.quickSlot ? "quick" : "regular"}`} request={request} onClose={onClose} />}
          <Dialog.Close aria-label="إغلاق" className="absolute left-4 top-4 z-10 grid size-9 place-items-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"><X className="size-5" /></Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function BookingForm({ request, onClose }: { request: BookingRequest; onClose: () => void }) {
  const { trainer } = request;
  const [step, setStep] = useState<Step>(request.quickSlot ? 3 : 1);
  const [service, setService] = useState(request.service ?? trainer.services[0] ?? "");
  const [mode, setMode] = useState<SessionMode>(trainer.modes[0] ?? "online");
  const [date, setDate] = useState(request.quickSlot ? localDate(trainer.nextDay) : "");
  const [slot, setSlot] = useState(request.quickSlot ? trainer.nextTime : "");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const [shareStatus, setShareStatus] = useState("");
  const [today] = useState(() => localDate(0));
  const money = depositBreakdown(trainer.price);

  const moveNext = () => {
    if (step === 1) {
      if (!service) return setError("اختر الخدمة للمتابعة.");
      setError(""); setStep(2); return;
    }
    if (step === 2) {
      if (!date || !slot) return setError("اختر التاريخ والوقت للمتابعة.");
      setError(""); setStep(3);
    }
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (step < 3) return moveNext();
    if (!name.trim()) return setError("أدخل الاسم لإكمال الحجز التجريبي.");
    if (!/^05\d{8}$/.test(phone.trim())) return setError("أدخل رقم جوال صحيحاً يبدأ بـ 05 ومكوّن من 10 أرقام.");
    setError(""); setDone(true);
  };

  const back = () => {
    setError("");
    setStep((current) => current === 3 ? 2 : 1);
  };

  const detailsText = `حجز تجريبي في مَوْعِدي: ${service} مع ${trainer.name}، ${displayDate(date)} الساعة ${slot}. السعر ${money.price} ر.س، العربون ${money.deposit} ر.س.`;

  const downloadCalendar = () => {
    const time = slotHours[slot] ?? "12:00";
    const calendar = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//MAWIDI//Demo Booking//AR", "BEGIN:VEVENT", `DTSTART:${date.replaceAll("-", "")}T${time.replace(":", "")}00`, `SUMMARY:موعد تجريبي مع ${trainer.name}`, `DESCRIPTION:${service} — حجز تجريبي غير حقيقي`, `LOCATION:${mode === "online" ? "عن بُعد" : trainer.city}`, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
    const url = URL.createObjectURL(new Blob([calendar], { type: "text/calendar;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url; link.download = "mawidi-demo.ics"; link.click(); URL.revokeObjectURL(url);
    setShareStatus("تم تنزيل ملف تقويم تجريبي.");
  };

  const shareDetails = async () => {
    try {
      if (navigator.share) await navigator.share({ title: "موعدي التجريبي | MAWIDI", text: detailsText });
      else {
        await navigator.clipboard.writeText(detailsText);
        setShareStatus("تم نسخ تفاصيل الموعد التجريبي.");
      }
    } catch (reason) {
      if (reason instanceof DOMException && reason.name === "AbortError") return;
      setShareStatus("تعذرت المشاركة على هذا المتصفح. يمكنك استخدام زر التقويم بدلاً منها.");
    }
  };

  const goHome = () => {
    onClose();
    document.getElementById("home")?.scrollIntoView({ behavior: "smooth" });
  };

  if (done) {
    return (
      <div className="py-3 text-center">
        <CheckCircle2 className="mx-auto size-14 text-primary" />
        <Dialog.Title className="mt-4 text-2xl font-extrabold">اكتمل الحجز التجريبي</Dialog.Title>
        <Dialog.Description className="mt-2 text-sm leading-7 text-muted-foreground">هذا ملخص للنموذج فقط، وليس حجزاً حقيقياً أو تأكيداً من المدرب.</Dialog.Description>
        <dl className="mt-6 space-y-3 rounded-2xl border border-border bg-surface p-4 text-right text-sm">
          <SummaryRow label="المدرب" value={trainer.name} />
          <SummaryRow label="الخدمة" value={service} />
          <SummaryRow label="التاريخ" value={displayDate(date)} />
          <SummaryRow label="الوقت" value={slot} />
          <SummaryRow label="طريقة الجلسة" value={mode === "online" ? "عن بُعد" : `حضوري · ${trainer.city}`} />
          <div className="border-t border-border pt-3"><SummaryRow label="السعر الكامل" value={`${money.price} ر.س`} /></div>
          <SummaryRow label="العربون التجريبي" value={`${money.deposit} ر.س`} />
          <SummaryRow label="المبلغ المتبقي" value={`${money.remaining} ر.س`} />
        </dl>
        <p className="mt-4 text-xs leading-6 text-muted-foreground">لم يتم دفع أي مبلغ، أو حفظ بياناتك، أو إرسال رسالة واتساب.</p>
        <div className="mt-6 grid gap-2 sm:grid-cols-2">
          <button type="button" onClick={downloadCalendar} className="btn-ghost"><CalendarPlus className="size-4" />إضافة إلى التقويم</button>
          <button type="button" onClick={() => { void shareDetails(); }} className="btn-ghost"><Share2 className="size-4" />مشاركة تفاصيل الموعد</button>
        </div>
        {shareStatus && <p role="status" className="mt-3 text-xs text-primary">{shareStatus}</p>}
        <button type="button" onClick={goHome} className="btn-gold mt-3 w-full">العودة للرئيسية</button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate>
      <Dialog.Title className="pl-8 text-xl font-extrabold">حجز موعد مع {trainer.name}</Dialog.Title>
      <Dialog.Description className="mt-1 text-sm text-muted-foreground">{trainer.specialty} · بيانات وحجز تجريبيان</Dialog.Description>
      <ol aria-label="مراحل الحجز" className="mt-6 grid grid-cols-3 gap-2">
        {steps.map(({ number, label }) => <li key={label} aria-current={step === number ? "step" : undefined} className={`border-t-2 pt-2 text-center text-[11px] sm:text-xs ${step >= number ? "border-primary text-primary" : "border-border text-muted-foreground"}`}><span className="ml-1 font-bold">0{number}</span>{label}</li>)}
      </ol>

      <div className="mt-6 min-h-[22rem]">
        {step === 1 && <section aria-labelledby="booking-step-1">
          <h2 id="booking-step-1" className="text-lg font-bold">اختر المدرب والخدمة</h2>
          <div className="mt-4 flex items-center gap-3 rounded-xl border border-border bg-surface p-3">
            <img src={trainer.image} alt="" className="size-14 shrink-0 rounded-xl object-cover object-top" />
            <div className="min-w-0"><p className="truncate font-bold">{trainer.name}</p><p className="text-xs text-muted-foreground">{trainer.city} · {trainer.duration} دقيقة</p></div>
            <p className="mr-auto shrink-0 font-extrabold text-primary">{trainer.price} <span className="text-xs font-normal">ر.س</span></p>
          </div>
          <label className="mt-5 block"><span className="mb-1.5 block text-sm font-medium">الخدمة</span><select value={service} onChange={(e) => setService(e.target.value)} className="field">{trainer.services.map((item) => <option key={item}>{item}</option>)}</select></label>
          <fieldset className="mt-5"><legend className="mb-2 text-sm font-medium">نوع الجلسة</legend><div className="grid grid-cols-2 gap-2">{trainer.modes.map((item) => <button key={item} type="button" aria-pressed={mode === item} onClick={() => setMode(item)} className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border px-3 text-sm ${mode === item ? "border-primary bg-gold-soft text-primary" : "border-input hover:border-primary"}`}>{item === "online" ? <MonitorSmartphone className="size-4" /> : <MapPin className="size-4" />}{modeLabel[item]}</button>)}</div></fieldset>
        </section>}

        {step === 2 && <section aria-labelledby="booking-step-2">
          <h2 id="booking-step-2" className="text-lg font-bold">اختر الموعد المناسب</h2>
          <p className="mt-1 text-sm text-muted-foreground">المواعيد المعروضة افتراضية للعرض فقط.</p>
          <label className="mt-5 block"><span className="mb-1.5 block text-sm font-medium">التاريخ</span><input type="date" min={today} value={date} onChange={(e) => { setDate(e.target.value); setError(""); }} className="field" /></label>
          <fieldset className="mt-5"><legend className="mb-2 text-sm font-medium">الأوقات المتاحة (تجريبية)</legend><div className="grid grid-cols-2 gap-2 sm:grid-cols-3">{timeSlots.map((time) => <button key={time} type="button" aria-pressed={slot === time} onClick={() => { setSlot(time); setError(""); }} className={`min-h-11 rounded-lg border px-2 py-2 text-sm transition-colors ${slot === time ? "border-primary bg-primary text-primary-foreground" : "border-input hover:border-primary/60 hover:text-primary"}`}>{time}</button>)}</div></fieldset>
          {request.quickSlot && <p className="mt-4 rounded-lg bg-gold-soft p-3 text-xs leading-6 text-primary">تم تحديد أقرب موعد {dayLabel(trainer.nextDay)} مسبقاً. يمكنك تغييره قبل المتابعة.</p>}
        </section>}

        {step === 3 && <section aria-labelledby="booking-step-3">
          <h2 id="booking-step-3" className="text-lg font-bold">راجع وأكد الحجز</h2>
          <dl className="mt-4 space-y-2 rounded-xl border border-border bg-surface p-4 text-sm">
            <SummaryRow label="الخدمة" value={service} />
            <SummaryRow label="الموعد" value={`${displayDate(date)} · ${slot}`} />
            <SummaryRow label="الجلسة" value={mode === "online" ? "عن بُعد" : `حضوري · ${trainer.city}`} />
            <div className="border-t border-border pt-2"><SummaryRow label="السعر الكامل" value={`${money.price} ر.س`} /></div>
            <SummaryRow label="العربون المطلوب" value={`${money.deposit} ر.س`} />
            <SummaryRow label="المبلغ المتبقي" value={`${money.remaining} ر.س`} />
          </dl>
          <p className="mt-3 rounded-lg border border-primary/30 bg-gold-soft p-3 text-xs font-medium leading-6 text-primary">راجع تفاصيل العربون وسياسة الإلغاء قبل تأكيد حجزك.</p>
          <div className="mt-3 space-y-1 text-xs leading-6 text-muted-foreground"><p>المتبقي: يُدفع للمدرب في موعد الجلسة (عرض تجريبي).</p><p>الإلغاء: مجاني حتى 24 ساعة قبل الموعد.</p><p>الاسترداد: يعاد العربون خلال 5 أيام عمل عند استيفاء شرط الإلغاء.</p></div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <label><span className="mb-1.5 block text-sm font-medium">الاسم</span><input value={name} onChange={(e) => { setName(e.target.value); setError(""); }} placeholder="اسم تجريبي" className="field" autoComplete="off" /></label>
            <label><span className="mb-1.5 block text-sm font-medium">رقم الجوال</span><input value={phone} onChange={(e) => { setPhone(e.target.value); setError(""); }} placeholder="05XXXXXXXX" inputMode="tel" dir="ltr" className="field text-right" autoComplete="off" /></label>
          </div>
        </section>}
      </div>

      {error && <p role="alert" className="mb-3 text-sm text-destructive">{error}</p>}
      <div className={`grid gap-2 border-t border-border pt-4 ${step === 1 ? "grid-cols-1" : "grid-cols-[auto_1fr]"}`}>
        {step > 1 && <button type="button" onClick={back} className="btn-ghost px-4"><ArrowRight className="size-4" />السابق</button>}
        <button type="submit" className="btn-gold w-full px-5 py-3">{step === 3 ? <><Check className="size-4" />تأكيد الحجز التجريبي</> : <>التالي<ArrowLeft className="size-4" /></>}</button>
      </div>
      <p className="mt-3 text-center text-xs text-muted-foreground">لا يتم تنفيذ حجز أو دفع حقيقي، ولا تُحفظ البيانات.</p>
    </form>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-4"><dt className="min-w-0 text-muted-foreground">{label}</dt><dd className="text-left font-medium">{value}</dd></div>;
}
