# Collaborative Health

Collaborative Health is a web-first PWA for friends, families, and small groups who want to improve fitness, nutrition, and recovery together. The first implementation uses mock wearable adapters and local API data so the product can move quickly before Supabase and provider credentials are connected.

## Stack

- `apps/web`: React, Vite, TypeScript, PWA manifest, Lucide icons, Recharts
- `apps/api`: Fastify, TypeScript, Zod validation, security headers, CORS, rate limits
- `packages/shared`: Shared schemas, DTOs, provider types, sample data
- `db`: Postgres-first SQL migrations ready for a hosted backend later

## Commands

```bash
pnpm install
pnpm dev
pnpm typecheck
pnpm test
pnpm build
```

## Local URLs

- Web app: `http://localhost:5173`
- API health check: `http://localhost:4000/health`

## Current Integration State

Wearable providers are mock-first. The code defines adapter boundaries for Garmin, Fitbit, and Samsung Health, but live OAuth credentials are not required for this milestone.
