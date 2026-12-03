# Agent & Model Evaluation Standard

Reference guide for designing, running, debugging, and judging model/agent evaluations with statistical rigor and clean cost controls.

---

## 1. When to Run Evals vs. Deterministic Tests

- **Use deterministic tests** whenever logic, state transitions, or rules can be verified locally without live model calls.
- **Use evals** when behaviour depends on real prompts, tool selection, multi-turn agent reasoning, or graded output quality.
- Every metric reported in a PR or ship artifact must come from actual observed runs — never extrapolated or estimated.

---

## 2. Eval Case & Bundle Design

- **Mirror production contracts**: Run real tool code, production prompts, and realistic toolsets. Prefer local fake external services/accounts over LLM-simulated tool replies so real request/response code executes.
- **Cover key branches**: Include happy paths, edge/empty cases, refusal/permission paths, and adversarial or underspecified inputs where relevant.
- **Keep external calls isolated**: Mock or loopback-fake external third-party APIs so evals remain reproducible and never mutate live external systems.
- **Grade outcomes, not prose self-reports**: Check actual tool calls, arguments, tool results, and persisted state in traces/transcripts — never trust an agent's closing summary alone.
- **Verify graders can fail**: Confirm each rubric or deterministic assertion fails on a broken or mutated output before trusting green sweeps.
- **Cost & budget awareness**: Track model calls, token usage, latency, and dollar cost per run, and confirm budget approval before launching large paid sweeps.

---

## 3. Classifying & Debugging Eval Failures

Stop and diagnose failures before re-running blindly:

| Failure class   | Meaning                                                | Action                                                                          |
| --------------- | ------------------------------------------------------ | ------------------------------------------------------------------------------- |
| **Subject**     | The agent or prompt behaved wrongly (visible in trace) | Fix prompt, tool, or code, add a regression test where possible, then re-run    |
| **Grader**      | The agent succeeded, but the judge or rubric erred     | Tighten which transcript evidence the rubric inspects; verify judge consistency |
| **Environment** | Infra, network, auth, or rate-limit failure            | Exclude from pass rate, fix environment issue, and record the cause             |

Debug systematically: verify stack/fixture readiness → missing/withheld tools → step/token limits → scripted-user mismatch → rubric mismatch → actual agent defect.

---

## 4. Judging Live Runs from Traces

When auditing live, staging, or production agent runs:

1. Verify the deployed version, model, and active configuration.
2. Read the full trace (prompts, tool calls, tool outputs, final answer, cost, and latency) and cross-check headline claims directly against tool results or backing data.
3. Classify findings cleanly:
   - **Wrong in the answer**: Contradicts tool outputs or ground truth.
   - **Agent/tool limitation**: Data existed, but the agent or tool failed to retrieve or use it.
   - **Not in the data**: Backing store lacked the requested information.

---

## 5. Statistical Rigor & Optimization Loop Controls

- **Respect sample-size limits**: Always report `N` and across-run variance alongside pass rates. Small sample sizes catch large regressions cleanly, whereas subtle deltas require large paired samples; prefer deterministic checks wherever possible.
- **Controls for iterative prompt/agent optimization loops**:
  1. **Compute-matched baseline** (same token/call budget).
  2. **Held-out evaluation set** (cases never seen during iteration).
  3. **Prior-only ablation** (verify execution feedback actually drives the gain).
  4. **Candidate-count curve** (guard against `best-of-N` noise inflation).
  5. **Across-run spread** (measure variance across independent runs).
- **Single-case LLM judge contract**: Pass only the case rubric and raw transcript (read-only), verify every claim against tool-result rows, and return structured JSON (`verdict`, per-rule `passed` + verbatim `quote`, `reason`).
