---

trigger: always_on
description: Keep E2E tests isolated and cleanly separated from production code.
---

# Keep E2E tests isolated and cleanly separated from production code

Applies to repositories running Playwright or local full-stack E2E suites. When a monorepo uses the shared E2E engine layout (`packages/e2e/src/` and `apps/<app>/e2e/`), see `standards/e2e-architecture.md` (installed to `.nosta/standards/e2e-architecture.md` for project installs, or `~/.nosta/standards/e2e-architecture.md` for global installs).

## Core invariants

1. Never import E2E test packages or specs from production `src/` code.
2. Bind local fakes to `127.0.0.1` and block non-loopback network requests in browser E2E specs so suites stay deterministic offline.
3. Prefer async `spawn` over blocking `spawnSync` inside E2E specs.
4. Where a monorepo adopts the shared engine layout, keep harness plumbing in `packages/e2e/src/`, keep shared domain doubles in `packages/fixtures/`, and keep leaf app folders focused on declarative `config.ts`, exhaustive `factories.ts`, optional `machines/*.ts`, and feature `specs/*.spec.ts`.
