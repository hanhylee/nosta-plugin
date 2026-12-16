---

name: updating-customer-docs
description: Sync user-facing docs with live code, run scripted checks, run independent review.
---

## Covers

- Code-grounded doc sync, scripted checks, fresh read-only review.

## Actions

1. Read docs guidelines, style guide, facts/tracking sheets; inspect `git diff`/`git log` on affected app/CLI files for changed UI labels, commands, flags, defaults, workflows.
2. Update from verified source (never guess labels/settings/outputs w/o checking code or running app); keep untouched prose intact; meet all 7 `writing-and-diagrams.md` criteria (accurate, example-led, task-oriented, concise, consistent terminology, explicit prerequisites, verified links/visuals).
3. Run docs checks (build, broken links, prose lint) via `nosta time`; fix issues; open PR (`gh pr create`) listing product changes + edited pages; wait for approval pre-merge.
4. Run scripted checks first (LLM focuses on accuracy/clarity, not lint). Fresh read-only review over changed pages (batch large edits), checking every label/command/flag/default vs source; verify findings, apply fixes, rerun checks, re-review if blocking inaccuracies found.

## Tools

| Tool                             | For              |
| -------------------------------- | ---------------- |
| `nosta time -- <docs-check-cmd>` | Build/links/lint |
| `gh pr create`                   | Docs PR          |

## References

Proj `.nosta/standards/<name>.md`; global `~/.nosta/standards/<name>.md`.

| Doc                                        | Holds              |
| ------------------------------------------ | ------------------ |
| `.nosta/standards/writing-and-diagrams.md` | 7 quality criteria |
| `.nosta/standards/code-review.md`          | Reviewer isolation |
