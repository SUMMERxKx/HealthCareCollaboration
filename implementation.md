# Implementation Plan

## Summary

Collaborative Health starts as a split frontend/API monorepo with shared TypeScript schemas and a Postgres-ready SQL layer. Supabase and live wearable providers are intentionally deferred; the first milestone creates the product foundation, PWA shell, mock ingestion, collaboration flows, and security posture.

## Architecture

- `apps/web` renders the PWA dashboard, group collaboration surfaces, logging forms, and report views.
- `apps/api` exposes typed REST endpoints for auth stubs, profiles, groups, invites, logs, wearable samples, and reports.
- `packages/shared` owns cross-app schemas, provider types, and sample fixtures.
- `db/migrations` contains portable SQL for the future hosted Postgres database.

## Provider Strategy

The API uses mock wearable adapters first. Garmin, Fitbit, and Samsung Health are modeled behind provider identifiers and normalized health events so live OAuth integrations can be added later without reshaping the product.

## Security Strategy

- Validate request and response shapes with Zod.
- Use secure HTTP headers, CORS allowlists, and API rate limits.
- Keep auth modular so hosted auth can replace local stubs.
- Store sensitive provider tokens only in future server-side tables or secret stores.
- Model group access explicitly through memberships and roles.

## Tradeoffs

- Separate web and API apps add a little setup overhead, but make deployment, scaling, and backend testing clearer.
- Mock providers delay real ingestion validation, but unblock product and schema design before developer portals are ready.
- SQL migrations are written now even without Supabase so the data model remains reviewable and portable.
