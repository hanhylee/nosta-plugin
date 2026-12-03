# Monorepo E2E Testing Architecture Pattern

Optional reference architecture for organizing end-to-end tests in a multi-app monorepo using a shared E2E engine package. Single-package repositories and repos with an established E2E layout do not need to adopt this folder structure.

---

## 1. Recommended Layer Boundaries

When adopting a shared monorepo E2E harness, keep reusable harness mechanics separate from per-app specs and state factories:

| Layer                    | Typical Location                 | Owns                                                                                                                               | Avoids                                                            |
| ------------------------ | -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| **Root runner config**   | `playwright.config.ts`           | Browser projects, base URL, `testMatch`, `webServer` invoking the shared E2E runner                                                | App business logic, fixtures, or fakes                            |
| **Shared E2E engine**    | `packages/e2e/src/`              | Stack runner, runtime config discovery, control plane, browser fixtures, network guard, auth helpers, loopback fakes (`127.0.0.1`) | App-specific SQL, domain tables, or static imports of leaf apps   |
| **In-process doubles**   | `packages/fixtures/`             | Domain doubles and data builders shared across unit, integration, and E2E tests                                                    | Playwright imports, live browsers, or network listeners           |
| **Leaf app config**      | `apps/<app>/e2e/config.ts`       | Declarative app manifest (`defineE2eConfig({ app, factories, actions })`) discovered at runtime                                    | Raw HTTP routing, fake servers, or sibling-app imports            |
| **Leaf state factories** | `apps/<app>/e2e/factories.ts`    | Exhaustive `StateFactoryRegistry` builders covering every declared state of the app's state machines                               | Stale/removed states or duplicated auth boilerplate               |
| **Leaf state machines**  | `apps/<app>/e2e/machines/*.ts`   | App-scoped state-machine definitions and helpers                                                                                   | HTTP routing or sibling-app imports                               |
| **Leaf feature specs**   | `apps/<app>/e2e/specs/*.spec.ts` | Feature-scoped HTTP and browser journeys importing `{ test, expect }` from the shared harness                                      | Calls to non-loopback networks or mega-specs mixing many features |

---

## 2. Core Isolation & Reliability Principles

These principles apply to any E2E suite, regardless of folder layout:

- **Zero production coupling**: Production `src/` code must never import E2E test packages or specs (enforce in boundary lint).
- **Zero external network calls**: Bind local fakes to `127.0.0.1` and block all non-loopback browser requests in Playwright so E2E tests remain deterministic and offline-safe.
- **Exhaustive state coverage**: Where explicit state machines exist, validate at startup that every declared state has a factory and no removed states remain.
- **Real surfaces first**: Exercise real HTTP routes and rendered browser UI first; reserve control-plane helpers strictly for DB inspection, clock/cron triggers, and migration checks.
- **No blocking child spawns**: Prefer async `spawn` over `spawnSync` inside Playwright E2E specs so tests never stall the event loop.
- **Keep browser helpers clean**: Avoid importing server or worker runtimes inside browser-side Playwright helpers.
