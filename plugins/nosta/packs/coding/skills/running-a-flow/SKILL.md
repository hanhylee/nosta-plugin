---

name: running-a-flow
description: Track a ticket or multi-branch feature through a Nosta Flow from alignment and spec through cumulative diff, Ship subtabs, and release verification.
---

# Running a flow

## Covers

- Binding work to a Nosta Flow from the start (`overview`, `alignment`, `spec`, `diff`, and `ship` subtabs `proof`, `rollout`, `code-health`, `verdict`).
- Keeping Flow tabs synced whenever decisions, specs, diffs, or verification checks change.
- Coordinating multi-branch or parent/child Flows cleanly with risk-tiered shipping.

## Actions

### 1. Single-ticket Flow

1. Start or bind a ticket Flow early: validate any custom YAML workflow with `nosta flow validate --json '{"path":"<path>"}'` and call `nosta flow start --json '<json>'` (or bind on first `nosta artifact publish --json '<json>'` with `slot: "alignment"`).
2. Keep published tabs current: publish `alignment` during design, `spec` before build approval, and re-sync immediately whenever agreed decisions change.
3. During implementation and before requesting ship approval, sync cumulative branch diff and timed checks via `nosta flow sync --json '<json>'` and publish Ship subtabs (`proof`, `rollout`, `code-health`, `verdict`) via `nosta artifact guide` + `nosta artifact publish --json '<json>'`.
4. Open ship approval requests with the clickable Flow URL so reviewers can inspect diff and proof in one place.

### 2. Multi-branch / Parent-Child Flows

When coordinating a larger feature split across multiple independent branches or repositories:

1. Create a Parent Flow and link one child Flow per independent branch (`nosta flow start --json '{"parentId":"<parent_flow_id>",...}'`).
2. Align on specs up front (`speccing-a-ticket`) and assign non-overlapping file scopes to parallel worktrees so workers do not collide.
3. Run bundled workflows (`nosta run implement`, `review`, `ship`, `land_pr`, `diagnose`, `release_review`) or repo-custom workflows per worktree.
4. Classify diff risk (`nosta classify-risk`) per branch; escalate `critical` changes and unresolved trade-offs to the human owner.
5. Before merging across branches, simulate pairwise merges with `git merge-tree --write-tree`, assemble a consolidated release review (`reviewing-a-release`), and sync final merged/completed state via `nosta flow sync --json '<json>'`.

## Tools

| Tool                                                                                  | Responsible for                                                                                       |
| ------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| `nosta flow validate` / `nosta flow start` / `nosta flow sync`                        | Creating, validating, and syncing ticket and parent/child Flows                                       |
| `nosta artifact guide` / `nosta artifact publish`                                     | Publishing slotted Flow artifacts (`alignment`, `spec`, `proof`, `rollout`, `code-health`, `verdict`) |
| `nosta run <align\|spec\|implement\|review\|ship\|land_pr\|diagnose\|release_review>` | Executing bundled or custom Nosta YAML workflows                                                      |
| `nosta classify-risk` / `nosta time`                                                  | Risk classification and timed verification checks                                                     |

## References

Project installs place standards under `.nosta/standards/<name>.md`; global installs place them under `~/.nosta/standards/<name>.md`.

| Document                                | Holds                                                    |
| --------------------------------------- | -------------------------------------------------------- |
| `.nosta/standards/council-and-flows.md` | Flows, multi-branch coordination, and risk-tiered gating |
| `.nosta/standards/spec-and-design.md`   | Alignment and spec practices                             |
| `.nosta/standards/evidence.md`          | Ship subtab structure and proof standards                |
