---

name: e2e-testing
description: Design and build isolated, offline-deterministic Playwright E2E suites with loopback fakes, exhaustive state factories, and clean production/test boundaries.
---

# Building end-to-end tests

## Covers

- Writing deterministic, offline-safe Playwright E2E specs with loopback fakes (`127.0.0.1`) and zero external network calls.
- Keeping production `src/` strictly decoupled from E2E harness and spec code.
- Structuring multi-app monorepo E2E suites cleanly when adopting a shared E2E engine layout.

## Actions

0. Read any project-specific extension (`.nosta/skill-steps/e2e-testing.md`) and follow the repository's existing E2E conventions.
1. Isolate every E2E run from external networks: bind local service fakes to `127.0.0.1` and block all non-loopback browser requests in the Playwright fixture so suites stay deterministic offline.
2. Exercise real HTTP routes and rendered browser UI first; reserve test control-plane helpers strictly for DB inspection, clock/cron triggers, and migration checks.
3. Use async `spawn` rather than blocking `spawnSync` when launching child processes inside Playwright specs so tests never stall the event loop.
4. Enforce clean boundaries in lint: production `src/` must never import E2E packages or specs, and browser-side Playwright helpers should stay free of server/worker runtime imports.
5. Where your app has explicit state machines, consider registering an exhaustive `StateFactoryRegistry` that validates every declared state at startup so tests fail fast on state drift.
6. When structuring a multi-app monorepo with a shared E2E engine (optional pattern in `.nosta/standards/e2e-architecture.md`):
   - Keep shared runner, CLI discovery, browser fixture, network blocker, auth helpers, and loopback fakes in `packages/e2e/src/`.
   - Keep in-process domain doubles shared with unit tests in `packages/fixtures/`.
   - Keep each leaf app's `apps/<app>/e2e/` folder focused on declarative `config.ts`, `factories.ts`, optional `machines/*.ts`, and feature-scoped `specs/*.spec.ts`.
7. Run E2E suites timed via `nosta time -- <e2e-cmd>` and attach before/after Playwright PNG/WebP screenshots via `nosta proof capture-visual --phase <before|after> --key <key> --file <path> --viewport <WxH>` when shipping UI changes.

## Tools

| Tool                         | Responsible for                                                       |
| ---------------------------- | --------------------------------------------------------------------- |
| `nosta time -- <e2e-cmd>`    | Running and timing Playwright E2E suites                              |
| `nosta proof capture-visual` | Attaching Playwright before/after screenshot pairs to a `ProofBundle` |

## References

Project installs place standards under `.nosta/standards/<name>.md`; global installs place them under `~/.nosta/standards/<name>.md`.

| Document                               | Holds                                                                |
| -------------------------------------- | -------------------------------------------------------------------- |
| `.nosta/standards/e2e-architecture.md` | Optional monorepo E2E layer boundaries and core isolation invariants |
| `.nosta/standards/testing.md`          | Behaviour-first testing and avoiding false-green patterns            |
| `.nosta/standards/evidence.md`         | Attaching E2E and visual proofs to Ship subtabs                      |
