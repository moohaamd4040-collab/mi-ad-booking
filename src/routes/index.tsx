import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Navbar } from "@/components/miad/Navbar";
import { Hero } from "@/components/miad/Hero";
import { Categories } from "@/components/miad/Categories";
import { Trainers } from "@/components/miad/Trainers";
import { BookingDialog } from "@/components/miad/BookingDialog";
import { HowItWorks } from "@/components/miad/HowItWorks";
import { Footer } from "@/components/miad/Footer";
import { trainers, type Trainer } from "@/components/miad/data";
import { Discovery } from "@/components/miad/Discovery";
import { applyFilters, emptyFilters, type Filters } from "@/lib/booking";

const title = "مَوْعِدي | MAWIDI — موعدك المناسب مع الشخص المناسب";
const description = "منصة مَوْعِدي لحجز الجلسات الفردية والجماعية مع نخبة المدربين في السعودية والخليج، مع تأكيد فوري عبر واتساب.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [filters, setFilters] = useState<Filters>(emptyFilters);
  const update = (p: Partial<Filters>) => setFilters((f) => ({ ...f, ...p }));
  const [booking, setBooking] = useState<Trainer | null>(null);
  const list = useMemo(
    () => applyFilters(trainers, filters),
    [filters],
  );
  return (
    <div className="min-h-screen">
      <Navbar onTrainerLogin={() => undefined} />
      <main>
        <Hero filters={filters} onChange={update} />
        <Discovery onPick={setFilters} />
        <Categories active={filters.category} onSelect={(c) => update({ category: c })} />
        <Trainers list={list} query={filters.query} category={filters.category} onBook={setBooking} onReset={() => setFilters(emptyFilters)} />
        <HowItWorks />
      </main>
      <Footer />
      <BookingDialog trainer={booking} onClose={() => setBooking(null)} />
    </div>
  );
}
