---

name: writing-pr-descriptions
description: Write clear conventional PR titles and structured PR bodies with diagnosis, architecture context, verification proof, merge risk, and optional cold-read/fact-check review.
---

# Writing pull request descriptions

## Covers

- Writing a concise, reviewer-friendly PR title and description from the branch diff and evidence.
- Highlighting root cause on bug fixes, schema/data changes, primary verification proof, and merge risk/rollback.
- Running optional fresh cold-read and fact-check reviews before posting.

## Actions

0. Read any project-specific extension (`.nosta/skill-steps/writing-pr-descriptions.md`) and follow the repository's `.github/pull_request_template.md` when present.
1. Inspect the branch diff (`git diff origin/<base>...HEAD`), linked ticket, and recent merged PRs to match repo conventions.
2. Write a conventional title (`<type>(<scope>): <what changes>`) naming what changes in plain words (including the ticket ID if the repo's convention uses it).
3. Lead with the **Problem / Summary**: what users or callers observe today (with concrete counts or examples), the root cause (with a short **Diagnosis** subsection for `fix` PRs), and what the PR changes.
4. Explain **What Changed** in concise, one-fact bullets. Include a clean Mermaid diagram (`sequenceDiagram`, `flowchart`, `stateDiagram-v2`, or `classDiagram`) whenever call paths, architecture, or state lifecycles change meaningfully.
5. Include a **Data / Schema Changes** section whenever migrations, tables, or columns change (noting compatibility with existing data and rollback behaviour).
6. Document **Verification / Evidence**:
   - Match proof to blast radius (`evidence.md`): traces, matrices, command captures (`nosta proof capture`), schema/bench captures, or before/after screenshots/recordings for user-facing changes (`nosta proof capture-visual`).
   - Use durable, reviewer-accessible links (never private-network or localhost URLs).
7. Summarize **Merge Risk & Rollback**: call out High/Medium risk surfaces (auth, billing, stored data, hot paths) and whether rollback is a clean revert or needs extra steps.
8. Keep the PR body focused on the **final branch state** — omit intermediate debugging history, review-round logs, or raw secret values.
9. Verify every claim against current code and measurements (optionally running a fresh, read-only cold-read and fact-check pass against the checkout to catch unclear phrasing or stale claims) before posting (`gh pr create` / `gh pr edit --body-file`).

## Tools

| Tool                                                                          | Responsible for                                                            |
| ----------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `nosta proof capture` / `capture-visual` / `capture-schema` / `capture-bench` | Capturing primary non-baseline verification proof linked in the PR body    |
| `nosta artifact publish --json '<json>'` / `nosta flow sync --json '<json>'`  | Publishing diagnosis/proof pages and syncing PR metadata to the bound Flow |
| `gh pr create` / `gh pr edit --body-file <path>`                              | Opening or updating the PR description from a saved Markdown file          |

## References

Project installs place standards under `.nosta/standards/<name>.md`; global installs place them under `~/.nosta/standards/<name>.md`.

| Document                                   | Holds                                                           |
| ------------------------------------------ | --------------------------------------------------------------- |
| `.nosta/standards/pr-and-landing.md`       | PR title conventions, body structure, and merge risk guidelines |
| `.nosta/standards/writing-and-diagrams.md` | Clear technical writing and Mermaid diagram guidelines          |
| `.nosta/standards/evidence.md`             | Primary non-baseline proof strategies by change type            |
