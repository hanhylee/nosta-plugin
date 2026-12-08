---

name: closing-a-node
description: Close an implementation milestone cleanly: run timed tests and linters, run one unified fresh Ship Review, sync with origin/staging, push, and update the bound Flow Diff and single Ship tab.
---

# Closing a milestone

## Covers

- Running targeted and full verification gates with measured wall-clock durations before push.
- Running **one unified, fresh, read-only Ship Review** (covering code quality, test rigor, and Ship proof freshness) and fixing blocking findings.
- Syncing with `origin/staging`, pushing the branch, and updating the bound Nosta Flow's `difit` `diff` tab and single `ship` tab (`slot: "ship"`).

## Actions

0. Read any project-specific extension (`.nosta/skill-steps/closing-a-node.md`) first.
1. Run the affected test suite and repo lint/typecheck gates via `nosta time -- <cmd>` so wall-clock timings are recorded.
2. Run any configured eval cases for prompt/agent changes (`running-evals`).
3. Capture primary `ProofBundle` evidence (`nosta proof capture|capture-visual|capture-schema|capture-bench`) for every High/Medium changed surface at the current `HEAD`.
4. Sync with the latest `origin/staging` (`git fetch origin staging` and merge `origin/staging` if behind), verify there are no signature regressions or conflicts, and re-run required verification gates at the new `HEAD`.
5. Run **one unified, fresh, read-only Ship Review** (`nosta run review` — auditing production code, added/changed tests, and Ship proof freshness together) until zero blocking (`P1`/`P2`) findings remain. Fix in-scope findings cleanly, refresh affected proofs, re-run timed gates, and keep review passes bounded (declining a blocking finding requires explicit owner confirmation and a concrete technical rationale).
6. Push the branch (`git push origin HEAD`).
7. Sync the cumulative `difit` diff and timed check results to the bound Nosta Flow (`nosta flow sync --json '<json>'`) and publish the single `ship` tab (`slot: "ship"`, `--proof-file <bundle.json>`) via `nosta artifact guide` + `nosta artifact publish --json '<json>'`.
8. Proceed to `shipping-a-flow` to classify risk (`nosta classify-risk --base origin/staging --gate ship`) and either auto-merge (`leaf`/`medium`) into `staging` or pause for human approval (`critical`).

## Tools

| Tool                                                                         | Responsible for                                                              |
| ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| `nosta time [--log <path>] [--category <name>] -- <cmd>`                     | Running tests, lint, and typecheck gates with recorded wall-clock durations  |
| `nosta run review`                                                           | Running the single unified fresh-context Ship Review flow on the branch diff |
| `nosta flow sync --json '<json>'` / `nosta artifact publish --json '<json>'` | Syncing cumulative `difit` diffs, check timings, and the single `ship` tab   |

## References

Project installs place standards under `.nosta/standards/<name>.md`; global installs place them under `~/.nosta/standards/<name>.md`.

| Document                                 | Holds                                                      |
| ---------------------------------------- | ---------------------------------------------------------- |
| `.nosta/standards/build-and-refactor.md` | Worktree hygiene, merge sync, and incremental delivery     |
| `.nosta/standards/code-review.md`        | Unified Ship Review protocol, severities, and triage       |
| `.nosta/standards/testing.md`            | Behaviour-first test verification                          |
| `.nosta/standards/evidence.md`           | Single `ship` tab (`slot: "ship"`) and `ProofBundle` rules |
