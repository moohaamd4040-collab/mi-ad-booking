/** Framework-independent contracts for the future persisted booking adapter. */
export type BookingSessionMode = "in-person" | "online";

export type TrainerProfile = {
  id: string;
  slug: string;
  name: string;
  category: string;
  city: string;
  imageUrl: string | null;
  active: boolean;
};

export type BookingService = {
  id: string;
  trainerId: string;
  name: string;
  durationMinutes: number;
  priceHalalas: number;
  active: boolean;
};

export type BookingSlot = {
  id: string;
  serviceId: string;
  /** ISO timestamp representing an instant; storage remains UTC. */
  startsAtUtc: string;
  endsAtUtc: string;
  mode: BookingSessionMode;
};

export type CreateBookingInput = {
  slotId: string;
  customerName: string;
  customerPhone: string;
};

export type BookingMoney = {
  priceHalalas: number;
  depositHalalas: number;
  remainingHalalas: number;
};

export type BookingSummary = BookingMoney & {
  slotId: string;
  serviceId: string;
  startsAtUtc: string;
  endsAtUtc: string;
  mode: BookingSessionMode;
};

/** Production shape only. A UI may show confirmed after this record is persisted. */
export type ConfirmedBookingRecord = BookingSummary & {
  id: string;
  customerName: string;
  customerPhone: string;
  status: "confirmed";
  createdAtUtc: string;
};

export type BookingValidationIssue = {
  path: string;
  message: string;
};

export type BookingFailureCode =
  | "INVALID_INPUT"
  | "SLOT_NOT_FOUND"
  | "SLOT_UNAVAILABLE"
  | "SERVICE_UNAVAILABLE";

export type BookingWriteResult =
  | { ok: true; kind: "demo-validated"; persisted: false; summary: BookingSummary }
  | { ok: true; kind: "confirmed"; persisted: true; booking: ConfirmedBookingRecord }
  | {
      ok: false;
      persisted: false;
      error: { code: BookingFailureCode; message: string; issues: BookingValidationIssue[] };
    };

/**
 * Replaceable persistence boundary. The phase 0 mock never returns `confirmed`.
 * `input` stays unknown so every future server adapter must validate at its boundary.
 */
export type BookingRepository = {
  listAvailableSlots(serviceId: string, at: Date): Promise<readonly BookingSlot[]>;
  saveBooking(input: unknown, at: Date): Promise<BookingWriteResult>;
};
