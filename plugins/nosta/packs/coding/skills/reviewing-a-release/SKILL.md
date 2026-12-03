---

name: reviewing-a-release
description: Assemble a release review before shipping: cumulative diff, blast-radius evidence audit, risk classification, post-deploy checks, and rollback plan.
---

# Reviewing a release

## Covers

- Auditing staged or multi-branch changes objectively before requesting release/ship approval.
- Distinguishing proven behaviour, testable pre-merge gaps, and post-deploy-only checks.
- Publishing the consolidated release review to the Flow's Diff and Ship tabs.

## Actions

1. Ensure every branch included in the release is merged cleanly into the target integration/release branch (or cleanly up-to-date against `origin/<base>`) and passes its independent code review and risk classification (`nosta classify-risk`).
2. Run the repository's release checks (`nosta time -- <release-check-cmd>`).
3. Audit every changed surface objectively against `.nosta/standards/evidence.md`, classifying each item as:
   - **Proven** (backed by fresh runtime capture, matrix, trace, or visual proof at `HEAD`),
   - **Testable Pre-Merge Gap** (close this gap before requesting release approval), or
   - **Post-Deploy Only** (list explicitly with exact post-deploy verification commands).
4. Review any open escalations or deferred items so no unresolved blocker is hidden.
5. Sync the cumulative diff and check durations to the bound Flow (`nosta flow sync --json '<json>'`) and publish the release review across the Flow Ship subtabs (`verdict`, `proof`, `code-health`, `rollout`) via `nosta artifact guide` + `nosta artifact publish --json '<json>'`.
6. Re-sync the release review whenever any new commit lands before approval.

## Tools

| Tool                                                         | Responsible for                                                                                   |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------- |
| `nosta flow sync --json '<json>'` / `nosta artifact publish` | Syncing cumulative diffs, checks, and Ship subtabs (`verdict`, `proof`, `code-health`, `rollout`) |
| `nosta classify-risk` / `nosta run review`                   | Verifying release risk tier and running fresh-context review flows                                |
| `nosta time -- <cmd>`                                        | Running timed release checks                                                                      |

## References

Project installs place standards under `.nosta/standards/<name>.md`; global installs place them under `~/.nosta/standards/<name>.md`.

| Document                                | Holds                                                       |
| --------------------------------------- | ----------------------------------------------------------- |
| `.nosta/standards/evidence.md`          | Release evidence audit, blast-radius proof, and ship rubric |
| `.nosta/standards/council-and-flows.md` | Multi-branch release flows and risk-tiered shipping         |
| `.nosta/standards/pr-and-landing.md`    | Merge preconditions and post-deploy verification            |
