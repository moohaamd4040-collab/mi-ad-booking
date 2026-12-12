import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Navbar } from "@/components/miad/Navbar";
import { Hero } from "@/components/miad/Hero";
import { Categories } from "@/components/miad/Categories";
import { Trainers } from "@/components/miad/Trainers";
import { BookingDialog, type BookingRequest } from "@/components/miad/BookingDialog";
import { HowItWorks } from "@/components/miad/HowItWorks";
import { Footer, type LegalPage } from "@/components/miad/Footer";
import { pastBooking, trainers, type Trainer } from "@/components/miad/data";
import { Discovery } from "@/components/miad/Discovery";
import { Rebooking } from "@/components/miad/Rebooking";
import { Trust } from "@/components/miad/Trust";
import { InfoDialog, type InfoPage } from "@/components/miad/InfoDialogs";
import { applyFilters, emptyFilters, type Filters } from "@/lib/booking";

const title = "مَوْعِدي | MAWIDI — موعدك المناسب مع الشخص المناسب";
const description = "منصة مَوْعِدي لحجز الجلسات الفردية والجماعية مع نخبة المدربين في السعودية والخليج، مع تجربة حجز تجريبية واضحة.";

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
  const [booking, setBooking] = useState<BookingRequest | null>(null);
  const [info, setInfo] = useState<InfoPage | null>(null);
  const update = (patch: Partial<Filters>) => setFilters((current) => ({ ...current, ...patch }));
  const list = useMemo(() => applyFilters(trainers, filters), [filters]);
  const openBooking = (trainer: Trainer, quickSlot = false) => setBooking(quickSlot ? { trainer, quickSlot: true } : { trainer });
  const rebook = (trainer: Trainer) => setBooking({ trainer, service: pastBooking.service });
  const openLegal = (page: LegalPage) => setInfo(page);

  return (
    <div className="min-h-screen overflow-x-clip">
      <Navbar onTrainerLogin={() => setInfo("login")} />
      <main>
        <Hero filters={filters} onChange={update} />
        <Discovery onPick={setFilters} />
        <Categories active={filters.category} onSelect={(category) => update({ category })} />
        <Trainers list={list} filters={filters} onChange={update} onBook={openBooking} onReset={() => setFilters(emptyFilters)} />
        <Rebooking onRebook={rebook} />
        <HowItWorks />
        <Trust />
      </main>
      <Footer onLegal={openLegal} />
      <BookingDialog request={booking} onClose={() => setBooking(null)} />
      <InfoDialog page={info} onClose={() => setInfo(null)} />
    </div>
  );
}
