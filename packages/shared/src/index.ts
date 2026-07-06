import { z } from "zod";

export const ProviderSchema = z.enum(["manual", "garmin", "fitbit", "samsung_health"]);
export type Provider = z.infer<typeof ProviderSchema>;

export const HealthEventKindSchema = z.enum([
  "activity",
  "nutrition",
  "body_metric",
  "sleep",
  "recovery",
  "workout_session"
]);
export type HealthEventKind = z.infer<typeof HealthEventKindSchema>;

export const ProfileSchema = z.object({
  id: z.string(),
  displayName: z.string(),
  handle: z.string(),
  avatarUrl: z.string().url().optional(),
  heightCm: z.number().positive().optional(),
  weightKg: z.number().positive().optional(),
  timezone: z.string()
});
export type Profile = z.infer<typeof ProfileSchema>;

export const GroupRoleSchema = z.enum(["owner", "admin", "member"]);
export type GroupRole = z.infer<typeof GroupRoleSchema>;

export const GroupSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  members: z.array(z.object({ profile: ProfileSchema, role: GroupRoleSchema }))
});
export type Group = z.infer<typeof GroupSchema>;

export const HealthEventSchema = z.object({
  id: z.string(),
  profileId: z.string(),
  provider: ProviderSchema,
  kind: HealthEventKindSchema,
  occurredAt: z.string().datetime(),
  title: z.string(),
  metrics: z.record(z.union([z.string(), z.number(), z.boolean()])),
  notes: z.string().optional()
});
export type HealthEvent = z.infer<typeof HealthEventSchema>;

export const FoodLogSchema = z.object({
  id: z.string(),
  profileId: z.string(),
  loggedAt: z.string().datetime(),
  meal: z.string(),
  calories: z.number().int().nonnegative(),
  proteinG: z.number().nonnegative(),
  carbsG: z.number().nonnegative(),
  fatG: z.number().nonnegative(),
  notes: z.string().optional()
});
export type FoodLog = z.infer<typeof FoodLogSchema>;

export const RecommendationSchema = z.object({
  id: z.string(),
  profileId: z.string(),
  category: z.string(),
  priority: z.number().int().min(1).max(5),
  insight: z.string(),
  action: z.string()
});
export type Recommendation = z.infer<typeof RecommendationSchema>;

export const DashboardSummarySchema = z.object({
  profile: ProfileSchema,
  activeMinutes: z.number().int().nonnegative(),
  steps: z.number().int().nonnegative(),
  caloriesIn: z.number().int().nonnegative(),
  caloriesOut: z.number().int().nonnegative(),
  recoveryScore: z.number().int().min(0).max(100),
  sleepHours: z.number().nonnegative(),
  streakDays: z.number().int().nonnegative(),
  weeklyActivity: z.array(z.object({ day: z.string(), minutes: z.number().int().nonnegative(), calories: z.number().int().nonnegative() })),
  recommendations: z.array(RecommendationSchema)
});
export type DashboardSummary = z.infer<typeof DashboardSummarySchema>;

export const CreateFoodLogSchema = FoodLogSchema.omit({ id: true });
export type CreateFoodLog = z.infer<typeof CreateFoodLogSchema>;

export const CreateHealthEventSchema = HealthEventSchema.omit({ id: true });
export type CreateHealthEvent = z.infer<typeof CreateHealthEventSchema>;

export const sampleProfiles: Profile[] = [
  { id: "profile-samar", displayName: "Samar Khajuria", handle: "samar", heightCm: 178, weightKg: 78, timezone: "America/Vancouver" },
  { id: "profile-maya", displayName: "Maya Singh", handle: "maya", heightCm: 165, weightKg: 61, timezone: "America/Vancouver" },
  { id: "profile-aryan", displayName: "Aryan Patel", handle: "aryan", heightCm: 181, weightKg: 84, timezone: "America/Vancouver" }
];

const samarProfile = sampleProfiles[0]!;
const mayaProfile = sampleProfiles[1]!;
const aryanProfile = sampleProfiles[2]!;

export const sampleDashboard: DashboardSummary = {
  profile: samarProfile,
  activeMinutes: 74,
  steps: 12840,
  caloriesIn: 2180,
  caloriesOut: 2860,
  recoveryScore: 82,
  sleepHours: 7.4,
  streakDays: 12,
  weeklyActivity: [
    { day: "Mon", minutes: 42, calories: 410 },
    { day: "Tue", minutes: 65, calories: 590 },
    { day: "Wed", minutes: 36, calories: 360 },
    { day: "Thu", minutes: 74, calories: 680 },
    { day: "Fri", minutes: 55, calories: 510 },
    { day: "Sat", minutes: 91, calories: 820 },
    { day: "Sun", minutes: 48, calories: 450 }
  ],
  recommendations: [
    { id: "rec-hydration", profileId: "profile-samar", category: "Recovery", priority: 2, insight: "Your activity load is up 18% while sleep stayed steady.", action: "Keep tomorrow's run conversational and add electrolytes after lunch." },
    { id: "rec-protein", profileId: "profile-samar", category: "Nutrition", priority: 3, insight: "Protein is tracking below target on high-output days.", action: "Add a 30g protein anchor to dinner or your post-workout meal." }
  ]
};

export const sampleGroup: Group = {
  id: "group-early-risers",
  name: "Early Risers",
  description: "A private health circle for movement, food, and recovery goals.",
  members: [
    { profile: samarProfile, role: "owner" },
    { profile: mayaProfile, role: "member" },
    { profile: aryanProfile, role: "member" }
  ]
};

export const sampleEvents: HealthEvent[] = [
  { id: "event-run-1", profileId: "profile-samar", provider: "garmin", kind: "activity", occurredAt: new Date("2026-07-04T14:20:00.000Z").toISOString(), title: "Tempo run", metrics: { distanceKm: 7.2, durationMinutes: 38, averageHr: 148, calories: 620 }, notes: "Felt smooth after the first kilometer." },
  { id: "event-walk-1", profileId: "profile-maya", provider: "fitbit", kind: "activity", occurredAt: new Date("2026-07-04T18:10:00.000Z").toISOString(), title: "Waterfront walk", metrics: { distanceKm: 4.8, durationMinutes: 58, calories: 310 } },
  { id: "event-sleep-1", profileId: "profile-aryan", provider: "samsung_health", kind: "sleep", occurredAt: new Date("2026-07-04T07:00:00.000Z").toISOString(), title: "Sleep session", metrics: { hours: 7.9, deepSleepHours: 1.6, recoveryScore: 86 } }
];

export const normalizeActivityLoad = (events: HealthEvent[]) =>
  events.reduce((total, event) => {
    const duration = Number(event.metrics.durationMinutes ?? 0);
    const calories = Number(event.metrics.calories ?? 0);
    return total + duration * 1.2 + calories * 0.03;
  }, 0);
