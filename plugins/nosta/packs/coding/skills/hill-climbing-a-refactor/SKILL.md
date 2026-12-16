---

name: hill-climbing-a-refactor
description: Metric-driven refactor in small score-reducing steps with score/visual proof and parity review.
---

## Covers

- Measurable migrations (shared UI pkg, legacy APIs) in score-reducing steps w/ 100% parity.

## Actions

1. Read `.nosta/skill-steps/hill-climbing-a-refactor.md` (score cmd, capture setup).
2. Inventory scored sites → existing shared components/utilities + minimal required additions; align target score, scope, shared-pkg additions pre-code (`speccing-a-ticket`).
3. Baseline pre-commit 1: run score (`nosta time`), record baseline tests/contracts (`nosta proof capture`), capture baseline UI (`nosta proof capture-visual --phase before --key <state> --file <path> --viewport <WxH>`).
4. Iterate small score-reducing steps (no unrelated fixes/unapproved shared-pkg edits); rerun score + affected tests verifying strict drop & zero regressions; UI migrations: capture tip pairs (`--phase after`) checking visual+functional parity.
5. Commit green steps; include changed shared contracts in final parity review.
6. At target score: re-verify baseline tests/contracts → unified parity + Ship Review (`closing-a-node`).

## Tools

| Tool                                                 | For                      |
| ---------------------------------------------------- | ------------------------ |
| `nosta time -- <score-cmd>`                          | Baseline/step score      |
| `nosta proof capture` / `nosta proof capture-visual` | Contracts/visual pairs   |
| `nosta run review`                                   | Final parity/Ship Review |
| `nosta artifact publish` / `nosta flow sync`         | Inventory/Flow sync      |

## References

Proj `.nosta/standards/<name>.md`; global `~/.nosta/standards/<name>.md`.

| Doc                                      | Holds                |
| ---------------------------------------- | -------------------- |
| `.nosta/standards/build-and-refactor.md` | Hill-climb, parity   |
| `.nosta/standards/evidence.md`           | Visual parity, proof |
| `.nosta/standards/code-review.md`        | Independent review   |
