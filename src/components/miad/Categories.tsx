import { Dumbbell, Briefcase, Sparkles, Code2, Languages, type LucideIcon } from "lucide-react";
import { categories, type CategoryId } from "./data";

const icons: Record<CategoryId, LucideIcon> = { sports: Dumbbell, management: Briefcase, self: Sparkles, tech: Code2, languages: Languages };

export function Categories({ active, onSelect }: { active: CategoryId | null; onSelect: (c: CategoryId | null) => void }) {
  return (
    <section id="services" className="px-4 py-16">
      <div className="mx-auto max-w-6xl">
        <SectionTitle eyebrow="الخدمات" title="تصفّح حسب التخصص" />
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {categories.map((c) => {
            const Icon = icons[c.id];
            const on = active === c.id;
            return (
              <button key={c.id} type="button" aria-pressed={on}
                onClick={() => { onSelect(on ? null : c.id); document.getElementById("trainers")?.scrollIntoView({ behavior: "smooth" }); }}
                className={`card-lux group flex flex-col items-center gap-4 p-6 text-center last:col-span-2 sm:last:col-span-1 ${on ? "border-primary bg-accent" : ""}`}>
                <span className="grid size-14 place-items-center rounded-xl border border-primary/40 bg-gold-soft text-primary transition-transform duration-300 group-hover:scale-110">
                  <Icon className="size-6" />
                </span>
                <span className="font-bold">{c.title}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="text-center">
      <p className="text-sm font-medium text-primary">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-extrabold md:text-4xl">{title}</h2>
      <div className="mx-auto mt-4 h-px w-16 bg-primary/60" />
    </div>
  );
}
