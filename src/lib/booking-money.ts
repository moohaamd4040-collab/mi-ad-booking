import type { BookingMoney } from "./booking-contracts";

export const HALALAS_PER_SAR = 100;
export const DEPOSIT_BASIS_POINTS = 2_500;

export function sarToHalalas(priceSar: number): number {
  if (!Number.isFinite(priceSar) || priceSar < 0) {
    throw new RangeError("Price must be a non-negative finite SAR amount.");
  }
  const halalas = Math.round(priceSar * HALALAS_PER_SAR);
  if (!Number.isSafeInteger(halalas)) {
    throw new RangeError("Price exceeds the supported safe integer range.");
  }
  return halalas;
}

/** The existing 25% rule, calculated in integer minor units (200 SAR → 50 SAR). */
export function calculateBookingMoney(priceHalalas: number): BookingMoney {
  if (!Number.isSafeInteger(priceHalalas) || priceHalalas < 0) {
    throw new RangeError("Price must be a non-negative integer number of halalas.");
  }
  const depositHalalas = Math.round((priceHalalas * DEPOSIT_BASIS_POINTS) / 10_000);
  if (!Number.isSafeInteger(depositHalalas)) {
    throw new RangeError("Deposit exceeds the supported safe integer range.");
  }
  return {
    priceHalalas,
    depositHalalas,
    remainingHalalas: priceHalalas - depositHalalas,
  };
}
