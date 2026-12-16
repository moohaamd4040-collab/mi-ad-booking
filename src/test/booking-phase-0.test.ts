import { describe, expect, it } from "vitest";
import { MockBookingRepository } from "@/lib/booking-repository";
import type { BookingService, BookingSlot, TrainerProfile } from "@/lib/booking-contracts";
import { calculateBookingMoney, sarToHalalas } from "@/lib/booking-money";
import { normalizeSaudiMobile, validateBookingInput } from "@/lib/booking-validation";
import { formatRiyadhTime, riyadhDateKey, riyadhWallTimeToUtc } from "@/lib/riyadh-time";

const NOW = new Date("2026-12-16T12:00:00.000Z");
const trainer: TrainerProfile = {
  id: "11111111-1111-4111-8111-111111111111",
  slug: "demo-trainer",
  name: "مدرب تجريبي",
  category: "tech",
  city: "الرياض",
  imageUrl: null,
  active: true,
};
const service: BookingService = {
  id: "22222222-2222-4222-8222-222222222222",
  trainerId: trainer.id,
  name: "خدمة تجريبية",
  durationMinutes: 60,
  priceHalalas: 20_000,
  active: true,
};
const slot: BookingSlot = {
  id: "33333333-3333-4333-8333-333333333333",
  serviceId: service.id,
  startsAtUtc: "2026-12-17T09:00:00.000Z",
  endsAtUtc: "2026-12-17T10:00:00.000Z",
  mode: "online",
};
const input = { slotId: slot.id, customerName: "مستخدم تجريبي", customerPhone: "0512345678" };

function repository(overrides: { service?: Partial<BookingService>; slot?: Partial<BookingSlot> } = {}) {
  return new MockBookingRepository({
    trainers: [trainer],
    services: [{ ...service, ...overrides.service }],
    slots: [{ ...slot, ...overrides.slot }],
  });
}

describe("server-safe booking validation", () => {
  it("trims the demo name and normalizes a Saudi mobile to E.164", () => {
    const result = validateBookingInput({ ...input, customerName: "  مستخدم تجريبي  ", customerPhone: " 0512345678 " });
    expect(result).toEqual({ success: true, data: { ...input, customerPhone: "+966512345678" } });
    expect(normalizeSaudiMobile("0512345678")).toBe("+966512345678");
  });

  it.each(["050000000", "0612345678", "05123456789", "+966512345678"])("rejects invalid phone %s", (customerPhone) => {
    const result = validateBookingInput({ ...input, customerPhone });
    expect(result.success).toBe(false);
    if (!result.success) expect(result.issues.some((issue) => issue.path === "customerPhone")).toBe(true);
  });

  it("rejects invalid UUIDs, short names, and unexpected fields", () => {
    expect(validateBookingInput({ ...input, slotId: "slot-1" }).success).toBe(false);
    expect(validateBookingInput({ ...input, customerName: "م" }).success).toBe(false);
    expect(validateBookingInput({ ...input, priceHalalas: 1 }).success).toBe(false);
  });
});

describe("money and Asia/Riyadh time", () => {
  it("calculates the 25% deposit in halalas: 200 SAR → 50 + 150 SAR", () => {
    expect(calculateBookingMoney(sarToHalalas(200))).toEqual({ priceHalalas: 20_000, depositHalalas: 5_000, remainingHalalas: 15_000 });
  });

  it("converts Riyadh midnight to the previous UTC day", () => {
    expect(riyadhWallTimeToUtc("2026-12-16", "00:30")).toBe("2026-12-15T21:30:00.000Z");
    expect(riyadhDateKey("2026-12-15T21:30:00.000Z")).toBe("2026-12-16");
    expect(formatRiyadhTime("2026-12-15T21:30:00.000Z", "en-GB")).toBe("00:30");
  });

  it("rejects impossible Saudi dates and malformed times", () => {
    expect(() => riyadhWallTimeToUtc("2026-02-30", "10:00")).toThrow("date does not exist");
    expect(() => riyadhWallTimeToUtc("2026-12-16", "24:00")).toThrow("Expected");
  });
});

describe("non-persistent repository conflict logic", () => {
  it("returns demo-validated with persisted=false and server-derived money", async () => {
    const result = await repository().saveBooking(input, NOW);
    expect(result).toMatchObject({
      ok: true,
      kind: "demo-validated",
      persisted: false,
      summary: { priceHalalas: 20_000, depositHalalas: 5_000, remainingHalalas: 15_000 },
    });
    if (result.ok) expect(result.kind).not.toBe("confirmed");
  });

  it("allows one of two simultaneous claims and rejects the other", async () => {
    const repo = repository();
    const results = await Promise.all([repo.saveBooking(input, NOW), repo.saveBooking(input, NOW)]);
    expect(results.filter((result) => result.ok)).toHaveLength(1);
    expect(results.filter((result) => !result.ok && result.error.code === "SLOT_UNAVAILABLE")).toHaveLength(1);
    expect(await repo.listAvailableSlots(service.id, NOW)).toHaveLength(0);
  });

  it("rejects past, inactive, and unknown slots without persisting anything", async () => {
    const past = await repository({ slot: { startsAtUtc: "2026-12-16T11:00:00.000Z", endsAtUtc: "2026-12-16T11:30:00.000Z" } }).saveBooking(input, NOW);
    const inactive = await repository({ service: { active: false } }).saveBooking(input, NOW);
    const unknown = await repository().saveBooking({ ...input, slotId: "44444444-4444-4444-8444-444444444444" }, NOW);
    expect(past).toMatchObject({ ok: false, persisted: false, error: { code: "SLOT_UNAVAILABLE" } });
    expect(inactive).toMatchObject({ ok: false, persisted: false, error: { code: "SERVICE_UNAVAILABLE" } });
    expect(unknown).toMatchObject({ ok: false, persisted: false, error: { code: "SLOT_NOT_FOUND" } });
  });

  it("does not claim a slot when validation fails", async () => {
    const repo = repository();
    const invalid = await repo.saveBooking({ ...input, customerPhone: "123" }, NOW);
    const valid = await repo.saveBooking(input, NOW);
    expect(invalid).toMatchObject({ ok: false, error: { code: "INVALID_INPUT" } });
    expect(valid).toMatchObject({ ok: true, kind: "demo-validated", persisted: false });
  });
});
