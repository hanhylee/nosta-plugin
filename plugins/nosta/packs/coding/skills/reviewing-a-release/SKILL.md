---

name: reviewing-a-release
description: Assemble an explicit staging-to-main Release PR review on the single Ship tab (slot "ship"): cumulative difit diff, aggregated child proofs, risk classification, post-deploy checks, and rollback plan.
---

# Reviewing a release (`staging` → `main`)

## Covers

- Auditing staged changes accumulated on `staging` objectively before requesting explicit human approval (`approve_release`) to merge into `main` and deploy.
- Aggregating child Flow `ship` tabs (and legacy `proof` tabs), distinguishing proven behaviour, testable pre-merge gaps, and post-deploy-only checks.
- Publishing the consolidated release review onto the Flow's `difit` `diff` tab and single `ship` tab (`slot: "ship"`).

## Actions

1. Ensure every ticket included in the release is merged cleanly into `staging` (each having passed its unified Ship Review and timed gates) and that the Release PR (`staging` → `main`) is up to date with `origin/main` (`behindBy === 0`).
2. Run the repository's release checks (`nosta time -- <release-check-cmd>`) and classify cumulative release risk (`nosta classify-risk --repo <dir> --base origin/main --gate ship`).
3. Audit every changed surface objectively against `.nosta/standards/evidence.md`, classifying each item as:
   - **Proven** (backed by fresh runtime `ProofBundle` capture, matrix, trace, or visual proof at `HEAD`),
   - **Testable Pre-Merge Gap** (close this gap before requesting release approval), or
   - **Post-Deploy Only** (list explicitly with exact post-deploy verification commands).
4. Review any open escalations or deferred items so no unresolved blocker is hidden.
5. Sync the cumulative `difit` diff, aggregated child proofs (`aggregateChildProofs: true`), and timed check durations to the bound Flow (`nosta flow sync --json '<json>'`) and publish the single release `ship` tab (`slot: "ship"`, `style: "nosta-diagnostic"`, `guideRead: true`) via `nosta artifact guide` + `nosta artifact publish --json '<json>'`.
6. Pause at `approve_release` for explicit human sign-off before merging `staging` → `main` and deploying. Re-sync the release review whenever any new commit lands on `staging` before approval.

## Tools

| Tool                                                         | Responsible for                                                                              |
| ------------------------------------------------------------ | -------------------------------------------------------------------------------------------- |
| `nosta flow sync --json '<json>'` / `nosta artifact publish` | Syncing cumulative `difit` diffs, aggregated child proofs, checks, and the single `ship` tab |
| `nosta classify-risk` / `nosta run review`                   | Verifying release risk tier and running the unified Ship Review                              |
| `nosta time -- <cmd>`                                        | Running timed release checks                                                                 |

## References

Project installs place standards under `.nosta/standards/<name>.md`; global installs place them under `~/.nosta/standards/<name>.md`.

| Document                             | Holds                                                                        |
| ------------------------------------ | ---------------------------------------------------------------------------- |
| `.nosta/standards/evidence.md`       | Single `ship` tab `ProofBundle` audit, blast-radius proof, and ship rubric   |
| `.nosta/standards/flows.md`          | Permanent `staging` branch, risk-tiered shipping, and `staging → main` model |
| `.nosta/standards/pr-and-landing.md` | Merge preconditions and post-deploy verification                             |
