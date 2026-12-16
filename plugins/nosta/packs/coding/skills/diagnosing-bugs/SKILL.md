---

name: diagnosing-bugs
description: Diagnose bugs, crashes, flakes, slowdowns, CI failures, and error triage to root cause + regression test.
---

## Covers

- Root-cause debugging + deduplicated error triage.

## Actions

### Root-cause diagnosis

0. Read `AGENTS.md`, `.nosta/skill-steps/diagnosing-bugs.md`.
1. Locate evidence (logs/traces/DB/state/repro script/single-file test); reproduce & observe runtime values pre-edit; test hypotheses via logs/failing test (no speculative patches).
2. Instrument process/layer boundaries first; trace backward via callers to invalid-state origin (not crash site). After 2 failed hypotheses w/o root cause → gather new observation.
3. Check `git log`/`git blame` on affected files, repo-wide sibling callers for same assumption, tracker/telemetry impact+freq (priority/scope).
4. State root cause: symptom, evidence, mechanism (`file:line`), minimal source fix, regression test, out-of-scope.
5. Write failing test for broken mechanism (condition-based waits, no flaky sleeps), confirm failure reason, apply targeted source fix.
6. Rerun new/affected tests + repro (`nosta time -- <cmd>`); capture before/after proof (`nosta proof capture`) on ship.
7. `build-artifact` for diagnosis artifacts; larger fixes needing design review → Flow **Spec** (`nosta artifact publish --json '<json>'`, `slot: "spec"`) → `speccing-a-ticket`. File unrelated bugs separately.

### Error triage

1. Collect unresolved errors (tracker/trace store/logs/team reports); dedupe per root cause.
2. Read full stack files, `git log` + traces around `first_seen`; AI/LLM paths: check prompts, tool calls/results, context limits (model vs tool/backend).
3. Search existing tickets (no dupes); draft root-cause tickets w/ evidence; confirm w/ owner pre-filing/posting summaries.

## Tools

| Tool                                                                  | For          |
| --------------------------------------------------------------------- | ------------ |
| `nosta time -- <test-cmd>`                                            | Repro/bisect |
| `git log` / `git blame` / `git bisect`                                | Origin       |
| `nosta proof capture`                                                 | Before/after |
| `nosta artifact guide` / `nosta artifact publish` / `nosta flow sync` | Publish      |
| Repo error tracker, trace store, issue tracker CLI/MCP                | Traces/dupes |

## References

Proj `.nosta/standards/<name>.md`; global `~/.nosta/standards/<name>.md`.

| Doc                                        | Holds                                            |
| ------------------------------------------ | ------------------------------------------------ |
| `.nosta/standards/diagnosis.md`            | Laws, tracing, defense in depth, waiting, triage |
| `.nosta/standards/testing.md`              | Tests, anti-flakiness                            |
| `.nosta/standards/writing-and-diagrams.md` | Write-ups, diagrams                              |
