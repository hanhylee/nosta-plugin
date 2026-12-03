---

name: evidence-review
description: Assemble primary non-baseline ship evidence (permission, parity, latency, reconciliation, or migration proofs) and verify blast-radius coverage before merge.
---

# Checking and assembling merge evidence

## Covers

- Matching primary runtime proof to blast radius and change type before requesting ship or merge approval.
- Auditing whether every High- and Medium-risk surface touched by a diff has fresh, verified proof at `HEAD`.
- Running independent merge-evidence checks in a clean, read-only session.

## Actions

### 1. Assemble primary ship evidence

1. Keep baseline gate summaries (lint, typecheck, unit/E2E counts with `nosta time` durations) in **Code Health (`code-health`)**; put behavioural proof in **Proof (`proof`)**.
2. Capture fresh proof at the pushed `HEAD` (`nosta proof capture`, `nosta proof capture-schema`, `nosta proof capture-bench`). For UI changes, capture before/after screenshots or a short recording with Playwright/browser tools and attach PNG/WebP pairs via `nosta proof capture-visual --phase <before|after> --key <key> --file <path> --viewport <WxH>`.
3. Match proof depth to blast radius:
   - **High** (auth, permissions, billing, stored data, core hot paths): End-to-end or live boundary proof covering both positive and negative cases (`401`, `402`, `403`, CSRF, spoofed headers, cross-tenant isolation, failure/rollback paths).
   - **Medium** (single feature, CLI command, tool, or route): Live trace, E2E spec, or command output exercising the changed path.
   - **Low** (copy, isolated additive helper): Code read and standard checks.
4. Select the matching evidence matrix from `.nosta/standards/evidence.md` (Permission Matrix, Parity Matrix, Before/After visual or latency metrics, Billing Reconciliation, Migration upgrade/rollback, Bug reproduction, or Live CLI/endpoint probes) and commit durable matrix tests into the repository test suite.
5. Document deploy order, rollback steps, and any **Unverified Pre-Deploy Items** (with exact post-deploy verification commands) in **Rollout (`rollout`)**.

### 2. Verify merge evidence

6. Run a fresh, read-only blast-radius and proof-freshness audit on the pushed branch after final code review clears (checking every changed symbol's callers via `git grep` and verifying every proof matches `HEAD`).
7. Review the verdict (`enough` or `missing`):
   - On `missing`, capture the missing proof for each unproved High/Medium surface and re-check until `enough` at `HEAD`.
   - Copy any newly identified risk surfaces into the PR's merge-risk section and disclose any genuinely unreachable/post-deploy-only surfaces explicitly.
8. Sync `proof`, `rollout`, and `code-health` subtabs to the bound Flow (`nosta artifact publish` + `nosta flow sync`).

## Tools

| Tool                                                                          | Responsible for                                                            |
| ----------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `nosta proof capture` / `capture-visual` / `capture-schema` / `capture-bench` | Capturing primary non-baseline proofs at current `HEAD`                    |
| `nosta flow sync --json '<json>'` / `nosta artifact publish --json '<json>'`  | Syncing Ship subtabs (`proof`, `rollout`, `code-health`) to the bound Flow |
| `git grep`                                                                    | Discovering all callers and reachable surfaces across the repo             |

## References

Project installs place standards under `.nosta/standards/<name>.md`; global installs place them under `~/.nosta/standards/<name>.md`.

| Document                               | Holds                                                                   |
| -------------------------------------- | ----------------------------------------------------------------------- |
| `.nosta/standards/evidence.md`         | Evidence matrices by change type, blast-radius rubric, and Ship subtabs |
| `.nosta/standards/pr-and-landing.md`   | PR verification and merge-risk sections                                 |
| `.nosta/standards/e2e-architecture.md` | Isolated E2E and durable matrix test patterns                           |
