<!-- last-reviewed: 2026-12-16 -->
# Agent guide: listing-vision-pipeline

A public TypeScript demo: ingest fixtures, score photos with a vision model, rank, alert and show a dashboard. It runs offline on fake data.

## Commands

- The gates: `bash scripts/gates.sh run --matching` runs every gate that matches this repo. CI and the pre-commit hook run the same command. The first run downloads the bundle pinned in `.gates-pin`.
- The tests: `npm test`. Install with `npm ci`.
- Set up once per clone: `git config core.hooksPath .githooks` (`npm install` does it). Never commit with `--no-verify`.

## Layout

- `packages/core/`: the stages (`ingest`, `normalize`, `score`, `rank`, `alert`) and the SQLite schema.
- `packages/dashboard/`: the read-only Hono API and the React UI.
- `fixtures/`: the fake listings. `config/env.example`: the settings to copy to `.env`.

## Rules

- Put no private hostname, IP address, internal library name or real marketplace name in this repo. It is public. `npm run check:secrets` checks this.
- A behavior change ships with a test that fails without it.
- This repo uses SQLite through Drizzle. If a Postgres migration appears, never edit an applied one, and start each with `set lock_timeout`.
- Do not add a dependency without asking. Do not add install scripts. Do not edit the ESLint config or `.npmrc` to make a run pass.
- Never edit a limit or a gate to make a run pass. Fix the code.

## React pack overrides

- `layout-domain-first`, `layout-public-api`: the dashboard client stays flat. It is one screen, and `layout-depth` leaves no room for folders under `packages/dashboard/client/src/`. The boundary rules are configured but match no folder.
- `server-state-query-only`: `packages/dashboard/client/src/listingsApi.ts` is the api layer and the only file that calls `fetch`. Its hook is hand-written. TanStack Query is not a dependency here; ask before you add it.
