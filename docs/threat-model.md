---
reviewed: 2026-12-16
---
# Threat model

This covers a portfolio demo that scores fixture listings with a vision model and shows them in a read-only dashboard. It handles fake data only.

## Assets
- The vision endpoint: `score` sends listing images to the host in `OLLAMA_HOST`.
- The Telegram bot token: `alert` uses it only when `ALERT_LIVE_SEND=true`.
- The public repo: it must hold no private hostname, address or library name.

## Entry points / trust boundaries
- E1 Fixture files in `fixtures/`. The ingest stage parses them.
- E2 The vision endpoint's reply, which `score` stores as a number.
- E3 The dashboard API, which listens on `PORT` and serves the database and the fixture images.
- E4 The environment variables and the `.env` file the user exports.
- E5 Pull requests, CI and the pinned gate bundle.

## Threats
- T1 (E1, tampering) A malformed fixture breaks ingest or stores bad data.
- T2 (E2, tampering) A hostile endpoint returns text that is not a score.
- T3 (E3, information disclosure) Anyone who can reach the port reads every listing and image. The server sets no host, so it may listen on every interface.
- T4 (E3, information disclosure) The image route joins a stored path to the fixtures folder, so a bad stored path could read another file.
- T5 (E4, information disclosure) The bot token reaches a log or a commit.
- T6 (E5, information disclosure) A commit adds a private string to this public repo.
- T7 (E5, tampering) A compromised action or gate bundle runs code in CI.

## Mitigations
- T1 mitigated: `packages/core/src/normalize` validates each listing with Zod, and the ingest tests cover an invalid fixture.
- T2 mitigated: `packages/core/src/score/visionClient.ts` validates the reply before the score is stored.
- T3 accepted risk: the data is fake and the API is read-only, with no write routes. It is a demo, so the server has no login.
- T4 open: `packages/dashboard/server/index.ts` does not check that the joined path stays inside the fixtures folder. Only the ingest stage writes the stored path, and it takes the path from fixture files.
- T5 mitigated: `.env` is in `.gitignore`, `config/env.example` holds a placeholder, and `ALERT_LIVE_SEND` defaults to false.
- T6 mitigated: `scripts/check-forbidden-strings.mjs` scans the files and the history, and the supply-chain gate runs gitleaks.
- T7 mitigated: `.github/workflows/ci.yml` pins every action to a full SHA, and `.gates-pin` pins the bundle to a commit SHA.

## LLM / agent threats
This follows the OWASP 2026 LLM Top 10.
- T8 prompt injection (LLM01): a listing image or title could carry text that steers the vision model. The only output is a stored score, so the harm is a wrong rank. This is accepted risk.
- T9 sensitive information disclosure (LLM02): the demo sends only fake fixture images to the endpoint. A user who points it at real photos sends them to that host. This is accepted risk, and the README says the endpoint is yours to choose.
- T10 excessive agency (LLM06): the model has no tools and no write access. Not applicable.

Lethal trifecta: the pipeline holds two of three legs. It reads untrusted content (images and text) and has external communication (the vision call, and Telegram when `ALERT_LIVE_SEND=true`). It reads no private data, because the fixtures are fake. Real private data would complete the set.
