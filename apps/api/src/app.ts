import cors from "@fastify/cors";
import helmet from "@fastify/helmet";
import rateLimit from "@fastify/rate-limit";
import { CreateFoodLogSchema, CreateHealthEventSchema, sampleDashboard, sampleEvents, sampleGroup, sampleProfiles, type FoodLog, type HealthEvent } from "@collab-health/shared";
import Fastify from "fastify";
import { nanoid } from "nanoid";
import { z } from "zod";

const foodLogs: FoodLog[] = [
  { id: "food-breakfast-1", profileId: "profile-samar", loggedAt: new Date("2026-07-04T16:30:00.000Z").toISOString(), meal: "Greek yogurt bowl", calories: 520, proteinG: 38, carbsG: 58, fatG: 14, notes: "Added blueberries and granola." }
];

const events: HealthEvent[] = [...sampleEvents];

export const buildApp = () => {
  const app = Fastify({ logger: true });

  app.register(helmet);
  app.register(rateLimit, { max: 120, timeWindow: "1 minute" });
  app.register(cors, { origin: process.env.WEB_ORIGIN ?? "http://localhost:5173" });

  app.get("/health", async () => ({ ok: true, service: "collaborative-health-api", timestamp: new Date().toISOString() }));
  app.get("/v1/me", async () => sampleProfiles[0]);
  app.get("/v1/dashboard", async () => sampleDashboard);
  app.get("/v1/groups", async () => [sampleGroup]);
  app.get("/v1/events", async () => events);

  app.post("/v1/events", async (request, reply) => {
    const parsed = CreateHealthEventSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.status(400).send({ error: "invalid_event", details: parsed.error.flatten() });
    }
    const created: HealthEvent = { ...parsed.data, id: `event-${nanoid(10)}` };
    events.unshift(created);
    return reply.status(201).send(created);
  });

  app.get("/v1/food-logs", async () => foodLogs);

  app.post("/v1/food-logs", async (request, reply) => {
    const parsed = CreateFoodLogSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.status(400).send({ error: "invalid_food_log", details: parsed.error.flatten() });
    }
    const created: FoodLog = { ...parsed.data, id: `food-${nanoid(10)}` };
    foodLogs.unshift(created);
    return reply.status(201).send(created);
  });

  app.post("/v1/auth/start", async (request, reply) => {
    const schema = z.object({ email: z.string().email(), provider: z.enum(["email", "google", "apple"]).default("email") });
    const parsed = schema.safeParse(request.body);
    if (!parsed.success) {
      return reply.status(400).send({ error: "invalid_auth_request", details: parsed.error.flatten() });
    }
    return reply.status(202).send({ status: "stubbed", message: "Auth provider wiring is ready for hosted identity integration.", email: parsed.data.email, provider: parsed.data.provider });
  });

  return app;
};
