---

name: e2e-testing
description: Offline-deterministic Playwright E2E: loopback fakes, state factories, clean boundaries.
---

## Covers

- Offline Playwright E2E, `src/` decoupling, optional monorepo layout.

## Actions

0. Read `.nosta/skill-steps/e2e-testing.md`; follow repo E2E conventions.
1. Offline isolation: bind fakes to `127.0.0.1`; block non-loopback requests in Playwright fixture.
2. Hit real HTTP routes + rendered UI first; limit control-plane helpers to DB inspection, clock/cron triggers, migration checks.
3. Spawn children w/ async `spawn` (never blocking `spawnSync`) so event loop never stalls.
4. Lint boundaries: production `src/` never imports E2E packages/specs; browser helpers never import server/worker runtimes.
5. Explicit state machines: register exhaustive `StateFactoryRegistry` validating all declared states at startup (fail fast on drift).
6. Optional monorepo engine (`e2e-architecture.md`): `packages/e2e/src/` (runner, CLI discovery, browser fixture, network blocker, auth, loopback fakes); `packages/fixtures/` (in-process doubles shared w/ unit tests); `apps/<app>/e2e/` (`config.ts`, `factories.ts`, optional `machines/*.ts`, `specs/*.spec.ts`).
7. Run timed (`nosta time`); attach UI PNG/WebP pairs (`nosta proof capture-visual --phase <before|after> --key <key> --file <path> --viewport <WxH>`).

## Tools

| Tool                         | For                 |
| ---------------------------- | ------------------- |
| `nosta time -- <e2e-cmd>`    | Timed E2E           |
| `nosta proof capture-visual` | `ProofBundle` pairs |

## References

Proj `.nosta/standards/<name>.md`; global `~/.nosta/standards/<name>.md`.

| Doc                                    | Holds                 |
| -------------------------------------- | --------------------- |
| `.nosta/standards/e2e-architecture.md` | Monorepo, isolation   |
| `.nosta/standards/testing.md`          | Tests, no false-green |
| `.nosta/standards/evidence.md`         | Visual proof (`ship`) |
