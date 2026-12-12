import { Logo } from "./Logo";

export type LegalPage = "terms" | "privacy";

export function Footer({ onLegal }: { onLegal: (page: LegalPage) => void }) {
  return (
    <footer className="border-t border-border bg-card px-4 pb-6 pt-12">
      <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-2 md:grid-cols-3">
        <div className="sm:col-span-2 md:col-span-1">
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-7 text-muted-foreground">مَوْعِدي منصة لحجز الجلسات التدريبية والاستشارية مع نخبة المدربين في السعودية والخليج.</p>
        </div>
        <nav aria-label="روابط التذييل">
          <h2 className="font-bold text-primary">روابط سريعة</h2>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li><a href="#home" className="inline-flex min-h-8 items-center hover:text-primary">الرئيسية</a></li>
            <li><a href="#trainers" className="inline-flex min-h-8 items-center hover:text-primary">المدربون</a></li>
            <li><a href="#services" className="inline-flex min-h-8 items-center hover:text-primary">الخدمات</a></li>
            <li><a href="#contact" className="inline-flex min-h-8 items-center hover:text-primary">تواصل معنا</a></li>
          </ul>
        </nav>
        <div id="contact" className="scroll-mt-24">
          <h2 className="font-bold text-primary">تواصل معنا</h2>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li>البريد: <span dir="ltr">hello@mawidi.example</span></li>
            <li dir="ltr" className="text-right">+966 5X XXX XXXX</li>
            <li className="text-xs">(بيانات تواصل تجريبية)</li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-10 flex max-w-6xl flex-col items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
        <p className="text-center sm:text-right">© 2026 مَوْعِدي | MAWIDI — جميع الحقوق محفوظة</p>
        <div className="flex gap-5">
          <button type="button" onClick={() => onLegal("terms")} className="min-h-8 hover:text-primary">الشروط والأحكام</button>
          <button type="button" onClick={() => onLegal("privacy")} className="min-h-8 hover:text-primary">سياسة الخصوصية</button>
        </div>
      </div>
    </footer>
  );
}
