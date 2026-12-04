---

trigger: always_on
description: Assemble primary ship evidence in Flow Diff and Ship subtabs before asking to ship.
---

# Assemble clear ship evidence before asking to ship

Populate the bound Nosta Flow's **Diff** and **Ship** subtabs (`proof`, `rollout`, `code-health`, `verdict`) with primary evidence matched to blast radius before requesting ship approval.

## Recommended evidence by change type

| Change type                       | Primary evidence                                                                                                                                              |
| :-------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Permissions, auth, multi-tenancy  | Live HTTP **Permission Matrix** (`endpoints × roles/states`) proving scoped access plus unauthorized, cross-tenant, unpaid, CSRF, and spoofed-header denials. |
| Parity and ports                  | Row-by-row **Parity Matrix** (`Match`, `Intentional divergence`, or `Missing` with issue link).                                                               |
| UI and visual flows               | Before/after screenshots or a short recording of rendered states synced to the Flow.                                                                          |
| Performance and caching           | Before vs after `p50`/`p95` latency and query-count table plus runtime telemetry proof.                                                                       |
| Billing, metering, and migrations | Reconciliation math, replay/idempotency proofs, and upgrade/rollback verification.                                                                            |

## Execution rules

1. Run an independent, fresh-context code review (for example via `nosta run review` or a clean read-only reviewer session) until zero blocking (`P1`/`P2`) findings remain at the pushed `HEAD` (`P3` findings are advisory).
2. Re-run affected proof after behaviour-changing commits so all evidence matches the pushed `HEAD`.
3. Commit durable regression and matrix tests inside the repository test suite.
4. Share the clickable Nosta Flow link in the ship message and highlight any post-deploy-only verification checks.
