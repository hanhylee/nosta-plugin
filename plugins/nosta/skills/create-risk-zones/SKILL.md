---

name: create-risk-zones
description: Onboard a repository from fail-closed critical/hitl defaults by authoring and verifying a sparse .nosta/risk-zones.yaml policy with named decision-point gates and diff escalators.
---

# Creating Repository Risk Zones

Use this skill when onboarding a repository onto deterministic risk-based routing or updating `.nosta/risk-zones.yaml`.

Repositories without `.nosta/risk-zones.yaml` default fail-closed: every diff classifies as `critical` and every decision point resolves to `hitl`.

## Authoring Loop

1. **Inspect tracked paths:**
   - Run `git ls-files` to map the repository's real directories. Never invent paths from memory.
2. **Define sparse zones (highest risk first):**
   - Set `defaultZone: critical` so any newly added or unlisted path fails closed without requiring root catch-all patterns.
   - `critical`: authentication, authorization, billing, metering, secrets, schema migrations, deployment or security boundaries.
   - `medium`: core application source code and shared runtime libraries.
   - `leaf`: docs, tests, E2E specs, fixtures, evals, and `.nosta/**`.
3. **Map named decision-point gates:**
   - Declare `gates` separately from workflow YAML (for example `go` and `ship`), mapping each zone to `hitl`, `auto`, or `flow:<name>` (for example `flow:council`).
   - Any unmapped gate or zone fails closed to `hitl`.
4. **Measure diff size caps from recent history:**
   - Inspect the last 30 non-merge commits (`git log --no-merges -n 30 --numstat`) and set `escalators` (`deletedNonTestCode`, `maxAddedLines`, `maxDeletedLines`, `maxFilesChanged`, and sensitive regex `patterns` such as SQL DDL).
5. **Write `.nosta/risk-zones.yaml` and verify:**
   - Keep `lint.requireFullCoverage: false` unless the team wants every tracked file explicitly listed.
   - Verify zero stale globs (`bun lint/layout.ts` in Nosta repos) and test live classification:
     `nosta classify-risk --base origin/<base> --gate ship` (or omit `--base` to auto-resolve the repository's default branch)
