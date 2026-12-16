import type {
  BookingRepository,
  BookingService,
  BookingSlot,
  BookingWriteResult,
  TrainerProfile,
} from "./booking-contracts";
import { calculateBookingMoney } from "./booking-money";
import { validateBookingInput } from "./booking-validation";

type MockBookingCatalog = {
  trainers: readonly TrainerProfile[];
  services: readonly BookingService[];
  slots: readonly BookingSlot[];
};

function failure(code: "INVALID_INPUT" | "SLOT_NOT_FOUND" | "SLOT_UNAVAILABLE" | "SERVICE_UNAVAILABLE", message: string): BookingWriteResult {
  return { ok: false, persisted: false, error: { code, message, issues: [] } };
}

function isFutureValidSlot(slot: BookingSlot, at: Date): boolean {
  const startsAt = Date.parse(slot.startsAtUtc);
  const endsAt = Date.parse(slot.endsAtUtc);
  return Number.isFinite(startsAt) && Number.isFinite(endsAt) && startsAt > at.getTime() && endsAt > startsAt;
}

/**
 * Non-persistent phase 0 test double. It stores only claimed test slot IDs, never
 * customer details, and is not connected to the UI or a server endpoint.
 * JavaScript's synchronous critical section exercises conflict logic only; the
 * production adapter still needs a database row lock and unique constraint.
 */
export class MockBookingRepository implements BookingRepository {
  private readonly trainers: ReadonlyMap<string, TrainerProfile>;
  private readonly services: ReadonlyMap<string, BookingService>;
  private readonly slots: ReadonlyMap<string, BookingSlot>;
  private readonly claimedTestSlotIds = new Set<string>();

  constructor(catalog: MockBookingCatalog) {
    this.trainers = new Map(catalog.trainers.map((trainer) => [trainer.id, trainer]));
    this.services = new Map(catalog.services.map((service) => [service.id, service]));
    this.slots = new Map(catalog.slots.map((slot) => [slot.id, slot]));
  }

  listAvailableSlots(serviceId: string, at: Date): Promise<readonly BookingSlot[]> {
    const service = this.services.get(serviceId);
    const trainer = service ? this.trainers.get(service.trainerId) : undefined;
    if (!service?.active || !trainer?.active) return Promise.resolve([]);
    const slots = [...this.slots.values()]
      .filter((slot) => slot.serviceId === serviceId && !this.claimedTestSlotIds.has(slot.id) && isFutureValidSlot(slot, at))
      .toSorted((a, b) => Date.parse(a.startsAtUtc) - Date.parse(b.startsAtUtc));
    return Promise.resolve(slots);
  }

  saveBooking(input: unknown, at: Date): Promise<BookingWriteResult> {
    return Promise.resolve(this.validateAndClaim(input, at));
  }

  private validateAndClaim(input: unknown, at: Date): BookingWriteResult {
    const parsed = validateBookingInput(input);
    if (!parsed.success) {
      return { ok: false, persisted: false, error: { code: "INVALID_INPUT", message: "Booking input is invalid.", issues: parsed.issues } };
    }
    const slot = this.slots.get(parsed.data.slotId);
    if (!slot) return failure("SLOT_NOT_FOUND", "The requested slot does not exist.");
    const service = this.services.get(slot.serviceId);
    const trainer = service ? this.trainers.get(service.trainerId) : undefined;
    if (!service?.active || !trainer?.active) return failure("SERVICE_UNAVAILABLE", "The trainer or service is inactive.");
    if (this.claimedTestSlotIds.has(slot.id) || !isFutureValidSlot(slot, at)) {
      return failure("SLOT_UNAVAILABLE", "The requested slot is no longer available.");
    }

    // No await occurs between this check and claim, making the test critical section synchronous.
    this.claimedTestSlotIds.add(slot.id);
    return {
      ok: true,
      kind: "demo-validated",
      persisted: false,
      summary: {
        slotId: slot.id,
        serviceId: slot.serviceId,
        startsAtUtc: slot.startsAtUtc,
        endsAtUtc: slot.endsAtUtc,
        mode: slot.mode,
        ...calculateBookingMoney(service.priceHalalas),
      },
    };
  }
}
