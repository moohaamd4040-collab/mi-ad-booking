import type { CategoryId, SessionMode, Trainer } from "@/components/miad/data";
import { calculateBookingMoney, DEPOSIT_BASIS_POINTS, HALALAS_PER_SAR, sarToHalalas } from "./booking-money";

/** نسبة العربون من سعر الجلسة (200 ر.س ← 50 ر.س) */
export const DEPOSIT_RATE = DEPOSIT_BASIS_POINTS / 10_000;

/** Existing UI display helper; the future server remains the price authority. */
export function depositBreakdown(price: number) {
  const money = calculateBookingMoney(sarToHalalas(price));
  return { price, deposit: money.depositHalalas / HALALAS_PER_SAR, remaining: money.remainingHalalas / HALALAS_PER_SAR };
}

export type Filters = {
  query: string;
  city: string;
  category: CategoryId | null;
  mode: SessionMode | null;
  maxPrice: number | null;
  minRating: number | null;
  soonest: boolean;
  verifiedOnly: boolean;
};

export const emptyFilters: Filters = { query: "", city: "", category: null, mode: null, maxPrice: null, minRating: null, soonest: false, verifiedOnly: false };

export function isFiltered(f: Filters) {
  return Boolean(f.query.trim() || f.city || f.category || f.mode || f.maxPrice || f.minRating || f.soonest || f.verifiedOnly);
}

export function applyFilters(list: Trainer[], f: Filters) {
  const q = f.query.trim();
  const out = list.filter((t) =>
    (!q || [t.name, t.specialty, t.city, ...t.services].some((s) => s.includes(q))) &&
    (!f.city || t.city === f.city) &&
    (!f.category || t.category === f.category) &&
    (!f.mode || t.modes.includes(f.mode)) &&
    (!f.maxPrice || t.price <= f.maxPrice) &&
    (!f.minRating || t.rating >= f.minRating) &&
    (!f.verifiedOnly || t.verifiedDemo),
  );
  return f.soonest ? out.toSorted((a, b) => a.nextDay - b.nextDay) : out;
}
