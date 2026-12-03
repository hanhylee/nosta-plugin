---

name: cutting-a-pr-to-its-fix
description: Trim an open PR to its minimal root-cause fix: drop unrelated hunks and redundant tests, reuse existing repo code, and resolve conflicts or red checks.
---

# Cutting a PR to its minimal fix

## Covers

- Auditing an overgrown bug-fix PR and trimming it down to the minimal root-cause change.
- Dropping unrelated refactors, redundant helpers, and disproportionate test churn.
- Re-verifying the real user-facing reproduction, resolving conflicts, and syncing the clean diff.

## Actions

0. Read any project-specific extension (`.nosta/skill-steps/cutting-a-pr-to-its-fix.md`) first.
1. Read the repo's `AGENTS.md`, linked ticket, PR body, and full diff against `origin/<base>`.
2. Merge `origin/<base>` and resolve any conflicts cleanly (`landing-the-pr`).
3. State the exact root cause (`file:line`) from base code and verify every hunk in the diff directly serves that root cause.
4. Cut or revert hunks that are unrelated refactors, speculative fallbacks, unreachable branches, or unrequested features — filing useful cut items as separate follow-up tickets.
5. Search the repo for existing utilities or library calls that can replace newly introduced helpers.
6. Audit added tests (`testing.md`): keep tests that fail on base for the reported bug and pass on the branch; merge duplicate cases into parametrized tests and reuse existing fixtures.
7. Run an independent code review (`nosta run review` or a fresh read-only reviewer session) and timed tests and linters (`nosta time -- <cmd>`).
8. Reproduce the original user-facing fault before/after to verify the fix holds across every affected layer (attaching visual/command proof via `nosta proof capture` / `nosta proof capture-visual` when applicable).
9. Push the trimmed branch, update the PR description, sync the Flow diff (`nosta flow sync --json '<json>'`), and verify live PR checks and mergeability (`gh pr view` / `gh pr checks`).

## Tools

| Tool                                                 | Responsible for                                           |
| ---------------------------------------------------- | --------------------------------------------------------- |
| `nosta flow sync --json '<json>'`                    | Syncing the trimmed branch diff to the Flow               |
| `nosta time -- <cmd>`                                | Running timed tests and linters                           |
| `nosta run review`                                   | Auditing the trimmed diff for quality and residual issues |
| `gh pr view` / `gh pr checks`                        | Checking live PR checks, review notes, and mergeability   |
| `nosta proof capture` / `nosta proof capture-visual` | Capturing before/after reproduction proof                 |

## References

Project installs place standards under `.nosta/standards/<name>.md`; global installs place them under `~/.nosta/standards/<name>.md`.

| Document                             | Holds                                                 |
| ------------------------------------ | ----------------------------------------------------- |
| `.nosta/standards/pr-and-landing.md` | Minimal PR trimming checklist and conflict resolution |
| `.nosta/standards/diagnosis.md`      | Root-cause verification and sibling caller checks     |
| `.nosta/standards/testing.md`        | Smallest behaviour-proving tests                      |
| `.nosta/standards/evidence.md`       | Primary reproduction proof                            |
