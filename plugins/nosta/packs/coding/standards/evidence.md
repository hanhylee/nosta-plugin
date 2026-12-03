# Ship Evidence and Merge Proof Standard

Reference guide for assembling primary non-baseline ship evidence, auditing blast radius, and verifying release readiness before shipping.

A reviewer should be able to assess safety and approve a release from the Flow **Ship** tab with clear, verifiable evidence — without guessing whether critical paths actually ran.

---

## 1. Core Ship Evidence Principles

- **Primary proof over bare gate counts**: Lint, typecheck, and unit-test counts belong in **Code Health (`code-health`)**; high- and medium-risk behaviour claims in **Proof (`proof`)** should link to real runtime proof (matrices, live traces, command outputs, schema diffs, benchmarks, or visual captures) recorded at the current `HEAD`.
- **Match proof to blast radius**:
  - **High risk** (auth, permissions, billing, stored data, core request hot paths): End-to-end or live boundary proof covering both positive and negative cases.
  - **Medium risk** (single feature, CLI command, tool, or non-global route): Live trace, E2E test, or command capture exercising the changed path.
  - **Low risk** (copy, minor layout, isolated additive helpers): Code read and standard checks.
- **Keep proof fresh**: Re-run affected proofs after behaviour-changing commits so evidence matches the pushed `HEAD`.
- **Be honest about live-only gaps**: List any checks that can only run post-deploy under **Unverified Pre-Deploy Items** with exact post-deploy verification commands.
- **Sync to the Flow**: Publish `proof`, `rollout`, and `code-health` subtabs alongside cumulative `diff` via `nosta flow sync`, `nosta artifact publish`, and `nosta proof capture|capture-visual|capture-schema|capture-bench`.

---

## 2. Evidence Strategy by Change Type

Select every category that applies to the change:

| Change type                          | Recommended proof artifact                         | What to prove                                                                                                     |
| ------------------------------------ | -------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| **Permissions, auth, multi-tenancy** | **Permission Matrix** (`endpoints × roles/states`) | Allowed scoped access plus denials (`401`, `403`, `402`, CSRF, spoofed headers, cross-tenant isolation)           |
| **Feature parity & ports**           | **Parity Matrix** (`capabilities × ref vs target`) | Each surface marked `Match`, `Intentional divergence`, or `Missing` (with follow-up issue)                        |
| **UI, UX, and visual flows**         | **Before/After screenshots or short recording**    | Rendered screens across key states (loading, populated, empty, error/unauthorized, narrow viewport if affected)   |
| **Performance, latency, caching**    | **Before vs After metrics + telemetry**            | Measured `p50`/`p95` latency, query/round-trip counts, cache isolation/invalidation, and runtime observability    |
| **Billing, metering, spend math**    | **Reconciliation & failure-mode matrix**           | Usage vs computed cost/credits, replay idempotency, webhook ordering, pre-spend limits, error/teardown handling   |
| **Schema, migrations, backfills**    | **Upgrade & rollback proof**                       | Idempotent migration on fresh and populated snapshots, legacy-row safety, bounded backfill dry-run, rollback plan |
| **Bug fixes**                        | **Before/After reproduction + diagnosis**          | Exact failing input reproduced before fix, root-cause fix at source, same input verified green after fix          |
| **Refactors**                        | **Equivalence & caller-reach proof**               | Repo-wide caller check (`git grep`), existing behaviour tests green, obsolete files/imports cleaned up            |
| **External services, CLIs, deploys** | **Live probe log & rollout checklist**             | Real non-mocked probes against reachable endpoints/CLIs plus post-deploy verification steps                       |

Commit durable matrix tests (Permission, Parity, Reconciliation) inside the repository's test suite rather than keeping them only in temporary scripts.

---

## 3. Flow Ship Subtabs

| Subtab (`slot`)   | Purpose                                                                                                           |
| ----------------- | ----------------------------------------------------------------------------------------------------------------- |
| **`proof`**       | Risk-to-mitigation summary, domain matrices, live command/trace/visual captures, and unverified post-deploy items |
| **`rollout`**     | Blast-radius rating, deploy order, post-deploy verification probes, monitoring signals, and rollback steps        |
| **`code-health`** | Concise baseline gate summary with timed durations (`nosta time`), fresh review results, and codified findings    |

---

## 4. Merge-Evidence & Release Audits

When auditing blast radius and proof coverage before merge (in a clean, read-only review session):

1. **Discover real blast radius from code**: Trace changed functions, routes, schemas, shared constants, middleware, and config flags across callers and sibling repos (`git grep`).
2. **Verify proof freshness**: Confirm each proof actually traversed the changed code path at or equivalent to the current `HEAD` (flag stale captures and unverified claims).
3. **Probe real boundaries**: For high-risk boundaries (installs, egress, auth, local hooks, non-interactive CLIs, fail-closed parsers), prefer direct live boundary probes over mocked unit tests.
4. **Return clear verdict**: `enough` (every High/Medium surface has valid proof) or `missing` (list each unproved surface and the minimal proof that closes it).

---

## 5. Pre-Ship Readiness Dimensions

Before approving a branch or release for ship, evaluate these four dimensions:

| Dimension   | Focus areas                                                                                                                              |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| **`shape`** | Architecture cohesion, reuse of existing code/libraries, root-cause fixes, tight PR scope, behaviour-focused tests, clear naming         |
| **`ux`**    | Design-system consistency, clean component/state separation, responsive states (loading/empty/error/rollback), visual polish, parity     |
| **`risk`**  | Blast radius, regression isolation across callers and failure modes, fresh non-test proof matching `HEAD`, safe rollout/rollback         |
| **`data`**  | Schema/storage discipline, query efficiency and indexing, measured latency/caps, deterministic-first automation, billing/metering safety |

- **Ready to ship**: Zero `P1` and zero in-scope `P2` findings; proof is fresh and verified.
- **Needs iteration**: Actionable `P1`/`P2` findings with concrete `file:line` or proof citations and fixes.
- **Needs human decision**: Genuine design trade-off requiring owner judgment.
