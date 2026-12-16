# Technical Writing, Diagrams, Artifacts, and Research Standard

Reference guide for clear technical writing, commit messages, Mermaid diagrams, tabbed Nosta artifacts, factual research reports, and customer documentation quality.

---

## 1. Clear Technical Writing

Applies to tickets, specs, PR descriptions, commit messages, and documentation.

- **Lead with the reader’s decision.** For specs and Ship dossiers, follow `build-artifact` for the opening and layout. For other technical writing, start with the problem and its impact. Explain what changes and how it is verified, using measurements or concrete examples where available.
- **Be concrete and specific**: Name exact commands, routes, flags, files, and units (`model call`, `thread`, `query`) rather than vague terms (`thing`, `stuff`, `handling`, `logic`). Always identify what kind of entity every identifier is on first use (for example: "`stale-active-flows` flow", "`in_progress` and `awaiting_verify` states", "`flows` table", "`slot: "ship"` page slot") — never drop bare shorthand without its noun.
- **Always use a File Tree, never a File Plan table**: Whenever listing changed or planned files in specs, PR descriptions, or Ship artifacts, render one nested `tree` per repository (`├──`/`└──`, `+`/`~`/`-`, one folder per line, plain `#` comments, `<= 120` chars per line, followed by `Data migrations:`).
- **Keep prose scannable**: Prefer short, direct sentences, clear headings, and compact lists or tables over walls of text. Cut filler phrases that add no information.
- **Verify claims before writing**: Confirm counts, file paths, behaviours, and measurements against current code or telemetry rather than repeating assumptions from older notes.
- **Introduce domain symbols plainly**: Explain unfamiliar code or internal terms on first use so a reader without session context can follow.

### Commit Messages

Write commit messages that read clearly on the code host without session context:

- **Subject**: Conventional prefix `<type>(<scope>): <what changes>` (≤ 72 chars), stating what the change does in plain, active language.
- **Body (when non-trivial)**: Briefly explain **Why** the change is needed, **What** changed at a high level, and how it was verified (**Proof**). Follow any repository-specific commit conventions or hooks.

---

## 2. Architecture & Behaviour Diagrams (Mermaid)

Use diagrams where structure, data flow, or state transitions are faster to understand visually than in prose. Keep diagrams readable (avoid cramming too many nodes onto one horizontal line; set `useMaxWidth: false` when needed so text stays legible).

| Question to answer                             | Diagram type       | Mermaid block     |
| ---------------------------------------------- | ------------------ | ----------------- |
| Services, routes, workers, and storage         | Component diagram  | `flowchart LR`    |
| Entities, keys, and relationships              | ERD                | `erDiagram`       |
| Statuses, allowed transitions, terminal states | State machine      | `stateDiagram-v2` |
| Synchronous call order or race traces          | Sequence diagram   | `sequenceDiagram` |
| Key types, interfaces, and module shapes       | Class diagram      | `classDiagram`    |
| Pipelines or decision trees                    | Top-down flowchart | `flowchart TD`    |

- Use concrete component/route names instead of generic `"API"` or `"Service"` labels.
- Keep `erDiagram` keys (`PK`/`FK`) and join relationships explicit.
- In `stateDiagram-v2`, show entry (`[*]`), allowed transitions, guards, and terminal states.
- In `sequenceDiagram`, avoid `;` inside message text and avoid reserved Mermaid keywords as participant IDs (`End`, `Note`, `Off`, `Opt`, `Alt`, `Loop`).
- When publishing via `nosta artifact publish`, validate Mermaid blocks and visually inspect rendered output for clipped or overlapping labels.

---

## 3. Tabbed Nosta Artifacts (`nosta artifact`)

When sharing substantial specs, diagnoses, architecture designs, or verification reports through Nosta:

- Follow `nosta artifact guide` and publish via `nosta artifact publish --file <path>` (`style: "nosta-editorial"` or `"nosta-diagnostic"`, `guideRead: true`, explicit `slot`).
- Link evidence claims to primary sources (traces, logs, screenshots, diffs, or permalinks) and include dates/versions for time-sensitive facts.
- Record measured command durations (`nosta time`) beside verification checks.
- For ship readiness, sync cumulative `difit` `diff` (`nosta flow sync`) and publish the single Flow **Ship** tab (`slot: "ship"`, `nosta artifact publish --proof-file <bundle.json>`).

---

## 4. Factual Research Reports

When asked for pure research to inform a decision:

- Separate verified facts and primary sources from recommendations.
- Prefer primary sources in order: (1) official docs/changelogs → (2) source code/issue trackers → (3) maintainers → (4) reputable technical articles.
- Record source URLs, dates, and library versions; note conflicting sources side by side and explicitly list unverified claims or gaps found.

---

## 5. Customer Documentation Quality

Applies to user-facing documentation updated from product source or reviewed in a fresh read-only doc review session.

| #   | Quality                        | Standard                                                                           |
| --- | ------------------------------ | ---------------------------------------------------------------------------------- |
| 1   | **Accurate against live code** | Every UI label, command, flag, setting, and behaviour matches current product code |
| 2   | **Concrete and example-led**   | Shows real inputs, outputs, and steps instead of abstract descriptions             |
| 3   | **Task-oriented**              | Organized around user goals rather than internal code layout                       |
| 4   | **Concise and scannable**      | Short sentences, clear headings, scannable lists/tables, zero filler               |
| 5   | **Consistent terminology**     | Uses one exact product term per concept across headings, prose, and examples       |
| 6   | **Explicit prerequisites**     | States required permissions, setup steps, and known limits up front                |
| 7   | **Verified links and visuals** | All links resolve cleanly and screenshots/diagrams match current UI                |

- Run the repo's scripted docs checks (link checker, build check, prose linter if configured) via `nosta time -- <cmd>` before LLM review.
- When running an independent documentation review, evaluate pages against these seven qualities and cite quoted lines with source/app proof for each finding.
