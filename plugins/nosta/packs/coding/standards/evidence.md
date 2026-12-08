# Ship Evidence and Merge Proof Standard

Reference guide for assembling primary proof into the **single Flow Ship tab (`slot: "ship"`)**, auditing blast radius inside the unified Ship Review, and verifying release readiness before merging to `staging` or promoting `staging` → `main`.

A reviewer should be able to assess safety from the single **Ship** tab (`slot: "ship"`) using Nosta's existing `ProofBundle` components — without hunting across subtabs or guessing whether critical paths actually ran.

---

## 1. Core Ship Evidence Principles

- **Use existing `ProofBundle` components inside one `ship` tab**: Do not invent custom proof chrome or split evidence across `proof`/`rollout`/`code-health`/`verdict` subtabs. Assemble primary runtime proof with `nosta proof capture|capture-visual|capture-schema|capture-bench` (`command-trace`, `visual-diff`, `schema-diff`, `latency-benchmark`, plus auto-carried `spec-diagrams`) and publish to `slot: "ship"` (legacy `slot: "proof"` remains readable for historical flows).
- **Match proof to blast radius**:
  - **High risk** (auth, permissions, billing, stored data, core request hot paths): End-to-end or live boundary proof covering both positive and negative cases.
  - **Medium risk** (single feature, CLI command, tool, or non-global route): Live trace, E2E test, or command capture exercising the changed path.
  - **Low risk** (copy, minor layout, isolated additive helpers): Code read and standard timed checks.
- **Keep proof fresh**: Re-run affected proofs after behaviour-changing commits so evidence matches the pushed `HEAD`.
- **Be honest about live-only gaps**: List any checks that can only run post-deploy under **Unverified Pre-Deploy Items** with exact post-deploy verification commands.
- **Sync to the Flow**: Sync cumulative `difit` `diff` (`nosta flow sync`) and publish the single `ship` tab (`nosta artifact publish --slot ship --proof-file <bundle.json>`).

---

## 2. Evidence Strategy by Change Type

Select every category that applies to the change:

| Change type                          | Recommended proof artifact                         | What to prove                                                                                                     |
| ------------------------------------ | -------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| **Permissions, auth, multi-tenancy** | **Permission Matrix** (`endpoints × roles/states`) | Allowed scoped access plus denials (`401`, `403`, `402`, CSRF, spoofed headers, cross-tenant isolation)           |
| **Feature parity & ports**           | **Parity Matrix** (`capabilities × ref vs target`) | Each surface marked `Match`, `Intentional divergence`, or `Missing` (with follow-up issue)                        |
| **UI, UX, and visual flows**         | **`visual-diff` (`capture-visual`) screenshots**   | Approved Spec spike vs final implementation across key states (loading, populated, empty, error, narrow viewport) |
| **Performance, latency, caching**    | **`latency-benchmark` (`capture-bench`) metrics**  | Measured `p50`/`p95` latency, query/round-trip counts, cache isolation/invalidation, and runtime observability    |
| **Billing, metering, spend math**    | **Reconciliation & failure-mode matrix**           | Usage vs computed cost/credits, replay idempotency, webhook ordering, pre-spend limits, error/teardown handling   |
| **Schema, migrations, backfills**    | **`schema-diff` (`capture-schema`) + rollback**    | Idempotent migration on fresh and populated snapshots, legacy-row safety, bounded backfill dry-run, rollback plan |
| **Bug fixes**                        | **`command-trace` before/after reproduction**      | Exact failing input reproduced before fix, root-cause fix at source, same input verified green after fix          |
| **Refactors**                        | **Equivalence & caller-reach `command-trace`**     | Repo-wide caller check (`git grep`), existing behaviour tests green, obsolete files/imports cleaned up            |
| **External services, CLIs, deploys** | **Live `command-trace` probe & rollout checklist** | Real non-mocked probes against reachable endpoints/CLIs plus post-deploy verification steps                       |

Commit durable matrix tests (Permission, Parity, Reconciliation) inside the repository's test suite rather than keeping them only in temporary scripts.

---

## 3. Single Flow Ship Tab (`slot: "ship"`)

Everything needed to audit a merge into `staging` (or a `staging` → `main` release) lives on **one flat `ship` tab** (`slot: "ship"`):

1. **Unified Ship Review & Risk Verdict**: `Open: P1 0 · P2 0 · P3 <n>`, reviewer model, `HEAD` SHA, and `nosta classify-risk --base origin/staging --gate ship` tier (`leaf`/`medium` auto-ship to `staging`; `critical` pauses for human approval).
2. **Primary `ProofBundle` Proof**: Rendered via Nosta's built-in proof components (`command-trace`, `visual-diff`, `schema-diff`, `latency-benchmark`, plus auto-carried `spec-diagrams`) matching the Proof Plan in the Spec.
3. **Timed Baseline Gates**: Compact table of required lint, typecheck, and test commands with measured wall-clock durations (`nosta time`).
4. **File Tree, Rollout & Unverified Pre-Deploy Items**: Nested File Tree (`+`/`~`/`-`, `Data migrations:`), rollback steps, and any post-deploy checks that could not run locally.

---

## 4. Blast-Radius & Proof Audit (Inside the Unified Ship Review)

Blast-radius and proof freshness are audited inside the single unified Ship Review (`nosta run review`) rather than a separate review pass:

1. **Discover real blast radius from code**: Trace changed functions, routes, schemas, shared constants, middleware, and config flags across callers and sibling repos (`git grep`).
2. **Verify proof freshness**: Confirm each `ProofBundle` item actually traversed the changed code path at or equivalent to the current `HEAD` (flag stale captures and unverified claims as `P1`/`P2`).
3. **Probe real boundaries**: For high-risk boundaries (installs, egress, auth, local hooks, non-interactive CLIs, fail-closed parsers), require live boundary probes over mocked unit tests.
4. **Return clear verdict**: Include proof coverage in the unified verdict (`P1: 0 / P2: 0` when every High/Medium surface has valid fresh proof; otherwise list each unproved surface and the minimal proof that closes it).

---

## 5. Pre-Ship Readiness Dimensions

Before shipping a branch to `staging` (or approving a `critical` PR / `staging` → `main` release), evaluate these four dimensions:

| Dimension   | Focus areas                                                                                                                              |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| **`shape`** | Architecture cohesion, reuse of existing code/libraries, root-cause fixes, tight PR scope, behaviour-focused tests, clear naming         |
| **`ux`**    | Design-system consistency, clean component/state separation, responsive states (loading/empty/error/rollback), visual polish, parity     |
| **`risk`**  | Blast radius, regression isolation across callers and failure modes, fresh non-test proof matching `HEAD`, safe rollout/rollback         |
| **`data`**  | Schema/storage discipline, query efficiency and indexing, measured latency/caps, deterministic-first automation, billing/metering safety |

- **Ready to ship**: Zero `P1` and zero in-scope `P2` findings; proof is fresh and verified. (`leaf`/`medium` auto-merges into `staging`; `critical` pauses for human approval.)
- **Needs iteration**: Actionable `P1`/`P2` findings with concrete `file:line` or proof citations and fixes.
- **Needs human decision**: Genuine design trade-off requiring owner judgment.
