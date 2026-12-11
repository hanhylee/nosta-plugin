---

name: running-a-flow
description: Track an issue through a 4-tab Nosta Flow (overview, spec, diff, ship) from Spec and objective Spec Review through cumulative difit diff, single Ship tab, staging auto-ship (critical pauses), and explicit staging-to-main release.
---

# Running a flow

## Covers

- Binding work to a Nosta Flow from turn 1 with **four flat tabs** (`overview`, `spec`, `diff`, `ship`).
- Running **one human gate (`spec`)** preceded by risk-scoped objective Spec Review (`review_spec` on `medium`/`critical` or cross-boundary specs; optional on small `leaf` changes), **one unified Ship Review** (`nosta run review`), and **risk-gated shipping to `staging`** (`leaf`/`medium` auto-ship, `critical` pauses) with explicit `staging → main` releases.
- Organizing complex issues as subflows within a single parent Flow, landing as one unified PR (`1 issue = 1 spec = 1 flow = 1 PR`).

## Actions

### 1. Single-ticket Flow

1. Start or bind a ticket Flow on turn 1: validate any custom YAML workflow with `nosta flow validate --json '{"path":"<path>"}'` and call `nosta flow start --json '<json>'` (with flat tabs `overview`, `spec`, `diff`, `ship`) or bind on first `nosta artifact publish --json '<json>'` with `slot: "spec"`.
2. Keep `spec` current: publish the Spec (`slot: "spec"`) with specific nouns, end-state invariants, UI sandbox spike screenshots (when frontend changes), a nested File Tree, and a Proof Plan; run fresh read-only objective `review_spec` (`P1: 0 / P2: 0`) before human `approve_spec` for `medium`/`critical` or cross-boundary specs (small single-surface `leaf` changes can fast-pass); re-sync immediately whenever agreed decisions change.
3. During implementation and before shipping, sync the cumulative `difit` branch diff and timed checks via `nosta flow sync --json '<json>'`, pass the single unified Ship Review (`nosta run review`), and publish the single `ship` tab (`slot: "ship"`, `--proof-file <bundle.json>`) via `nosta artifact guide` + `nosta artifact publish --json '<json>'`.
4. Classify risk against `origin/staging` (`nosta classify-risk --base origin/staging --gate ship`): `leaf` and `medium` auto-merge into `staging` once gates + unified review pass; `critical` pauses and opens the approval request with the clickable Flow URL.

### 2. Subflows for Complex Issues

When an issue is complex enough to benefit from structured phases inside its single Flow:

1. Create one parent Flow for the issue and link subflows (`nosta flow start --json '{"parentId":"<parent_flow_id>",...}'`) for internal phases as needed.
2. Keep the entire issue on one spec and one unified PR — never split an issue into multiple PRs or flows based on line caps or test caps.
3. Run bundled workflows (`nosta run spec`, `implement`, `review`, `ship`, `land_pr`, `diagnose`, `release_review`) or repo-custom workflows.
4. Classify diff risk (`nosta classify-risk --base origin/staging --gate ship`) for the branch; pause and escalate `critical` changes and unresolved trade-offs to the human owner.
5. Sync final merged/completed state via `nosta flow sync --json '<json>'` (`status: "complete"`). Promote `staging` → `main` only through an explicit human-approved `release_review`.

## Tools

| Tool                                                                           | Responsible for                                                                 |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------- |
| `nosta flow validate` / `nosta flow start` / `nosta flow sync`                 | Creating, validating, and syncing 4-tab ticket and parent/child Flows           |
| `nosta artifact guide` / `nosta artifact publish`                              | Publishing slotted Flow artifacts (`spec`, `ship`, and raw media in `artifact`) |
| `nosta run <spec\|implement\|review\|ship\|land_pr\|diagnose\|release_review>` | Executing bundled or custom Nosta YAML workflows                                |
| `nosta classify-risk` / `nosta time`                                           | Risk classification against `origin/staging` and timed verification checks      |

## References

Project installs place standards under `.nosta/standards/<name>.md`; global installs place them under `~/.nosta/standards/<name>.md`.

| Document                              | Holds                                                                      |
| ------------------------------------- | -------------------------------------------------------------------------- |
| `.nosta/standards/flows.md`           | 4-tab Flows, permanent `staging` branch, risk-tiered shipping, releases    |
| `.nosta/standards/spec-and-design.md` | Single `spec` tab, nested File Tree, and risk-scoped objective Spec Review |
| `.nosta/standards/evidence.md`        | Single `ship` tab (`slot: "ship"`) and `ProofBundle` proof standards       |
