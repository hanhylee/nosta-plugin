---

name: running-evals
description: Design, run, debug, and judge LLM/agent evals with trace verification, failure taxonomy, and budget control.
---

## Covers

- Targeted evals (real tools + fakes), trace debugging, live judging, optimization controls.

## Actions

0. Read `.nosta/skill-steps/running-evals.md`.
1. Prefer offline local tests when rules/transitions need no live LLM calls. Pre-paid sweeps: confirm scope, model(s), reps, estimated spend w/ owner.
2. Preflight: synced w/ `origin/<base>`, fixtures/seed ready, external APIs mocked/loopback-faked, tracing on; verify each grader/rubric fails on broken/mutated output pre-sweep.
3. Run 1 pass/case first; inspect full transcript+trace (prompts, tool calls/outputs, resulting state — not just closing prose) pre-scaling. Stop on first systematic failure:
   - **Subject**: agent/prompt/tool erred → `diagnosing-bugs`, fix code/prompt, add regression test, rerun.
   - **Grader**: agent right, rubric/judge erred → tighten rubric vs transcript.
   - **Environment**: network/auth/rate-limit/infra → exclude from pass rate, fix infra, record cause.
4. Log pass rate, `N`, across-run spread, latency (`nosta time`), tokens, dollar cost; sync Flow (`nosta flow sync`); clean up temp records/threads/containers.
5. Audit live/staging traces verifying headline claims vs tool results/data (**Wrong in the answer**, **Agent/tool limitation**, **Not in the data**). Iterative optimization: include all 5 `evals.md` controls (compute-matched baseline, held-out set, prior-only ablation, candidate-count curve, across-run spread).

## Tools

| Tool                                                      | For                |
| --------------------------------------------------------- | ------------------ |
| `nosta time -- <eval-cmd>`                                | Timed evals        |
| `nosta flow sync --json '<json>'` / `nosta proof capture` | Results/traces     |
| Repo trace store / eval CLI                               | Spans/tokens/costs |

## References

Proj `.nosta/standards/<name>.md`; global `~/.nosta/standards/<name>.md`.

| Doc                             | Holds                              |
| ------------------------------- | ---------------------------------- |
| `.nosta/standards/evals.md`     | Cases, failures, judging, controls |
| `.nosta/standards/diagnosis.md` | Root-cause debugging               |
| `.nosta/standards/testing.md`   | Offline vs evals                   |
