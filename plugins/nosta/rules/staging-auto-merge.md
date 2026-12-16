---
trigger: always_on
description: Verify evidence, reviews and live PR state before automatic staging merges.
---

# Automatic staging merges

Only auto-merge authorized deliveries to `staging`. Honor explicit custom approvals and branch protection. Promotion to `main` and production deployment require explicit owner approval through `release_review`. Never push directly to protected branches or bypass protection.

1. Branch from `origin/staging` in a task worktree. Before implementation, obtain independent Spec Review with zero open P1/P2 findings and owner approval for that exact revision.
2. After timed gates pass, draft the single Ship dossier. For each round, give one fresh, neutral, read-only reviewer the full base-to-HEAD diff, approved Spec with all references and the raw dossier, including underlying captures and gate output. Exclude author history, steering, prior findings and fix summaries.
   - Check completeness and adequacy for every applicable proof category. Compare approved and final UI captures at matching states, data and viewports.
   - P0 and P1 always block. P2 blocks in rounds 1 and 2 only. From round 3 onward, report every P2 as advisory. Missing, stale or insufficient required evidence always blocks, regardless of severity or round. After fixes, refresh gates and proof and review the entire build independently.
   - Verify the passing end-of-build review against the exact HEAD, base, approved Spec and current evidence. Ship and Land PR reuse that result without another reviewer. Publish the cumulative `difit` diff and the evidence on the single `ship` tab.
3. Open or reuse the PR. Verify the PR is open, ready, targets `staging`, matches the reviewed HEAD, is mergeable with `behindBy === 0`, has no unresolved reviews and has passed all required checks. Stop on failed, pending, unknown or stale results.
4. If HEAD or the base changes, refresh proof, rerun timed checks and independent review, and verify the new pair before merging.
5. Squash-merge with the verified head SHA as a precondition. Confirm the merge commit landed on `staging` before completing the Flow or removing the worktree.
