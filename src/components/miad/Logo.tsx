export function Logo() {
  return (
    <a href="#home" aria-label="مَوْعِدي MAWIDI — الرئيسية" className="flex items-center gap-2.5">
      <span className="grid size-10 place-items-center rounded-xl border border-primary/50 bg-gold-soft text-lg font-extrabold text-primary">م</span>
      <span className="flex flex-col leading-none">
        <span className="text-xl font-extrabold text-foreground">مَوْعِدي</span>
        <span className="mt-1 text-[10px] font-bold tracking-[0.35em] text-primary">MAWIDI</span>
      </span>
    </a>
  );
}
