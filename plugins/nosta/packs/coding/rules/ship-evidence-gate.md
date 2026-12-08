---

trigger: always_on
description: Assemble primary ProofBundle ship evidence on the single Ship tab and pass one unified Ship Review.
---

# Assemble primary ProofBundle evidence on the single Ship tab

Populate the bound Nosta Flow's `diff` (`difit`) and single `ship` tab (`slot: "ship"`) with real `ProofBundle` captures matched to blast radius before shipping to `staging` (or pausing for human approval on a `critical` risk zone).

## Recommended evidence by change type

| Change type                       | Existing `ProofBundle` / primary evidence                                                                                                                    |
| :-------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Permissions, auth, multi-tenancy  | `command-trace` exercising a live HTTP **Permission Matrix** (`endpoints × roles/states`) covering scoped access plus `401`/`402`/`403`/CSRF/tenant denials. |
| Parity and ports                  | `command-trace` or structured **Parity Matrix** (`Match`, `Intentional divergence`, or `Missing` with issue link).                                           |
| UI and visual flows               | `visual-diff` pairing Approved UI Spike / baseline screenshots against final rendered states (`nosta proof capture-visual`).                                 |
| Performance and caching           | `latency-benchmark` (`nosta proof capture-bench`) measuring before vs. after `p50`/`p95` latency and query counts.                                           |
| Billing, metering, and migrations | `schema-diff` (`nosta proof capture-schema`) + `command-trace` proving reconciliation, idempotency, and upgrade/rollback safety.                             |

## Execution rules

1. Run **one unified, fresh read-only Ship Review** (`nosta run review`) checking code quality, test rigor, and Ship proof completeness together until zero blocking (`P1`/`P2`) findings remain at the pushed `HEAD`.
2. Re-run affected `nosta proof capture*` commands after behavior-changing commits so every proof matches the pushed `HEAD`.
3. Commit durable regression and matrix tests inside the repository test suite.
4. Classify branch risk (`nosta classify-risk --base origin/staging --gate ship`): auto-merge non-critical tiers into `staging` when clean; pause with the clickable Flow URL and highlight post-deploy-only checks when `critical`.
