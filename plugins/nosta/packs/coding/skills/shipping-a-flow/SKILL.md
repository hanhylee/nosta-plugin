---

name: shipping-a-flow
description: Prepare a finished branch for ship approval: capture primary proof, simulate parallel branch merges, sync Flow Diff and Ship subtabs, and open ready PRs on approval.
---

# Shipping a flow

## Covers

- Preparing complete Diff and Ship subtabs (`proof`, `rollout`, `code-health`, `verdict`) before asking for ship approval.
- Verifying merge evidence, risk classification, and branch-stack mergeability (`git merge-tree`).
- Opening ready PRs on explicit ship approval and handing off to `landing-the-pr`.

## Actions

### 1. Assemble proof and sync the Flow

0. Read any project-specific extension (`.nosta/skill-steps/shipping-a-flow.md`) first.
1. Run any final end-state checks or evals at the pushed `HEAD`.
2. Capture primary proof matched to blast radius (`evidence-review`):
   - Run `nosta proof capture` / `nosta proof capture-schema` / `nosta proof capture-bench` for command, schema, or latency proofs.
   - For UI changes, capture before/after screenshots or a short recording using Playwright or browser tools, and attach PNG/WebP pairs via `nosta proof capture-visual --phase <before|after> --key <key> --file <path> --viewport <WxH>`.
3. Draft or update the PR description (`writing-pr-descriptions`) and verify blast-radius proof coverage (`evidence-review`).
4. Classify diff risk (`nosta classify-risk --repo <worktree> --base origin/<base> --gate ship`) and run any required repo review flow (`nosta run review` or repo-configured workflow in `.nosta/risk-zones.yaml`).
5. Sync the cumulative branch diff, timed check durations, and review state to the bound Flow (`nosta flow sync --json '<json>'`) and publish the Ship subtabs (`proof`, `rollout`, `code-health`, `verdict`) via `nosta artifact guide` + `nosta artifact publish --json '<json>'`.

### 2. Request ship approval and open ready PRs

6. Confirm independent code review has zero blocking (`P1`/`P2`) findings at the pushed `HEAD`, and that `behindBy === 0` against `origin/<base>`.
7. Present the ship request opening with the clickable Flow URL (`flowUrl`), any data/migration changes, timed gate durations, and any post-deploy-only checks. Wait for explicit approval before opening a ready PR or merging (especially for `critical`/`hitl` risk tiers).
8. On explicit approval:
   - Open the ready PR (`gh pr create --base <base> --title "<title>" --body-file <path>`, or `gh pr ready` for an existing draft).
   - Attach the opened PR to the bound Flow via `nosta flow sync --json '<json>'`.
   - Hand off to `landing-the-pr` to monitor CI, address review comments, merge, and tear down.

### 3. Simulating parallel branch stacks

When coordinating multiple active branches targeting the same base:

1. Run `git merge-tree --write-tree --name-only --no-messages <tipA> <tipB>` across every pair of candidate tips without mutating any worktree.
2. Classify each pair as `clean`, `stacked` (`git merge-base --is-ancestor`), or `CLASH` (with conflicting files).
3. Order merges so foundational branches land first and clashing branches merge/rebase up cleanly before review.

## Tools

| Tool                                                                                  | Responsible for                                                                                             |
| ------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `nosta flow sync --json '<json>'` / `nosta artifact guide` / `nosta artifact publish` | Syncing cumulative diffs, PR links, checks, and Ship subtabs (`proof`, `rollout`, `code-health`, `verdict`) |
| `nosta proof capture` / `capture-visual` / `capture-schema` / `capture-bench`         | Capturing primary non-baseline ship proofs at current `HEAD`                                                |
| `nosta classify-risk` / `nosta run review`                                            | Classifying diff risk tier and running fresh-context review flows                                           |
| `nosta time -- <cmd>`                                                                 | Recording wall-clock gate durations for Ship proof                                                          |
| `gh pr create` / `gh pr ready` / `git merge-tree --write-tree`                        | Opening ready PRs on approval and simulating branch clashes safely                                          |

## References

Project installs place standards under `.nosta/standards/<name>.md`; global installs place them under `~/.nosta/standards/<name>.md`.

| Document                                 | Holds                                                                   |
| ---------------------------------------- | ----------------------------------------------------------------------- |
| `.nosta/standards/evidence.md`           | Primary proof matrices, Ship subtabs, and ship readiness dimensions     |
| `.nosta/standards/pr-and-landing.md`     | PR body structure, merge preconditions, and PR landing handoff          |
| `.nosta/standards/build-and-refactor.md` | Worktree hygiene and pairwise `git merge-tree` simulation               |
| `.nosta/standards/council-and-flows.md`  | Risk-tiered shipping (`leaf`, `medium`, `critical`) and Flow guidelines |
