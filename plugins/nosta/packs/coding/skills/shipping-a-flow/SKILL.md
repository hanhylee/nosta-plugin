---

name: shipping-a-flow
description: Assemble the single Flow Ship tab (slot "ship"), classify risk against origin/staging, auto-merge non-critical PRs into staging, or pause on critical risk zones for explicit human approval.
---

# Shipping a flow

## Covers

- Capturing primary proof with existing `ProofBundle` components into the **single `ship` tab (`slot: "ship"`)** alongside the cumulative `difit` `diff` tab.
- Classifying branch risk against `origin/staging` (`nosta classify-risk --base origin/staging --gate ship`).
- Auto-merging `leaf` and `medium` PRs into `staging` once gates and the unified Ship Review pass (`P1: 0 / P2: 0`), while **pausing on `critical` risk zones** for explicit human approval.

## Actions

### 1. Assemble proof and sync the Flow

0. Read any project-specific extension (`.nosta/skill-steps/shipping-a-flow.md`) first.
1. Reuse the passing timed checks and unified Ship Review from `closing-a-node` when `HEAD` has not changed; only re-run gates or review if new commits landed after `closing-a-node`.
2. Capture primary proof matched to blast radius using Nosta's built-in `ProofBundle` CLI:
   - Run `nosta proof capture` / `nosta proof capture-schema` / `nosta proof capture-bench` for command, schema, or latency proofs.
   - For UI changes, capture before/after screenshots or a short recording using Playwright or browser tools, and attach PNG/WebP pairs via `nosta proof capture-visual --phase <before|after> --key <key> --file <path> --viewport <WxH>` (default `before` ref is `"spec"`).
3. Draft or update the PR description (`writing-pr-descriptions`, including a nested **File Tree**, never a File Plan table). If `HEAD` moved since `closing-a-node`, re-run the unified Ship Review (`nosta run review`) to confirm `P1: 0 / P2: 0` at the pushed `HEAD`.
4. Classify diff risk against `origin/staging`: `nosta classify-risk --repo <worktree> --base origin/staging --gate ship`.
5. Sync the cumulative `difit` branch diff, timed check durations, and unified review verdict to the bound Flow (`nosta flow sync --json '<json>'`) and publish the single `ship` tab (`slot: "ship"`, `style: "nosta-diagnostic"`, `guideRead: true`, `--proof-file <bundle.json>`) via `nosta artifact guide` + `nosta artifact publish --json '<json>'`.

### 2. Risk-gated shipping to `staging`

6. Confirm `behindBy === 0` against `origin/staging`, `mergeability === "mergeable"`, and unified Ship Review `P1: 0 / P2: 0` at the pushed `HEAD`.
7. **Non-critical (`leaf` or `medium`)**:
   - Open the ready PR against `staging` (`gh pr create --base staging --title "<title>" --body-file <path>`), attach the PR via `nosta flow sync --json '<json>'`, and hand off to `landing-the-pr` to squash-merge into `staging`, remove the worktree, and complete the Flow.
8. **Critical (`critical` / `hitl`, including repos without `.nosta/risk-zones.yaml`)**:
   - **Pause — never auto-merge.** Open or update the PR against `staging`, present the ship summary opening with the clickable Flow URL (`flowUrl`), unified review verdict, `classify-risk` reason, nested File Tree (`Data migrations:`), timed gate durations, and any post-deploy-only checks.
   - Wait for explicit human approval before merging into `staging`, then hand off to `landing-the-pr`.

## Tools

| Tool                                                                                  | Responsible for                                                                                |
| ------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `nosta flow sync --json '<json>'` / `nosta artifact guide` / `nosta artifact publish` | Syncing cumulative `difit` diffs, PR links, checks, and the single `ship` tab (`slot: "ship"`) |
| `nosta proof capture` / `capture-visual` / `capture-schema` / `capture-bench`         | Capturing primary non-baseline ship proofs into a `ProofBundle` at current `HEAD`              |
| `nosta classify-risk` / `nosta run review`                                            | Classifying `origin/staging` risk tier and running the single unified Ship Review              |
| `nosta time -- <cmd>`                                                                 | Recording wall-clock gate durations for the `ship` tab                                         |
| `gh pr create` / `gh pr ready`                                                        | Opening the PR targeting `staging`                                                             |

## References

Project installs place standards under `.nosta/standards/<name>.md`; global installs place them under `~/.nosta/standards/<name>.md`.

| Document                                 | Holds                                                                        |
| ---------------------------------------- | ---------------------------------------------------------------------------- |
| `.nosta/standards/evidence.md`           | Single `ship` tab `ProofBundle` components and ship readiness dimensions     |
| `.nosta/standards/pr-and-landing.md`     | PR body structure, merge preconditions, and PR landing handoff               |
| `.nosta/standards/build-and-refactor.md` | Worktree hygiene and focused delivery                                        |
| `.nosta/standards/flows.md`              | Permanent `staging` branch, risk-tiered shipping, and `staging → main` model |
