---

name: closing-a-node
description: Close an implementation milestone cleanly: run timed tests and linters, run fresh code/test/final reviews, sync with base, push, and update the bound Flow.
---

# Closing a milestone

## Covers

- Running targeted and full verification gates with measured wall-clock durations before push.
- Running fresh, independent code, test, and final reviews and fixing blocking findings.
- Syncing with `origin/<base>`, pushing the branch, and updating the bound Nosta Flow's Diff and Ship tabs.

## Actions

0. Read any project-specific extension (`.nosta/skill-steps/closing-a-node.md`) first.
1. Run the affected test suite and repo lint/typecheck gates via `nosta time -- <cmd>` so wall-clock timings are recorded.
2. Run any configured eval cases for prompt/agent changes (`running-evals`).
3. Run fresh, read-only code review (`nosta run review` or a clean read-only reviewer session) and test audit (`reviewing-new-tests`) on the branch diff. Fix in-scope findings as clean commits and re-run gates.
4. Sync with the latest base branch (`git fetch origin <base>` and merge `origin/<base>` if behind), verify there are no signature regressions or conflicts, and re-run required verification gates at the new `HEAD`.
5. Push the branch (`git push origin HEAD`).
6. Run a final independent review on the pushed branch until zero blocking (`P1`/`P2`) findings remain (keep review passes bounded; declining a blocking finding requires explicit owner confirmation and a concrete technical rationale).
7. Sync the cumulative diff and check results to the bound Nosta Flow (`nosta flow sync --json '<json>'`) and publish updated Ship subtabs (`proof`, `rollout`, `code-health`, `verdict`) via `nosta artifact guide` + `nosta artifact publish --json '<json>'`.
8. Proceed to `shipping-a-flow` when ready for ship approval.

## Tools

| Tool                                                                         | Responsible for                                                             |
| ---------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| `nosta time [--log <path>] [--category <name>] -- <cmd>`                     | Running tests, lint, and typecheck gates with recorded wall-clock durations |
| `nosta run review`                                                           | Running a fresh-context code review flow on the branch diff                 |
| `nosta flow sync --json '<json>'` / `nosta artifact publish --json '<json>'` | Syncing cumulative diffs, check timings, and Ship subtabs to the bound Flow |

## References

Project installs place standards under `.nosta/standards/<name>.md`; global installs place them under `~/.nosta/standards/<name>.md`.

| Document                                 | Holds                                                  |
| ---------------------------------------- | ------------------------------------------------------ |
| `.nosta/standards/build-and-refactor.md` | Worktree hygiene, merge sync, and incremental delivery |
| `.nosta/standards/code-review.md`        | Fresh review protocol, severities, and finding triage  |
| `.nosta/standards/testing.md`            | Behaviour-first test verification                      |
| `.nosta/standards/evidence.md`           | Diff and Ship subtab evidence standards                |
