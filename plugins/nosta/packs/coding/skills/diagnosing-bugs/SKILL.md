---

name: diagnosing-bugs
description: Diagnose bugs, crashes, flaky tests, slow code, CI failures, and error triage from observed evidence to root cause and a failing regression test.
---

# Diagnosing bugs

## Covers

- Investigating a bug, failing test, CI failure, performance regression, or race condition from direct evidence.
- Tracing invalid values backward through callers to fix the root cause at its source.
- Triaging errors from error trackers, logs/traces, and user bug reports into deduplicated root causes.

## Actions

### 1. Root-cause diagnosis

0. Read the repo's `AGENTS.md` and any project-specific extension (`.nosta/skill-steps/diagnosing-bugs.md`) first.
1. Locate the repository's real evidence surfaces (logs, traces, DB/state inspection, minimal reproduction script, and single-file test command).
2. Reproduce the fault and observe real runtime values before changing product code. Test hypotheses with targeted logs or a failing test — never speculative patches.
3. Instrument process/layer boundaries first, and trace backward through callers to where invalid state originates rather than patching where the symptom crashes.
4. Stop after two failed hypotheses without a confirmed root cause; gather a new direct observation before continuing.
5. Check recent `git log` / `git blame` on affected files and inspect sibling callers across the repo to see if other paths share the same broken assumption.
6. Check impact/frequency in error trackers or telemetry when available to inform priority and scope.
7. State the root cause clearly: symptom, observed evidence, exact mechanism (`file:line`), minimal fix at the source, regression test, and out-of-scope items.
8. Write a failing test that reproduces the exact broken mechanism (avoiding flaky sleeps in favour of condition-based waits), confirm it fails for the right reason, then implement the targeted fix at the source.
9. Re-run the new test, affected tests, and the original reproduction via `nosta time -- <cmd>` and capture before/after proof via `nosta proof capture` when shipping.
10. For larger fixes requiring design review, publish the diagnosis into the Flow's **Spec** tab (`nosta artifact publish --json '<json>'`, `slot: "spec"`) and continue with `speccing-a-ticket`. File unrelated bugs discovered along the way separately.

### 2. Error triage

1. Collect unresolved errors across available sources (error tracker, trace store, logs, and team bug reports) and deduplicate symptoms sharing one root cause.
2. Read the full relevant stack files, inspect `git log` and traces around `first_seen`, and for AI/LLM paths inspect prompts, tool calls, tool results, and context limits to isolate model vs. tool/backend faults.
3. Search existing tracker tickets to avoid duplicates, draft concise root-cause tickets with observed evidence, and confirm with the owner before filing or posting team summaries.

## Tools

| Tool                                                                  | Responsible for                                                           |
| --------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| `nosta time -- <test-cmd>`                                            | Running targeted reproduction tests and bisection with recorded durations |
| `git log` / `git blame` / `git bisect`                                | Tracing when and why a regression was introduced                          |
| `nosta proof capture`                                                 | Capturing before/after reproduction output for ship evidence              |
| `nosta artifact guide` / `nosta artifact publish` / `nosta flow sync` | Publishing structured diagnosis pages to the bound Flow                   |
| Repo error tracker, trace store, and issue tracker CLI/MCP            | Gathering stack traces, telemetry, and checking for duplicate tickets     |

## References

Project installs place standards under `.nosta/standards/<name>.md`; global installs place them under `~/.nosta/standards/<name>.md`.

| Document                                   | Holds                                                                    |
| ------------------------------------------ | ------------------------------------------------------------------------ |
| `.nosta/standards/diagnosis.md`            | Root-cause laws, backward tracing, defense in depth, waiting, and triage |
| `.nosta/standards/testing.md`              | Failing behaviour tests and anti-flakiness patterns                      |
| `.nosta/standards/writing-and-diagrams.md` | Clear diagnosis write-ups and trace diagrams                             |
