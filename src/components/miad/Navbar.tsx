import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";

const links = [
  { href: "#home", label: "الرئيسية" },
  { href: "#trainers", label: "المدربون" },
  { href: "#services", label: "الخدمات" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Logo />
        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-sm text-muted-foreground transition-colors hover:text-primary">{l.label}</a>
            </li>
          ))}
        </ul>
        <div className="hidden items-center gap-3 md:flex">
          <button type="button" className="btn-ghost">تسجيل دخول المدربين</button>
          <a href="#trainers" className="btn-gold">ابدأ الحجز الآن</a>
        </div>
        <button type="button" aria-label={open ? "إغلاق القائمة" : "فتح القائمة"} aria-expanded={open} onClick={() => setOpen(!open)} className="grid size-10 place-items-center rounded-lg border border-border text-foreground md:hidden">
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>
      {open && (
        <div className="animate-in fade-in slide-in-from-top-2 border-t border-border bg-background px-4 pb-5 md:hidden">
          <ul className="flex flex-col py-2">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="block py-3 text-base text-foreground hover:text-primary">{l.label}</a>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-2">
            <button type="button" className="btn-ghost w-full">تسجيل دخول المدربين</button>
            <a href="#trainers" onClick={() => setOpen(false)} className="btn-gold w-full">ابدأ الحجز الآن</a>
          </div>
        </div>
      )}
    </header>
  );
}
