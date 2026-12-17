import { describe, expect, it, vi } from "vitest";
import { readExternalCatalog } from "@/lib/external-catalog";

describe("External Supabase catalog boundary", () => {
  it("reads only public trainer and service tables with bounded requests", async () => {
    const request = vi.fn<typeof fetch>().mockImplementation(() => Promise.resolve(new Response("[]")));
    const result = await readExternalCatalog("https://example.supabase.co", "public-test-key", request);
    expect(result).toEqual({ trainers: [], services: [], error: null });
    expect(request).toHaveBeenCalledTimes(2);
    for (const [url, options] of request.mock.calls) {
      if (typeof url !== "string") throw new Error("Catalog URL must be a string");
      expect(url).toMatch(/\/rest\/v1\/(trainers|services)\?/);
      expect(url).toContain("limit=100");
      expect(options?.headers).toEqual({ apikey: "public-test-key", Accept: "application/json" });
    }
  });
  it("does not replace denied reads with demo records", async () => {
    const request = vi.fn<typeof fetch>().mockResolvedValue(new Response("{}", { status: 403 }));
    const result = await readExternalCatalog("https://example.supabase.co", "public-test-key", request);
    expect(result.trainers).toEqual([]);
    expect(result.services).toEqual([]);
    expect(result.error).not.toBeNull();
  });
  it("rejects invalid remote prices rather than offering an invalid service", async () => {
    const request = vi.fn<typeof fetch>()
      .mockResolvedValueOnce(new Response("[]"))
      .mockResolvedValueOnce(new Response(JSON.stringify([{ id: "00000000-0000-4000-8000-000000000001", trainer_id: "00000000-0000-4000-8000-000000000002", name_ar: "جلسة", duration_minutes: 60, price_halalas: -100, active: true, mode: "online" }])));
    const result = await readExternalCatalog("https://example.supabase.co", "public-test-key", request);
    expect(result.error).not.toBeNull();
    expect(result.services).toEqual([]);
  });
});