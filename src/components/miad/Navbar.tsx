import { useState } from "react";
import { Menu, X, CalendarPlus } from "lucide-react";
import { Logo } from "./Logo";

const links = [
  { href: "#home", label: "الرئيسية" },
  { href: "#trainers", label: "اكتشف المدربين" },
  { href: "#services", label: "الخدمات" },
  { href: "#how", label: "كيف تعمل المنصة" },
];

export function Navbar({ onTrainerLogin }: { onTrainerLogin: () => void }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-md">
      <nav aria-label="التنقل الرئيسي" className="mx-auto grid h-16 max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 sm:flex sm:justify-between md:h-[4.5rem]">
        <div className="min-w-0"><Logo /></div>
        <ul className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <li key={l.href}><a href={l.href} className="text-sm text-muted-foreground transition-colors hover:text-primary">{l.label}</a></li>
          ))}
        </ul>
        <div className="mr-auto hidden items-center gap-3 lg:flex">
          <button type="button" onClick={onTrainerLogin} className="btn-ghost">تسجيل دخول المدربين</button>
          <a href="#trainers" className="btn-gold">ابدأ الحجز</a>
        </div>
        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          <a href="#trainers" className="btn-gold px-3.5 py-2 text-sm"><CalendarPlus className="size-4 shrink-0" />احجز</a>
          <button type="button" aria-label={open ? "إغلاق القائمة" : "فتح القائمة"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)} className="grid size-11 shrink-0 place-items-center rounded-lg border border-border text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-ring">
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>
      {open && (
        <div id="mobile-menu" className="animate-in fade-in slide-in-from-top-2 border-t border-border bg-surface px-4 pb-5 lg:hidden">
          <ul className="flex flex-col py-2">
            {links.map((l) => (
              <li key={l.href}><a href={l.href} onClick={() => setOpen(false)} className="block border-b border-border/60 py-3.5 text-base hover:text-primary">{l.label}</a></li>
            ))}
          </ul>
          <div className="mt-3 flex flex-col gap-2">
            <a href="#trainers" onClick={() => setOpen(false)} className="btn-gold w-full py-3 text-base">ابدأ الحجز</a>
            <button type="button" onClick={() => { setOpen(false); onTrainerLogin(); }} className="btn-ghost w-full py-3">تسجيل دخول المدربين</button>
          </div>
        </div>
      )}
    </header>
  );
}
