import { z } from "zod";
import type { BookingValidationIssue } from "./booking-contracts";

const SAUDI_MOBILE_PATTERN = /^05\d{8}$/;

export function normalizeSaudiMobile(phone: string): string {
  const normalized = phone.trim();
  if (!SAUDI_MOBILE_PATTERN.test(normalized)) {
    throw new RangeError("Saudi mobile numbers must contain 05 followed by eight digits.");
  }
  return `+966${normalized.slice(1)}`;
}

/** Shared schema suitable for a future createServerFn inputValidator. */
export const createBookingInputSchema = z.object({
  slotId: z.string().uuid(),
  customerName: z.string().trim().min(2).max(100),
  customerPhone: z.string().trim().regex(SAUDI_MOBILE_PATTERN).transform(normalizeSaudiMobile),
}).strict();

export function validateBookingInput(input: unknown) {
  const parsed = createBookingInputSchema.safeParse(input);
  if (parsed.success) return { success: true as const, data: parsed.data };
  const issues: BookingValidationIssue[] = parsed.error.issues.map((issue) => ({
    path: issue.path.join("."),
    message: issue.message,
  }));
  return { success: false as const, issues };
}
