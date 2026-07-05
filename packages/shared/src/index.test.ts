import { describe, expect, it } from "vitest";
import { DashboardSummarySchema, normalizeActivityLoad, sampleDashboard, sampleEvents } from "./index";

describe("shared health contracts", () => {
  it("validates the dashboard fixture", () => {
    expect(DashboardSummarySchema.parse(sampleDashboard)).toEqual(sampleDashboard);
  });

  it("calculates activity load from normalized event metrics", () => {
    expect(normalizeActivityLoad(sampleEvents)).toBeGreaterThan(90);
  });
});
