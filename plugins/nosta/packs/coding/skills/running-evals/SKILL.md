---

name: running-evals
description: Design, run, debug, and judge LLM/agent evaluations with trace verification, failure classification, and statistical discipline within approved budgets.
---

# Running evals

## Covers

- Running targeted eval cases for changes to prompts, tools, skills, or agent workflows.
- Designing realistic eval bundles backed by real tool code and isolated/loopback fakes.
- Debugging failures from traces, judging live runs, and applying rigorous controls to prompt optimization loops.

## Actions

### 1. Plan and verify before running

0. Read any project-specific extension (`.nosta/skill-steps/running-evals.md`) first.
1. Prefer deterministic local tests whenever rules or state transitions can be checked offline without live model calls.
2. Before launching paid eval sweeps, confirm scope, target model(s), repetitions, and estimated spend with the owner.
3. Verify preflight readiness: branch is synced with `origin/<base>`, required fixtures/seed data exist, external provider APIs are mocked/loopback-faked, and tracing is enabled.
4. Confirm each grader or rubric can actually fail by testing against a broken or mutated output before trusting green sweeps.

### 2. Run, inspect, and debug

5. Start with a single pass per case and inspect the full transcript and trace (prompts, tool calls, tool outputs, and resulting state — never just closing prose) before scaling up repetitions.
6. Stop on the first systematic failure and classify its failure class before rerunning:
   - **Subject**: Agent/prompt/tool behaved wrongly — diagnose root cause (`diagnosing-bugs`), fix in code/prompt, add a regression test where possible, then rerun.
   - **Grader**: Agent succeeded but rubric/judge erred — tighten the rubric against explicit transcript evidence.
   - **Environment**: Network, auth, rate-limit, or infra error — exclude from pass rate, fix infra, and record cause.
7. Record measured pass rate, sample size (`N`), across-run spread, latency (`nosta time -- <eval-cmd>`), token usage, and dollar cost, and sync results to the bound Flow (`nosta flow sync --json '<json>'`).
8. Clean up any temporary test records, threads, or containers created during eval runs.

### 3. Judge live runs & optimization loops

9. When auditing live or staging agent runs from traces, verify every headline claim directly against tool results and backing data, classifying issues as **Wrong in the answer**, **Agent/tool limitation**, or **Not in the data**.
10. When evaluating iterative prompt/agent optimization loops, include all five controls in `.nosta/standards/evals.md` (compute-matched baseline, held-out set, prior-only ablation, candidate-count curve, and across-run spread).

## Tools

| Tool                                                      | Responsible for                                                     |
| --------------------------------------------------------- | ------------------------------------------------------------------- |
| `nosta time -- <eval-cmd>`                                | Running configured eval commands and recording wall-clock durations |
| `nosta flow sync --json '<json>'` / `nosta proof capture` | Syncing eval results and traces into Flow Ship proof                |
| Repo trace store / eval CLI                               | Inspecting spans, tool calls, token counts, and costs               |

## References

Project installs place standards under `.nosta/standards/<name>.md`; global installs place them under `~/.nosta/standards/<name>.md`.

| Document                        | Holds                                                                      |
| ------------------------------- | -------------------------------------------------------------------------- |
| `.nosta/standards/evals.md`     | Eval case design, failure classes, trace judging, and statistical controls |
| `.nosta/standards/diagnosis.md` | Evidence-based root-cause debugging                                        |
| `.nosta/standards/testing.md`   | Boundary between offline deterministic tests and live evals                |
