import { useState, type FormEvent } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { CheckCircle2, X } from "lucide-react";
import { timeSlots, type Trainer } from "./data";

export function BookingDialog({ trainer, onClose }: { trainer: Trainer | null; onClose: () => void }) {
  return (
    <Dialog.Root open={trainer !== null} onOpenChange={(o) => { if (!o) onClose(); }}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm data-[state=open]:animate-in data-[state=open]:fade-in" />
        <Dialog.Content dir="rtl" className="fixed inset-x-0 bottom-0 z-50 max-h-[92vh] overflow-y-auto rounded-t-2xl border border-primary/30 bg-card p-6 data-[state=open]:animate-in data-[state=open]:slide-in-from-bottom-8 sm:inset-auto sm:left-1/2 sm:top-1/2 sm:w-full sm:max-w-lg sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-2xl">
          {trainer && <BookingForm key={trainer.id} trainer={trainer} onClose={onClose} />}
          <Dialog.Close aria-label="إغلاق" className="absolute left-4 top-4 grid size-9 place-items-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground">
            <X className="size-5" />
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function BookingForm({ trainer, onClose }: { trainer: Trainer; onClose: () => void }) {
  const [service, setService] = useState(trainer.services[0] ?? "");
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const [today] = useState(() => new Date().toISOString().slice(0, 10));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!date || !slot || !name.trim()) return setError("يرجى اختيار التاريخ والوقت وإدخال الاسم.");
    if (!/^05\d{8}$/.test(phone.trim())) return setError("أدخل رقم جوال صحيحاً يبدأ بـ 05 ومكوّن من 10 أرقام.");
    setError("");
    setDone(true);
  };

  if (done) {
    return (
      <div className="py-6 text-center">
        <CheckCircle2 className="mx-auto size-14 text-primary" />
        <Dialog.Title className="mt-4 text-2xl font-extrabold">تم تأكيد حجزك (تجريبي)</Dialog.Title>
        <Dialog.Description className="mt-3 leading-8 text-muted-foreground">
          شكراً {name}، حجزك لـ«{service}» مع {trainer.name} يوم {date} الساعة {slot}.
        </Dialog.Description>
        <p className="mx-auto mt-4 max-w-sm rounded-lg border border-dashed border-primary/40 p-3 text-xs leading-6 text-muted-foreground">
          هذا عرض تجريبي فقط: لم يتم تنفيذ أي حجز أو دفع حقيقي ولن تُرسل رسالة واتساب.
        </p>
        <button type="button" onClick={onClose} className="btn-gold mt-6">تم</button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate>
      <Dialog.Title className="text-xl font-extrabold">حجز موعد مع {trainer.name}</Dialog.Title>
      <Dialog.Description className="mt-1 text-sm text-muted-foreground">{trainer.specialty} · {trainer.city} · {trainer.price} ر.س للجلسة</Dialog.Description>
      <div className="mt-6 space-y-4">
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">الخدمة</span>
          <select value={service} onChange={(e) => setService(e.target.value)} className="field">
            {trainer.services.map((s) => <option key={s}>{s}</option>)}
          </select>
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">التاريخ</span>
          <input type="date" min={today} value={date} onChange={(e) => setDate(e.target.value)} className="field" />
        </label>
        <fieldset>
          <legend className="mb-1.5 text-sm font-medium">الأوقات المتاحة (تجريبية)</legend>
          <div className="grid grid-cols-3 gap-2">
            {timeSlots.map((t) => (
              <button key={t} type="button" aria-pressed={slot === t} onClick={() => setSlot(t)}
                className={`rounded-lg border px-2 py-2 text-sm transition-colors ${slot === t ? "border-primary bg-primary text-primary-foreground" : "border-input hover:border-primary/60 hover:text-primary"}`}>
                {t}
              </button>
            ))}
          </div>
        </fieldset>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">الاسم</span>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="اسمك الكامل" className="field" autoComplete="name" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">رقم الجوال (واتساب)</span>
          <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="05XXXXXXXX" inputMode="tel" dir="ltr" className="field text-right" autoComplete="tel" />
        </label>
        {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
      </div>
      <button type="submit" className="btn-gold mt-6 w-full py-3">تأكيد الحجز</button>
      <p className="mt-3 text-center text-xs text-muted-foreground">نموذج تجريبي — لا يتم أي دفع أو حجز حقيقي.</p>
    </form>
  );
}
