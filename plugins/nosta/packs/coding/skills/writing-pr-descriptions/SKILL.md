---

name: writing-pr-descriptions
description: Conventional PR titles and structured bodies: diagnosis, architecture, proof, merge risk.
---

## Covers

- PR title/body: diagnosis, schema, proof, risk/rollback.

## Actions

0. Read `.nosta/skill-steps/writing-pr-descriptions.md`; follow `.github/pull_request_template.md` if present.
1. Check `git diff origin/<base>...HEAD`, ticket, recent merged PRs for conventions.
2. Title: `<type>(<scope>): <what changes>` in plain words (+ ticket ID if used).
3. Problem / Summary: observed behaviour (counts/examples), root cause (+ **Diagnosis** on `fix` PRs), changes.
4. What Changed: 1-fact bullets + Mermaid (`sequenceDiagram`, `flowchart`, `stateDiagram-v2`, `classDiagram`) for call-path/arch/state-lifecycle changes.
5. Data / Schema Changes (migrations/tables/columns): data compatibility + rollback.
6. Verification / Evidence (`evidence.md`): match blast radius — traces, matrices, command/schema/bench captures, before/after visuals; durable reviewer-accessible links only (no private-network/localhost URLs).
7. Merge Risk & Rollback: flag High/Medium surfaces (auth, billing, stored data, hot paths); clean revert vs extra rollback steps.
8. Focus on final branch state (no debug history, review-round logs, raw secrets); ground claims in live code/measurements pre-post; no separate review for PR body alone.

## Tools

| Tool                                                                          | For           |
| ----------------------------------------------------------------------------- | ------------- |
| `nosta proof capture` / `capture-visual` / `capture-schema` / `capture-bench` | Proof         |
| `nosta artifact publish --json '<json>'` / `nosta flow sync --json '<json>'`  | Proof/PR sync |
| `gh pr create` / `gh pr edit --body-file <path>`                              | Open/edit PR  |

## References

Proj `.nosta/standards/<name>.md`; global `~/.nosta/standards/<name>.md`.

| Doc                                        | Holds                |
| ------------------------------------------ | -------------------- |
| `.nosta/standards/pr-and-landing.md`       | Title, body, risk    |
| `.nosta/standards/writing-and-diagrams.md` | Writing, Mermaid     |
| `.nosta/standards/evidence.md`             | Proof by change type |
