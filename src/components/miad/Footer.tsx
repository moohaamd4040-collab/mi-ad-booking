import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="mt-10 border-t border-border bg-card px-4 pt-12 pb-6">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-3">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-7 text-muted-foreground">مَوْعِدي منصة لحجز الجلسات التدريبية والاستشارية مع نخبة المدربين في السعودية والخليج.</p>
        </div>
        <div>
          <h3 className="font-bold text-primary">روابط سريعة</h3>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li><a href="#home" className="hover:text-primary">الرئيسية</a></li>
            <li><a href="#trainers" className="hover:text-primary">المدربون</a></li>
            <li><a href="#services" className="hover:text-primary">الخدمات</a></li>
            <li><a href="#how" className="hover:text-primary">كيف يعمل</a></li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold text-primary">تواصل معنا</h3>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li>البريد: hello@miad.example</li>
            <li dir="ltr" className="text-right">+966 5X XXX XXXX</li>
            <li className="text-xs">(بيانات تواصل تجريبية)</li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-10 flex max-w-6xl flex-col items-center justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
        <p>© 2026 مَوْعِدي — جميع الحقوق محفوظة</p>
        <div className="flex gap-5">
          <a href="#home" className="hover:text-primary">الشروط والأحكام</a>
          <a href="#home" className="hover:text-primary">سياسة الخصوصية</a>
        </div>
      </div>
    </footer>
  );
}
