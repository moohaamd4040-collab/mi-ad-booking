import { describe, expect, it } from "vitest";
import { applyFilters, depositBreakdown, emptyFilters } from "@/lib/booking";
import { trainers } from "@/components/miad/data";

describe("deposit", () => {
  it("200 SAR session needs 50 deposit and leaves 150", () => {
    expect(depositBreakdown(200)).toEqual({ price: 200, deposit: 50, remaining: 150 });
  });
});

describe("filters", () => {
  it("city filter keeps only Jeddah trainer", () => {
    expect(applyFilters(trainers, { ...emptyFilters, city: "جدة" }).map((t) => t.id)).toEqual(["sara"]);
  });
  it("max price 200 excludes 220 and 300 sessions", () => {
    expect(applyFilters(trainers, { ...emptyFilters, maxPrice: 200 }).map((t) => t.id)).toEqual(["ahmed", "noura"]);
  });
  it("online-only excludes nobody offering online", () => {
    expect(applyFilters(trainers, { ...emptyFilters, mode: "online" })).toHaveLength(4);
  });
  it("verified demo filter excludes the trainer without a demo badge", () => {
    expect(applyFilters(trainers, { ...emptyFilters, verifiedOnly: true }).map((t) => t.id)).toEqual(["ahmed", "sara", "noura"]);
  });
  it("soonest sorting puts today before tomorrow and later appointments", () => {
    expect(applyFilters(trainers, { ...emptyFilters, soonest: true }).map((t) => t.nextDay)).toEqual([0, 0, 1, 2]);
  });
});
