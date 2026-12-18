---

name: shipping-a-flow
description: Publish Ship proof and verify authorized staging PR before Land PR.
---

## Covers

- Publish `ship` (`slot: "ship"`) + verify `staging` PR pre-`landing-the-pr`.

## Actions

0. Read `.nosta/skill-steps/shipping-a-flow.md`.
1. Verify review matches `HEAD`, base, Spec, evidence (Ship/Land PR reuse w/o new reviewer); check dossier vs Proof Plan (if changed/insufficient → `closing-a-node`).
2. Draft/update PR (`writing-pr-descriptions`) w/ nested File Tree + `Data migrations:`. Record both SHAs, round, all findings incl. advisory P2s (block: P0/P1 always; P2 rounds 1–2, advisory 3+; missing/stale/insufficient evidence always).
3. Publish: lead every Ship proof artifact with an objective walkthrough video (`nosta proof render-video`, upload `.mp4` + `.vtt` to `/api/media/`, bind `videoUrl` + `vttUrl` on `walkthroughReels[0]` so it renders first); `build-artifact` (layout+visual review); sync cumulative `difit` diff, timings, verdict (`nosta flow sync`); publish `ship` (`style: "nosta-diagnostic"`, `guideRead: true`, `--proof-file <bundle.json>`) via `nosta artifact guide` + publish.
4. Staging PR & handoff: auto-merge only authorized `staging` deliveries; honor custom approvals + branch protection (`main`/prod require owner `release_review`). Open/reuse `staging` PR, link Flow; require open, ready, targets `staging`, matches reviewed `HEAD`, mergeable, `behindBy === 0`, zero unresolved reviews, required checks passed (stop on failed/pending/unknown/stale; on `HEAD`/base change, refresh proof, rerun timed checks+review, re-verify). Hand off → `landing-the-pr` (live check + squash merge pinned to head). Report blockers w/ Flow URL + post-deploy checks.

## Tools

| Tool                                                                                         | For                       |
| -------------------------------------------------------------------------------------------- | ------------------------- |
| `nosta flow sync --json '<json>'` / `nosta artifact guide` / `nosta artifact publish`        | `difit`/PR/`ship`         |
| `nosta proof capture` / `capture-visual` / `capture-matrix` / `capture-blast-radius` / `add` | `ProofBundle` at `HEAD`   |
| `nosta proof render-video` (`produce-video` / `nosta video`)                                 | Presenter-paced MP4 + VTT |
| `closing-a-node`                                                                             | Review changed build      |
| `nosta time -- <cmd>`                                                                        | Timings                   |
| `gh pr create` / `gh pr ready`                                                               | `staging` PR              |

## References

Proj `.nosta/standards/<name>.md`; global `~/.nosta/standards/<name>.md`.

| Doc                                      | Holds                     |
| ---------------------------------------- | ------------------------- |
| `.nosta/standards/evidence.md`           | `ProofBundle`, readiness  |
| `.nosta/standards/pr-and-landing.md`     | PR body, preconditions    |
| `.nosta/standards/build-and-refactor.md` | Worktrees, delivery       |
| `.nosta/standards/flows.md`              | `staging`, merges, `main` |
