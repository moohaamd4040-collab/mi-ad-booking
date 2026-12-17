import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { Navbar } from "@/components/miad/Navbar";
import { Hero } from "@/components/miad/Hero";
import { Categories } from "@/components/miad/Categories";
import { ExternalTrainers } from "@/components/miad/ExternalTrainers";
import { HowItWorks } from "@/components/miad/HowItWorks";
import { Footer, type LegalPage } from "@/components/miad/Footer";
import { Discovery } from "@/components/miad/Discovery";
import { Trust } from "@/components/miad/Trust";
import { InfoDialog, type InfoPage } from "@/components/miad/InfoDialogs";
import { emptyFilters, type Filters } from "@/lib/booking";
import { getExternalCatalog } from "@/lib/external-catalog.functions";

const catalogOptions = queryOptions({ queryKey: ["external-catalog"], queryFn: () => getExternalCatalog() });

const title = "مَوْعِدي | MAWIDI — موعدك المناسب مع الشخص المناسب";
const description = "اكتشف المدربين والخدمات المتاحة في مَوْعِدي، وقارن أسعار الجلسات ومددها في السعودية والخليج.";

export const Route = createFileRoute("/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(catalogOptions),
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
  const { data: catalog } = useSuspenseQuery(catalogOptions);
  const [filters, setFilters] = useState<Filters>(emptyFilters);
  const [info, setInfo] = useState<InfoPage | null>(null);
  const update = (patch: Partial<Filters>) => setFilters((current) => ({ ...current, ...patch }));
  const openLegal = (page: LegalPage) => setInfo(page);

  return (
    <div className="min-h-screen overflow-x-clip">
      <Navbar onTrainerLogin={() => setInfo("login")} />
      <main>
        <Hero filters={filters} onChange={update} />
        <Discovery onPick={setFilters} />
        <Categories active={filters.category} onSelect={(category) => update({ category })} />
        <ExternalTrainers catalog={catalog} filters={filters} onChange={update} onReset={() => setFilters(emptyFilters)} />
        <HowItWorks />
        <Trust />
      </main>
      <Footer onLegal={openLegal} />
      <InfoDialog page={info} onClose={() => setInfo(null)} />
    </div>
  );
}
