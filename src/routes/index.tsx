import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Navbar } from "@/components/miad/Navbar";
import { Hero } from "@/components/miad/Hero";
import { Categories } from "@/components/miad/Categories";
import { Trainers } from "@/components/miad/Trainers";
import { BookingDialog } from "@/components/miad/BookingDialog";
import { HowItWorks } from "@/components/miad/HowItWorks";
import { Footer } from "@/components/miad/Footer";
import { matchesQuery, trainers, type CategoryId, type Trainer } from "@/components/miad/data";

const title = "ميعاد — احجز جلستك التدريبية بسهولة";
const description = "منصة ميعاد لحجز الجلسات الفردية والجماعية مع نخبة المدربين في السعودية والخليج، مع تأكيد فوري عبر واتساب.";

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
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryId | null>(null);
  const [booking, setBooking] = useState<Trainer | null>(null);
  const list = useMemo(
    () => trainers.filter((t) => (!category || t.category === category) && matchesQuery(t, query)),
    [query, category],
  );
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero onSearch={setQuery} />
        <Categories active={category} onSelect={setCategory} />
        <Trainers list={list} query={query} category={category} onBook={setBooking} onReset={() => { setQuery(""); setCategory(null); }} />
        <HowItWorks />
      </main>
      <Footer />
      <BookingDialog trainer={booking} onClose={() => setBooking(null)} />
    </div>
  );
}
