---

name: running-a-flow
description: 4-tab Flow (overview, spec, diff, ship): Spec Review, difit diff, Ship tab, staging merge, release.
---

## Covers

- 4-tab Flow + subflows (`1 issue = 1 spec = 1 flow = 1 PR`).

## Actions

### 1. Single-ticket Flow

1. Turn 1: validate custom YAML (`nosta flow validate --json '{"path":"<path>"}'`); bind via `nosta flow start --json '<json>'` (tabs `overview`, `spec`, `diff`, `ship`) or first `nosta artifact publish --json '<json>'` (`slot: "spec"`).
2. Spec: read `build-artifact` pre-Spec/Ship; publish `spec` w/ specific nouns, end-state invariants, UI sandbox spike screenshots (frontend), nested File Tree, Proof Plan; pass fresh read-only `review_spec` (`P1: 0 / P2: 0`) pre-`approve_spec`; re-sync immediately on decision changes.
3. Ship: sync cumulative `difit` diff + timings (`nosta flow sync --json '<json>'`), draft Ship dossier, pass review (`closing-a-node`), publish `ship` (`slot: "ship"`, `--proof-file <bundle.json>`) via `nosta artifact guide` + publish.
4. Staging merge: auto-merge only authorized `staging` deliveries; honor custom approvals + branch protection (`main`/prod require owner `release_review`). Require open, ready, targets `staging`, matches reviewed `HEAD`, mergeable, `behindBy === 0`, zero unresolved reviews, required checks passed (stop on failed/pending/unknown/stale; on `HEAD`/base change, refresh proof, rerun timed checks+review, re-verify).

### 2. Subflows (complex)

1. 1 parent Flow + linked subflows (`nosta flow start --json '{"parentId":"<parent_flow_id>",...}'`); keep 1 spec + 1 PR (never split by line/test caps).
2. Run bundled (`nosta run spec`, `implement`, `review`, `ship`, `land_pr`, `diagnose`, `release_review`) or custom workflows; verify head+base (`shipping-a-flow`, `landing-the-pr`); escalate trade-offs.
3. Sync `status: "complete"`. Promote `staging` → `main` only via human-approved `release_review`.

## Tools

| Tool                                                                           | For                      |
| ------------------------------------------------------------------------------ | ------------------------ |
| `nosta flow validate` / `nosta flow start` / `nosta flow sync`                 | Flows/subflows           |
| `nosta artifact guide` / `nosta artifact publish`                              | `spec`/`ship`/`artifact` |
| `nosta run <spec\|implement\|review\|ship\|land_pr\|diagnose\|release_review>` | Workflows                |
| `nosta time`                                                                   | Timings                  |

## References

Proj `.nosta/standards/<name>.md`; global `~/.nosta/standards/<name>.md`.

| Doc                                   | Holds                         |
| ------------------------------------- | ----------------------------- |
| `.nosta/standards/flows.md`           | Flows, `staging`, releases    |
| `.nosta/standards/spec-and-design.md` | `spec`, File Tree, Review     |
| `.nosta/standards/evidence.md`        | `slot: "ship"`, `ProofBundle` |
