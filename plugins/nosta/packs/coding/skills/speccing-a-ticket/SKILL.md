---

name: speccing-a-ticket
description: Codebase-grounded Spec (slot "spec"), invariants & File Tree, Spec Review (P1/P2 = 0), human approval.
---

## Covers

- Grounded `spec` tab, independent `review_spec`, owner `approve_spec`.

## Actions

0. Read `AGENTS.md`, `.nosta/skill-steps/speccing-a-ticket.md`.
1. Turn 1: bind Flow via `nosta flow start` (flat tabs `overview`, `spec`, `diff`, `ship`) or first `nosta artifact publish` (`slot: "spec"`).
2. Ground: verify ticket hints vs real paths, callers, entry points (UI/API/CLI/workers/hooks), utilities on `origin/staging`, telemetry/usage. Bug fixes: repro root cause first (`diagnosing-bugs`, `diagnosis.md`). Search repo+deps for reuse (`difit`, `ProofBundle`, helpers).
3. Trade-offs & spike: resolve product/UX/arch trade-offs w/ balanced options; prove unknowns via throwaway spikes (no guesses). Frontend UI: interactive sandbox spike first + embed screenshots pre-lock/pre-code.
   - For Nosta product UI, run `bun run dev:sandbox` and open `http://127.0.0.1:5179/sandbox.html?catalog=1`. Capture the untouched production route first. Record the revision, fixture, viewport, browser and theme. Only claim a deployed match after `bun run dev:sandbox --verify-deployed` reports matching bytes.
   - Add missing scenarios as typed data for the actual route. Keep the production entry, router, shell, rail, views, controls, styles and fonts. Never rebuild them from a reference or pass an isolated component example off as the app. If a route lacks a fixture, report that gap.
   - Show the candidate on the same route under the same conditions. Exercise keyboard, focus, open menus and sheets at desktop and mobile widths in both themes. Record fixture and capture limits. A closed control or computed styles cannot establish native popup appearance. Mark it pending until visible in a same-host capture.
4. Draft Spec: read `build-artifact` (layout+visual review). Use **specific nouns** (flow/state/slot/table/route/command — no unexplained shorthand):
   - **Problem & Context** (observed behaviour/impact); **End-State Invariants** (testable, not vague "decisions"); **Design & Diagrams** (arch/sequence/state/data/API); **UI Spike** (sandbox screenshots).
   - **File Tree & Migrations**: nested **File Tree** (`├──`/`└──`, `+`/`~`/`-`, `#` comments, `Data migrations:` — **never File Plan table**).
   - **Callers & Reuse** (callers + reused repo/lib code); **Proof Plan** (behaviour tests + `ProofBundle`: `command-trace`, `visual-diff`, `schema-diff`, `latency-benchmark`); **Subflows (optional)** (phases in 1 Flow — 1 issue = 1 spec = 1 flow = 1 PR).
5. Clear contract/schema/UX TBDs pre-approval; republish `spec` immediately on decision changes.
6. Review & approve: fresh read-only `review_spec` vs `origin/staging` (paths, callers, nouns, invariants, File Tree, UI spike, Proof Plan reuse); iterate to `P1: 0 / P2: 0`. Publish via `nosta artifact guide` → publish (`style: "nosta-editorial"`, `guideRead: true`) + `nosta flow sync`. Share Flow link + summary; ask owner for `Go` on reviewed revision in local author chat; record consent via `approve_flow`/`flow approve` in `nextAction` pre-build (only cloud workflows use Inbox).

## Tools

| Tool                                                                   | For                                       |
| ---------------------------------------------------------------------- | ----------------------------------------- |
| `nosta flow start --json '<json>'` / `nosta flow sync --json '<json>'` | Bind/sync Flow                            |
| `nosta artifact guide` / `nosta artifact publish --json '<json>'`      | `spec` + Mermaid                          |
| `nosta run spec`                                                       | `write_spec`→`review_spec`→`approve_spec` |

## References

Proj `.nosta/standards/<name>.md`; global `~/.nosta/standards/<name>.md`.

| Doc                                        | Holds                              |
| ------------------------------------------ | ---------------------------------- |
| `.nosta/standards/spec-and-design.md`      | Grounding, Spec, File Tree, Review |
| `.nosta/standards/writing-and-diagrams.md` | Nouns, File Tree, Mermaid          |
| `.nosta/standards/testing.md`              | Test planning                      |
| `.nosta/standards/diagnosis.md`            | Bug-fix repro                      |
| `.nosta/standards/e2e-architecture.md`     | Monorepo E2E                       |
