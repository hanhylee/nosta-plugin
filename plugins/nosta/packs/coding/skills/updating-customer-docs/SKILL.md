---

name: updating-customer-docs
description: Keep user-facing documentation accurate against live code, run scripted docs checks, and run independent docs review loops.
---

# Updating customer docs

## Covers

- Syncing user-facing docs with recent product, CLI, UI, or API changes directly from source code.
- Running repository docs linters, link checks, and build verification before review.
- Running fresh, read-only documentation reviews against live product source.

## Actions

### 1. Sync docs against live product source

1. Read the docs repository's own guidelines, style guide, and any facts/tracking sheets (if present).
2. Inspect recent product changes (`git diff` / `git log` on affected app or CLI files) to identify changed UI labels, commands, flags, defaults, or workflows.
3. Update affected pages directly from verified source behaviour — never guess labels, settings, or outputs without checking code or running the app.
4. Keep untouched prose intact and write new/updated sections to the seven quality criteria in `.nosta/standards/writing-and-diagrams.md` (accurate, concrete/example-led, task-oriented, concise, consistent terminology, explicit prerequisites, verified links/visuals).
5. Run the repository's configured docs checks (build, broken-link checker, prose linter if configured) via `nosta time -- <cmd>` and fix any issues introduced by the edit.
6. Open a pull request (`gh pr create`) summarizing what product changes were reflected and which pages changed; wait for approval before merging.

### 2. Independent docs review

7. Run scripted checks first so the LLM reviewer focuses on accuracy and clarity rather than mechanical lint issues.
8. Run a fresh, read-only docs review over changed pages (batching large edits into small groups of pages), verifying every label, command, flag, and default against live product source.
9. Verify every finding against actual product source, apply valid improvements, re-run scripted checks, and re-review changed pages if blocking inaccuracies were found.

## Tools

| Tool                             | Responsible for                                          |
| -------------------------------- | -------------------------------------------------------- |
| `nosta time -- <docs-check-cmd>` | Timing docs build, broken-link checks, and prose linters |
| `gh pr create`                   | Opening the documentation PR cleanly                     |

## References

Project installs place standards under `.nosta/standards/<name>.md`; global installs place them under `~/.nosta/standards/<name>.md`.

| Document                                   | Holds                                                           |
| ------------------------------------------ | --------------------------------------------------------------- |
| `.nosta/standards/writing-and-diagrams.md` | Seven customer-doc quality criteria and clear technical writing |
| `.nosta/standards/code-review.md`          | Fresh read-only reviewer isolation                              |
