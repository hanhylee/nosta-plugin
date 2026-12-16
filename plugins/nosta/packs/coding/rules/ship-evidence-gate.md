---

trigger: always_on
description: Assemble primary ProofBundle ship evidence on the single Ship tab and pass one unified Ship Review.
---

# Assemble primary ProofBundle evidence on the single Ship tab

Follow `build-artifact` for layout and visual review of the Ship dossier. Publish the cumulative `difit` diff and primary `ProofBundle` captures matched to blast radius on the bound Flow’s `diff` and `ship` tabs before shipping to `staging`.

## Recommended evidence by change type

| Change type                       | Existing `ProofBundle` / primary evidence                                                                                                                    |
| :-------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Permissions, auth, multi-tenancy  | `command-trace` exercising a live HTTP **Permission Matrix** (`endpoints × roles/states`) covering scoped access plus `401`/`402`/`403`/CSRF/tenant denials. |
| Parity and ports                  | `command-trace` or structured **Parity Matrix** (`Match`, `Intentional divergence`, or `Missing` with issue link).                                           |
| UI and visual flows               | `visual-diff` pairing Approved UI Spike / baseline screenshots against final rendered states (`nosta proof capture-visual`).                                 |
| Performance and caching           | `latency-benchmark` (`nosta proof capture-bench`) measuring before vs. after `p50`/`p95` latency and query counts.                                           |
| Billing, metering, and migrations | `schema-diff` (`nosta proof capture-schema`) + `command-trace` proving reconciliation, idempotency, and upgrade/rollback safety.                             |

## Execution rules

1. After timed gates pass, draft the single Ship dossier. For each round, give one fresh, neutral, read-only reviewer the full base-to-HEAD diff, approved Spec with all references and the raw dossier, including underlying captures and gate output. Exclude author history, steering, prior findings and fix summaries.
2. Derive every applicable evidence category from the Spec, its references and the actual diff. Check completeness and adequacy separately. Inspect raw results for each claim, including failure cases. For UI changes, compare approved and final captures side by side for each matching screen, state, data set and viewport. Inspect layout, typography, controls, navigation, accessibility and interactions. Report missing pairs and unexplained differences.
3. P0 and P1 always block. P2 blocks in rounds 1 and 2 only. From round 3 onward, report every P2 as advisory. Missing, stale or insufficient required evidence always blocks, regardless of severity or round.
4. After fixes, refresh gates and proof and independently review the whole build again. Verify the passing end-of-build review against the exact HEAD, base, approved Spec and current evidence. Ship and Land PR reuse that result without another reviewer.
5. Re-run affected `nosta proof capture*` commands after behavior-changing commits so every proof matches the pushed `HEAD`.
6. Commit durable regression and matrix tests inside the repository test suite.
7. Record head and base SHAs, the clickable Flow URL and post-deploy-only checks. If HEAD or the base changes, refresh proof, rerun timed checks and independent review, and verify the new pair before merging. Follow the staging merge rule.
