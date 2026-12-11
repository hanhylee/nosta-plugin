---
trigger: always_on
description: Classify and ship work to staging through risk-zones tiers, pausing on critical risk zones.
---

# Risk-gated shipping to staging

Use the repository's `.nosta/risk-zones.yaml` classification when shipping verified ticket branches to the permanent `staging` branch. Promote `staging` to `main` + deploy only through an explicit Release PR (`release_review`).

## Lifecycle

- **1 Human Gate (`spec`):** Ground in live code, run a fresh read-only objective Spec Review (`P1/P2 = 0`) for `medium`/`critical` or cross-boundary specs (optional on small single-surface `leaf` changes), and confirm explicit owner approval (`Go`) on the `spec` tab before building.
- **Worktree Build (off `origin/staging`):** Implement on a fresh branch off `origin/staging`, run timed repo gates, and capture `ProofBundle` evidence for the single `ship` tab (`slot: "ship"`).
- **1 Unified Ship Review (`review`):** One fresh read-only reviewer checks code quality, test rigor, and Ship proof completeness together against the approved Spec.

## Risk tiers (`--base origin/staging --gate ship`)

Run `nosta classify-risk --repo <worktree> --base origin/staging --gate ship` after timed gates and the unified Ship Review pass with zero `P1`/`P2` findings:

- **`leaf` / `medium` (non-critical):** Confirm `mergeability === "mergeable"` and `behindBy === 0` against `staging`, squash-merge automatically into `staging`, publish the final verdict on the single `ship` tab, remove the worktree, and mark the Flow `complete`.
- **`critical` (`hitl`):** Never auto-merge. Publish the `difit` `diff` and single `ship` tab (`slot: "ship"`), pause for explicit owner approval with the clickable Flow URL, and merge into `staging` only after human sign-off.
- **Release (`staging` → `main` + deploy):** Always an explicit human-approved Release PR via `release_review`.
