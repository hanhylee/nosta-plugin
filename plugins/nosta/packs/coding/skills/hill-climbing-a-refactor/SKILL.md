---

name: hill-climbing-a-refactor
description: Run a metric-driven refactor in small scored steps with deterministic score and visual proof per step, then one unified parity review at completion.
---

# Hill climbing a refactor

## Covers

- Running a measurable migration (for example moving views onto a shared UI package or eliminating legacy APIs) toward a numeric score target.
- Keeping every step small, strictly score-reducing, and verified for 100% feature parity.

## Actions

### 1. Define inventory, score, and baseline

1. Read `.nosta/skill-steps/hill-climbing-a-refactor.md` (when present) for the repo's score command and capture setup.
2. Build an inventory of every site counted by the score, naming the existing shared component or utility replacing each site and any minimal additions genuinely required.
3. Align on the target score, explicit file scope, and approved shared-package additions before modifying code (`speccing-a-ticket`).
4. Capture baseline proof before commit 1: run the score command (`nosta time -- <score-cmd>`), record baseline tests/contracts (`nosta proof capture`), and capture baseline UI screenshots for visual migrations (`nosta proof capture-visual --phase before --key <state> --file <path> --viewport <WxH>`).

### 2. Iterate in verified steps

5. Pick the next step that lowers the score cleanly without mixing unrelated bug fixes or unapproved shared-package changes.
6. Re-run the score command (`nosta time -- <score-cmd>`) and affected tests to verify the score strictly improved with no regressions.
7. For UI migrations, capture tip screenshots and attach pairs via `nosta proof capture-visual --phase after --key <state> --file <path> --viewport <WxH>` to check visual and functional parity.
8. Commit the step once its score and deterministic checks are green. Only run an intermediate fresh reviewer pass if a step changes a shared contract or cross-app boundary.

### 3. Finish the refactor

9. When the target score is reached, verify all baseline tests and contracts still pass (`nosta proof capture`) and run one unified parity and Ship Review at completion via `closing-a-node`.

## Tools

| Tool                                                 | Responsible for                                                             |
| ---------------------------------------------------- | --------------------------------------------------------------------------- |
| `nosta time -- <score-cmd>`                          | Measuring the deterministic objective score at baseline and after each step |
| `nosta proof capture` / `nosta proof capture-visual` | Recording baseline/tip contracts and before/after visual parity pairs       |
| `nosta run review`                                   | Running the unified fresh-context parity and Ship Review at completion      |
| `nosta artifact publish` / `nosta flow sync`         | Publishing pre-spec inventory and syncing final score/parity proof to Flow  |

## References

Project installs place standards under `.nosta/standards/<name>.md`; global installs place them under `~/.nosta/standards/<name>.md`.

| Document                                 | Holds                                                          |
| ---------------------------------------- | -------------------------------------------------------------- |
| `.nosta/standards/build-and-refactor.md` | Hill-climb methodology and behaviour-preserving refactor rules |
| `.nosta/standards/evidence.md`           | Visual parity and primary proof requirements                   |
| `.nosta/standards/code-review.md`        | Independent review protocol                                    |
