import { z } from "zod";
import { riyadhWallTimeToUtc } from "./riyadh-time";
import type { ExternalService } from "./external-catalog";
import { externalHeaders, EXTERNAL_SUPABASE_URL } from "./external-supabase";
import { normalizeSaudiMobile } from "./booking-validation";

export const externalBookingInput = z.object({
  trainerId: z.string().uuid(), serviceId: z.string().uuid(),
  fullName: z.string().trim().min(2).max(100),
  phone: z.string().trim().regex(/^05\d{8}$/).transform(normalizeSaudiMobile),
  email: z.union([z.literal(""), z.email().max(254)]),
  startsAt: z.iso.datetime({ offset: true }),
  mode: z.enum(["online", "in-person"]), notes: z.string().trim().max(1000),
}).strict();
export type ExternalBookingInput = z.input<typeof externalBookingInput>;
export const availabilitySchema = z.object({
  id: z.string().uuid(), trainer_id: z.string().uuid(), day_of_week: z.number().int().min(0).max(6),
  start_time: z.string().regex(/^\d{2}:\d{2}:\d{2}$/), end_time: z.string().regex(/^\d{2}:\d{2}:\d{2}$/), active: z.boolean(),
});
export type TrainerAvailability = z.infer<typeof availabilitySchema>;
const savedSchema = z.object({ booking_id: z.string().uuid(), status: z.literal("confirmed"), starts_at: z.iso.datetime({ offset: true }), ends_at: z.iso.datetime({ offset: true }) });
export type SavedExternalBooking = z.infer<typeof savedSchema>;
export type ExternalBookingResult = { ok: true; booking: SavedExternalBooking } | { ok: false; message: string; uncertain: boolean };

export async function readTrainerAvailability(trainerId: string, request: typeof fetch = fetch) {
  const response = await request(`${EXTERNAL_SUPABASE_URL}/rest/v1/trainer_availability?select=id,trainer_id,day_of_week,start_time,end_time,active&trainer_id=eq.${trainerId}&active=eq.true&order=day_of_week,start_time&limit=100`, { headers: externalHeaders(), signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw new Error("تعذر تحميل أوقات العمل.");
  return z.array(availabilitySchema).parse(await response.json());
}

/** Weekly work windows are candidates, not a guarantee that a booking is still available. */
export function candidateTimes(windows: TrainerAvailability[], date: string, durationMinutes: number, at: Date) {
  if (!date || durationMinutes <= 0) return [];
  const day = new Date(`${date}T12:00:00+03:00`).getUTCDay();
  const times = new Set<string>();
  for (const window of windows.filter((item) => item.active && item.day_of_week === day)) {
    const start = Number(window.start_time.slice(0, 2)) * 60 + Number(window.start_time.slice(3, 5));
    const end = Number(window.end_time.slice(0, 2)) * 60 + Number(window.end_time.slice(3, 5));
    for (let minute = start; minute + durationMinutes <= end; minute += durationMinutes) {
      const time = `${String(Math.floor(minute / 60)).padStart(2, "0")}:${String(minute % 60).padStart(2, "0")}`;
      if (Date.parse(riyadhWallTimeToUtc(date, time)) > at.getTime()) times.add(time);
    }
  }
  return [...times].toSorted();
}

export async function persistExternalBooking(input: ExternalBookingInput, request: typeof fetch = fetch): Promise<ExternalBookingResult> {
  const data = externalBookingInput.parse(input);
  try {
    const response = await request(`${EXTERNAL_SUPABASE_URL}/rest/v1/rpc/create_booking`, {
      method: "POST", headers: externalHeaders(), signal: AbortSignal.timeout(20000),
      body: JSON.stringify({ p_trainer_id: data.trainerId, p_service_id: data.serviceId, p_full_name: data.fullName, p_phone: data.phone, p_email: data.email || null, p_starts_at: data.startsAt, p_mode: data.mode, p_notes: data.notes || null }),
    });
    const raw: unknown = await response.json();
    if (!response.ok) {
      const error = z.object({ message: z.string() }).safeParse(raw);
      if (error.success && error.data.message.includes("SLOT_UNAVAILABLE")) return { ok: false, uncertain: false, message: "هذا الموعد لم يعد متاحاً. اختر وقتاً آخر." };
      if (error.success && error.data.message.includes("SERVICE_NOT_FOUND")) return { ok: false, uncertain: false, message: "الخدمة لم تعد متاحة. اختر خدمة أخرى." };
      return { ok: false, uncertain: false, message: "تعذر حفظ الحجز. راجع البيانات وحاول لاحقاً." };
    }
    const saved = savedSchema.safeParse(raw);
    if (!saved.success || Date.parse(saved.data.starts_at) !== Date.parse(data.startsAt) || Date.parse(saved.data.ends_at) <= Date.parse(saved.data.starts_at)) return { ok: false, uncertain: true, message: "لم نستطع التحقق من نتيجة الحفظ. لا تعِد الطلب قبل مراجعة الحجز مع صاحب المنصة." };
    return { ok: true, booking: saved.data };
  } catch {
    return { ok: false, uncertain: true, message: "انقطع الاتصال أثناء الحفظ؛ قد يكون الحجز قد حُفظ. لا تعِد الطلب قبل مراجعة صاحب المنصة." };
  }
}

export function serviceModes(service: ExternalService) {
  return service.mode === "both" ? ["online", "in-person"] : service.mode === "online" || service.mode === "in-person" ? [service.mode] : [];
}