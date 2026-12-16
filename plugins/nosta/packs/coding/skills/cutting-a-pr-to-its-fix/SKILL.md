---

name: cutting-a-pr-to-its-fix
description: Trim open PR to minimal root-cause fix: drop unrelated hunks/tests, reuse code, fix conflicts/checks.
---

## Covers

- Trim overgrown bug-fix PR to minimal root-cause fix; verify repro, sync diff.

## Actions

0. Read `.nosta/skill-steps/cutting-a-pr-to-its-fix.md`, `AGENTS.md`, ticket, PR body, diff vs `origin/<base>`.
1. Merge `origin/<base>`, resolve conflicts (`landing-the-pr`).
2. State root cause (`file:line`) in base; verify every hunk serves it.
3. Cut/revert unrelated refactors, speculative fallbacks, unreachable branches, unrequested features (file useful cuts as follow-ups); replace new helpers w/ repo utilities/libs.
4. Audit added tests (`testing.md`): keep tests failing on base for reported bug & passing on branch; parametrize duplicates; reuse fixtures.
5. Complete via `closing-a-node` (timed gates, draft Ship dossier, independent full-branch review).
6. Reproduce user-facing fault before/after across affected layers (attach visual/command proof if applicable).
7. Push, update PR body, sync Flow diff, verify live checks/mergeability.

## Tools

| Tool                                                 | For                         |
| ---------------------------------------------------- | --------------------------- |
| `nosta flow sync --json '<json>'`                    | Sync diff                   |
| `nosta time -- <cmd>`                                | Timed gates                 |
| `nosta run review`                                   | Audit diff                  |
| `gh pr view` / `gh pr checks`                        | Checks/reviews/mergeability |
| `nosta proof capture` / `nosta proof capture-visual` | Repro proof                 |

## References

Proj `.nosta/standards/<name>.md`; global `~/.nosta/standards/<name>.md`.

| Doc                                  | Holds                |
| ------------------------------------ | -------------------- |
| `.nosta/standards/pr-and-landing.md` | Trimming, conflicts  |
| `.nosta/standards/diagnosis.md`      | Root cause, siblings |
| `.nosta/standards/testing.md`        | Minimal tests        |
| `.nosta/standards/evidence.md`       | Repro proof          |
