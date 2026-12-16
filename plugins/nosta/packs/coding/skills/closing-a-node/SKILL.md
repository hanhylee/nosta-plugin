---

name: closing-a-node
description: Close milestone: timed gates, fresh Ship Review, staging sync, push, Flow Diff & Ship tab.
---

## Covers

- Timed gates, single fresh Ship Review, `origin/staging` sync, push, Flow `diff`/`ship`.

## Actions

0. Read `.nosta/skill-steps/closing-a-node.md`.
1. Run affected tests + lint/typecheck via `nosta time` (timings) + prompt/agent evals (`running-evals`).
2. Capture `ProofBundle` (`nosta proof capture|capture-visual|capture-schema|capture-bench`) for every applicable category/changed surface at `HEAD`.
3. Sync `origin/staging` (`git fetch origin staging`, merge if behind); verify zero signature regressions/conflicts; rerun gates at `HEAD`.
4. Draft single Ship dossier post-gates. Each round, 1 fresh neutral read-only reviewer gets only base-to-HEAD diff, Spec+refs, raw dossier (captures+gate output) — no author history/steering/prior findings/fix summaries. Run `nosta run review` (`reviewing-code-quality`) auditing code, tests, proof completeness/adequacy. Block: P0/P1 always; P2 rounds 1–2 (advisory 3+); missing/stale/insufficient required evidence always. Post-fix: rerun gates, refresh evidence, re-review whole build.
5. Push (`git push origin HEAD`). Follow `build-artifact` (layout+visual review); sync cumulative `difit` diff + timings (`nosta flow sync`); publish `ship` (`slot: "ship"`, `--proof-file <bundle.json>`) via `nosta artifact guide` + publish.
6. → `shipping-a-flow` (authorized staging delivery). On `HEAD`/base change: refresh proof, rerun timed checks+review, re-verify pre-merge.

## Tools

| Tool                                                                         | For                    |
| ---------------------------------------------------------------------------- | ---------------------- |
| `nosta time [--log <path>] [--category <name>] -- <cmd>`                     | Timed gates            |
| `nosta run review`                                                           | Ship Review            |
| `nosta flow sync --json '<json>'` / `nosta artifact publish --json '<json>'` | `difit`/timings/`ship` |

## References

Proj `.nosta/standards/<name>.md`; global `~/.nosta/standards/<name>.md`.

| Doc                                      | Holds                         |
| ---------------------------------------- | ----------------------------- |
| `.nosta/standards/build-and-refactor.md` | Worktrees, sync, delivery     |
| `.nosta/standards/code-review.md`        | Review, severities            |
| `.nosta/standards/testing.md`            | Behaviour tests               |
| `.nosta/standards/evidence.md`           | `slot: "ship"`, `ProofBundle` |
