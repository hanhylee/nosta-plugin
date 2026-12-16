---

name: reviewing-a-graph-for-cuts
description: Optional read-only scope-trimming review on spec pre-build or branch mid-build to cut complexity and reuse code.
---

## Covers

- Read-only scope/reuse audit keeping 1 issue = 1 PR/flow.

## Actions

1. Pre-build spec: fresh read-only review vs base code for untraceable requirements/options, existing repo utilities/libs replacing custom code, wrong-layer abstractions; apply clear simplifications pre-approval, surface product-requirement cuts to owner.
2. Mid-build branch: when overbuilt, fresh read-only review of spec + `git diff <base>..HEAD` vs repo; apply cuts/reuse; rerun lint/tests (`nosta time`). Keep **1 issue = 1 spec = 1 flow (w/ subflows if complex) = 1 PR**; never split by line/test caps.
3. Reviewer checklist (read-only; edit no files): read spec, `git diff <base>`, touched files, repo utilities, dep manifests (`package.json`/`pyproject.toml`/`Cargo.toml`/`go.mod`). Flag unnecessary options, duplicated helpers, native lib features, wrong-layer edits, low-value tests; cite `file:line`/spec lines w/ remove/reuse guidance.

## Tools

| Tool                    | For            |
| ----------------------- | -------------- |
| `git diff <base>..HEAD` | Scope diff     |
| `nosta time -- <cmd>`   | Post-cut gates |

## References

Proj `.nosta/standards/<name>.md`; global `~/.nosta/standards/<name>.md`.

| Doc                                      | Holds                 |
| ---------------------------------------- | --------------------- |
| `.nosta/standards/code-review.md`        | Reuse, trimming       |
| `.nosta/standards/spec-and-design.md`    | Grounding, 1-issue/PR |
| `.nosta/standards/build-and-refactor.md` | Focused delivery      |
