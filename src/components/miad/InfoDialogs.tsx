import * as Dialog from "@radix-ui/react-dialog";
import { Info, X } from "lucide-react";
import type { LegalPage } from "./Footer";

export type InfoPage = "login" | LegalPage;

const content: Record<InfoPage, { title: string; body: string; note: string }> = {
  login: {
    title: "بوابة المدربين",
    body: "هذه النسخة مخصصة لاستعراض واجهة الحجز فقط. تسجيل دخول المدربين وإدارة المواعيد غير متاحين في النموذج التجريبي.",
    note: "لم يتم إنشاء حساب أو طلب أي بيانات دخول.",
  },
  terms: {
    title: "الشروط والأحكام — نموذج تجريبي",
    body: "جميع المدربين والمواعيد والأسعار وعمليات الحجز في هذه الصفحة بيانات افتراضية للعرض. لا ينشئ استخدام النموذج حجزاً أو التزاماً مالياً، ولا تتم معالجة مدفوعات حقيقية.",
    note: "تُعرض سياسة الإلغاء والاسترداد داخل ملخص الحجز لتوضيح التجربة المقترحة فقط.",
  },
  privacy: {
    title: "سياسة الخصوصية — نموذج تجريبي",
    body: "لا ترسل هذه النسخة بياناتك إلى خادم ولا تحفظها في قاعدة بيانات. تبقى المدخلات في ذاكرة الصفحة المؤقتة وتختفي عند تحديثها أو إغلاقها.",
    note: "لا تستخدم أرقاماً أو بيانات شخصية حقيقية أثناء تجربة النموذج.",
  },
};

export function InfoDialog({ page, onClose }: { page: InfoPage | null; onClose: () => void }) {
  const current = page ? content[page] : null;
  return (
    <Dialog.Root open={page !== null} onOpenChange={(open) => { if (!open) onClose(); }}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-background/85 backdrop-blur-sm data-[state=open]:animate-in data-[state=open]:fade-in" />
        <Dialog.Content dir="rtl" className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-primary/30 bg-card p-6 shadow-gold data-[state=open]:animate-in data-[state=open]:fade-in data-[state=open]:zoom-in-95">
          {current && <>
            <Info className="size-8 text-primary" />
            <Dialog.Title className="mt-4 text-xl font-extrabold">{current.title}</Dialog.Title>
            <Dialog.Description className="mt-3 text-sm leading-8 text-muted-foreground">{current.body}</Dialog.Description>
            <p className="mt-4 rounded-xl border border-border bg-surface p-3 text-xs leading-6 text-muted-foreground">{current.note}</p>
            <Dialog.Close className="btn-gold mt-6 w-full">فهمت</Dialog.Close>
          </>}
          <Dialog.Close aria-label="إغلاق" className="absolute left-4 top-4 grid size-9 place-items-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground"><X className="size-5" /></Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
