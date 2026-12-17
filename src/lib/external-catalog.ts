import { z } from "zod";

const trainerSchema = z.object({
  id: z.string().uuid(), slug: z.string(), name_ar: z.string(), category: z.string(),
  city_ar: z.string().nullable(), image_url: z.string().nullable(), bio_ar: z.string().nullable(),
  active: z.boolean(), rating: z.coerce.number().nullable(),
});
const serviceSchema = z.object({
  id: z.string().uuid(), trainer_id: z.string().uuid(), name_ar: z.string(),
  duration_minutes: z.number().int().positive(), price_halalas: z.number().int().nonnegative(),
  active: z.boolean(), mode: z.string(),
});
export type ExternalTrainer = z.infer<typeof trainerSchema>;
export type ExternalService = z.infer<typeof serviceSchema>;
export type ExternalCatalog = {
  trainers: ExternalTrainer[];
  services: ExternalService[];
  error: string | null;
};

/** Only public catalog columns are requested; customer and booking reads are forbidden here. */
export async function readExternalCatalog(url: string, publishableKey: string, request: typeof fetch = fetch): Promise<ExternalCatalog> {
  try {
    const headers = { apikey: publishableKey, Accept: "application/json" };
    const [trainersResponse, servicesResponse] = await Promise.all([
      request(`${url}/rest/v1/trainers?select=id,slug,name_ar,category,city_ar,image_url,bio_ar,active,rating&active=eq.true&order=id&limit=100`, { headers, signal: AbortSignal.timeout(15000) }),
      request(`${url}/rest/v1/services?select=id,trainer_id,name_ar,duration_minutes,price_halalas,active,mode&active=eq.true&order=id&limit=100`, { headers, signal: AbortSignal.timeout(15000) }),
    ]);
    if (!trainersResponse.ok || !servicesResponse.ok) return { trainers: [], services: [], error: "تعذر تحميل المدربين والخدمات. حاول مرة أخرى لاحقاً." };
    const trainers = z.array(trainerSchema).safeParse(await trainersResponse.json());
    const services = z.array(serviceSchema).safeParse(await servicesResponse.json());
    if (!trainers.success || !services.success) return { trainers: [], services: [], error: "تحتاج بيانات المدربين والخدمات إلى مراجعة قبل عرضها." };
    return { trainers: trainers.data, services: services.data, error: null };
  } catch {
    return { trainers: [], services: [], error: "تعذر الاتصال لتحميل المدربين والخدمات. حاول مرة أخرى لاحقاً." };
  }
}