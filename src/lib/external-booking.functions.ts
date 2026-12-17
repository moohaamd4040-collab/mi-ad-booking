import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { externalBookingInput, persistExternalBooking, readTrainerAvailability, candidateTimes, serviceModes, type ExternalBookingInput } from "./external-booking";
import { readExternalCatalog } from "./external-catalog";
import { EXTERNAL_SUPABASE_URL, EXTERNAL_SUPABASE_PUBLISHABLE_KEY } from "./external-supabase";
import { riyadhDateKey, formatRiyadhTime } from "./riyadh-time";

export const getTrainerAvailability = createServerFn({ method: "GET" })
  .inputValidator((input: { trainerId: string }) => z.object({ trainerId: z.string().uuid() }).parse(input))
  .handler(async ({ data }) => {
    try { return { windows: await readTrainerAvailability(data.trainerId), error: null }; }
    catch { return { windows: [], error: "تعذر تحميل أوقات عمل المدرب. حاول لاحقاً." }; }
  });

export const saveExternalBooking = createServerFn({ method: "POST" })
  .inputValidator((input: ExternalBookingInput) => { externalBookingInput.parse(input); return input; })
  .handler(async ({ data }) => {
    const catalog = await readExternalCatalog(EXTERNAL_SUPABASE_URL, EXTERNAL_SUPABASE_PUBLISHABLE_KEY);
    const service = catalog.services.find((item) => item.id === data.serviceId && item.trainer_id === data.trainerId);
    if (!service || !catalog.trainers.some((item) => item.id === data.trainerId) || !serviceModes(service).includes(data.mode)) return { ok: false, uncertain: false, message: "المدرب أو الخدمة أو طريقة الجلسة غير متاحة." };
    try {
      const windows = await readTrainerAvailability(data.trainerId);
      const times = candidateTimes(windows, riyadhDateKey(data.startsAt), service.duration_minutes, new Date());
      if (!times.includes(formatRiyadhTime(data.startsAt, "en-GB"))) return { ok: false, uncertain: false, message: "اختر موعداً مستقبلياً ضمن أوقات عمل المدرب." };
    } catch { return { ok: false, uncertain: false, message: "تعذر التحقق من أوقات عمل المدرب. لم نرسل طلب الحجز." }; }
    return persistExternalBooking(data);
  });