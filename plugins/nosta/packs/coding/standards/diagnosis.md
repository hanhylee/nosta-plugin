# Diagnosis & Root-Cause Investigation Standard

Reference guide for evidence-based debugging, backward call-stack tracing, defense in depth, condition-based waiting, and structured error triage.

---

## 1. Root-Cause Principles

### Core Laws

| Principle                 | Meaning                                                                                                      |
| ------------------------- | ------------------------------------------------------------------------------------------------------------ |
| **Observe before fixing** | Base fixes on a real trace, log, stored record, or reproducible run — not a guess from static code reading   |
| **Failing test first**    | Write a test that reproduces the fault inside the broken mechanism and watch it fail before applying the fix |
| **Fix at the source**     | Fix where the invalid state or wrong invariant originates, not where the symptom surfaces downstream         |

### Evidence Surfaces

Locate the repository's real evidence sources early (from `AGENTS.md`, `Makefile`, or repo docs):

1. Live logs and error traces
2. State / database inspection commands
3. Minimal reproduction script or command
4. Single-file and full-suite test commands

### Debugging Discipline

- **Pause after two failed hypotheses**: If two attempts fail to establish root cause, stop patching and gather a fresh direct observation.
- **Instrument boundaries first**: When data crosses processes, services, or layers, log exact values at the boundary to isolate which side breaks.
- **Read full logs, not just the last frame**: A crash traceback shows where execution stopped, not always why (signals, reloaders, and timeouts kill arbitrary frames).
- **Check sibling callers**: After identifying a broken assumption, search sibling callers and paths for the same bug.
- **Check production/user impact when telemetry exists**: Querying error counts or affected users helps prioritize severity and verify scope.
- **Validate agent-reported bugs**: Treat hypotheses from another agent or ticket as claims to reproduce directly before designing a fix.
- **Operational traps to watch for**:
  - **A stopped tool call may have already run**: When a human or harness interrupts an in-flight write, check live traces and stored records before assuming nothing changed.
  - **Long background runs can stall silently**: Monitor log progress and never report progress or completion time without reading current logs.

---

## 2. Backward Root-Cause Tracing

When an error surfaces deep in execution (wrong path, invalid payload, missing record), trace upward instead of patching the crash site:

1. **Observe the symptom**: Record the exact error, input, and environment.
2. **Find the direct cause**: Identify the invalid value or precondition that failed.
3. **Walk callers upward**: Trace where the value came from at each layer until you find its origin.
4. **Fix at the origin**: Repair the producer or contract where the bad value enters.
5. **Isolate state-polluting tests**: If a test leaves behind stray files or mutated state, run test files individually (`git bisect` or single-file runs) to find the exact offending test.

---

## 3. Defense in Depth (After Root Cause Is Proven)

After proving and fixing a root cause, validate the failure-prone invariant across the boundaries it crosses (without adding speculative guards for unproven problems):

1. **Entry point**: Reject invalid inputs at the API/CLI boundary with clear error messages naming the bad value.
2. **Domain logic**: Enforce core invariants inside the owning service/model so alternate callers cannot bypass them.
3. **Environment guard**: Normalize paths and refuse unsafe operations outside allowed directories/environments.
4. **Diagnostics**: Log structured context (arguments, working directory, error class) when unexpected failures occur.

---

## 4. Condition-Based Waiting (Avoid Flaky Sleeps)

Replace arbitrary `sleep` delays in tests with condition-based polling helpers:

- Wait on the real observable condition (event received, state transitioned, row persisted, file created).
- Re-read live state on every iteration, use a reasonable poll interval (~10–50 ms), and fail with an explicit timeout message naming the condition waited on.
- Reserve fixed sleeps strictly for testing genuine time-based behaviour (debounce, TTL, rate-limit window) after first waiting for the starting condition.

---

## 5. Multi-Bug Investigations & Error Triage

When triaging an error tracker, team bug reports, or a multi-fault flow:

1. **Collect and deduplicate**: Gather errors across error tracker, logs/traces, and user reports; merge symptoms sharing one root cause.
2. **Inspect full context**: Read every relevant file in the stack trace, check recent `git log` on touched files, and inspect traces around `first_seen`.
3. **For AI / LLM code paths**: Inspect active LLM spans, exact prompts/messages, tool calls and return payloads, token/context limits, and distinguish model-layer faults from tool/backend faults.
4. **Record structured findings**: State root cause (`file:line`), trigger condition, blast radius, confidence, and minimal fix.
5. **Present root cause before trace**: When writing up a diagnosis page or PR section, lead with the symptom and root cause, followed by the chronological trace/evidence proving it.
6. **Confirm before outward actions**: Review drafted tickets or team summaries with the owner before posting or filing.
