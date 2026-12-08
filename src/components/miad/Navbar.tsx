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
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:h-[4.5rem]">
        <Logo />
        <ul className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <li key={l.href}><a href={l.href} className="text-sm text-muted-foreground transition-colors hover:text-primary">{l.label}</a></li>
          ))}
        </ul>
        <div className="hidden items-center gap-3 lg:flex">
          <button type="button" onClick={onTrainerLogin} className="btn-ghost">تسجيل دخول المدربين</button>
          <a href="#trainers" className="btn-gold">ابدأ الحجز</a>
        </div>
        <div className="flex items-center gap-2 lg:hidden">
          <a href="#trainers" className="btn-gold px-3.5 py-2 text-sm"><CalendarPlus className="size-4" />احجز</a>
          <button type="button" aria-label={open ? "إغلاق القائمة" : "فتح القائمة"} aria-expanded={open} onClick={() => setOpen(!open)} className="grid size-11 place-items-center rounded-lg border border-border text-foreground">
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="animate-in fade-in slide-in-from-top-2 border-t border-border bg-surface px-4 pb-5 lg:hidden">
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
