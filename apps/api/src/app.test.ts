import { describe, expect, it } from "vitest";
import { buildApp } from "./app";

describe("api app", () => {
  it("responds to the health check", async () => {
    const app = buildApp();
    const response = await app.inject({ method: "GET", url: "/health" });
    expect(response.statusCode).toBe(200);
    expect(response.json()).toMatchObject({ ok: true, service: "collaborative-health-api" });
  });

  it("rejects invalid food logs", async () => {
    const app = buildApp();
    const response = await app.inject({ method: "POST", url: "/v1/food-logs", payload: { meal: "", calories: -20 } });
    expect(response.statusCode).toBe(400);
  });
});
