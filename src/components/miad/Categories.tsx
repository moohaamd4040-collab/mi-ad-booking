import { Dumbbell, Briefcase, Sparkles, Code2, Languages, type LucideIcon } from "lucide-react";
import { categories, type CategoryId } from "./data";
import { SectionTitle } from "./Section";

const icons: Record<CategoryId, LucideIcon> = { sports: Dumbbell, management: Briefcase, self: Sparkles, tech: Code2, languages: Languages };

export function Categories({ active, onSelect }: { active: CategoryId | null; onSelect: (c: CategoryId | null) => void }) {
  return (
    <section id="services" className="bg-surface px-4 py-14 md:py-20">
      <div className="mx-auto max-w-6xl">
        <SectionTitle eyebrow="الخدمات" title="تصفّح حسب التخصص" desc="اختر مجالاً لعرض المدربين المتخصصين فيه مباشرة." />
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {categories.map((c) => {
            const Icon = icons[c.id];
            const on = active === c.id;
            return (
              <button key={c.id} type="button" aria-pressed={on}
                onClick={() => { onSelect(on ? null : c.id); document.getElementById("trainers")?.scrollIntoView({ behavior: "smooth" }); }}
                className={`card-lux group flex items-start gap-4 p-5 text-right lg:flex-col ${on ? "border-primary bg-accent" : ""}`}>
                <span className={`grid size-12 shrink-0 place-items-center rounded-xl border transition-all duration-300 group-hover:-rotate-6 group-hover:scale-110 ${on ? "border-primary bg-primary text-primary-foreground" : "border-primary/40 bg-gold-soft text-primary"}`}>
                  <Icon className="size-5" />
                </span>
                <span>
                  <span className="block font-bold">{c.title}</span>
                  <span className="mt-1 block text-sm leading-6 text-muted-foreground">{c.desc}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
