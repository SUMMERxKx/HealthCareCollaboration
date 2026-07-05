# Codex Working Notes

## Project Intent

Build a polished, secure, maintainable health collaboration platform with a web-first PWA experience and a separate backend API. The product should feel premium and calm, with the first screen acting like the actual app rather than a marketing page.

## Current Milestone

- Scaffold the repo and app architecture.
- Build a useful frontend shell with realistic health, nutrition, group, and report surfaces.
- Provide API endpoints backed by typed mock data.
- Add SQL migrations for the future hosted database.
- Keep provider integrations behind adapter interfaces until credentials are available.

## Engineering Guardrails

- Keep commits focused and authored only by the configured local git identity.
- Do not add AI co-author metadata.
- Do not commit secrets; use `.env.example` for required configuration.
- Prefer typed contracts from `packages/shared` across app boundaries.
- Treat health data as sensitive: validate inputs, minimize data exposure, and default to private group sharing.
