---
name: build-artifact
description: Create, update, govern, and verify Nosta Living Artifacts (MCP artifacts_*, plugins, CLI HTML pages).
---

# Nosta Artifacts

Publish dashboards, reports, specs, and pages via Nosta primitives and return the live URL — never unstyled local HTML (`C` = `npx -y @nostadev/mcp`, or global `nosta ...`).
Modes: (1) **Living Artifacts** (`artifacts_*` Remote MCP, zero CLI on `PATH`: typed, versioned, interactive, freshness-governed); (2) **Standalone HTML** (`C artifact guide` / `lint` / `publish`: specs, diagrams, diagnostics, charts).

## Layout & QA (direct, spec, diagnostic, Ship; caller owns evidence/approval)
- **One surface:** reuse viewer title/nav/padding; else title left, plain source links right (wrap mobile), plain-text verdict/decision/finding underneath.
- **Space over boxes:** left-align headings/rows/diagrams; subtle dividers; ban nested outlines, cards-in-cards, framed tables-in-panels, boxed title/status strips; outlines for controls/focus/independent surfaces only; callouts/metric grids only if warranted.
- **Navigation:** reuse host tabs; else 1 tab row (selected underline, readable inactive labels, keyboard + focus); main answer first.
- **Scannable:** spec puts behavior + diagram/UI near decision; Ship puts verdict + rev near links, then evidence/gaps/rollback; flush comparison rows; mobile stacks labels over values and scrolls wide diagrams/code/trees only.
- **Host match:** Nosta tokens on Nosta pages, host semantics inline; check light/dark contrast (muted, headers, inactive tabs, links); typed artifacts keep schema + native components.
- **Full QA:** inspect standalone + embed, light/dark, phone/desktop (placement, dup frames, clipping, controls, focus); lint or single-widget checks never suffice; fix same artifact, verify rev, disclose unchecked views.

## Routing (Need → Type → Guide Modules)
- Cockpit, runbook, code/prompt showcase, 0-HTML tool → `dashboard` (`yaml`, `tokens`, `review`)
- Interactive HTML/JS (Frame CSP) → `app` (`app-kit`, `tokens`, `interactive`, `review`)
- Spec, RFC, design decision, ship proof → `flow_page` (`slot: "spec"` / `"ship"`; `spec`, `diagnostics`, `verification`, `diagram`, `review`)
- Charts, diagrams, traces → `flow_page` / `dashboard` (`chart`, `diagram`, `diagnostics`)

## Guardrails, Lint & Review
1. **Kit:** ban raw hex/rgb/hsl, `Inter` / `JetBrains Mono` / `Segoe UI`, inline `style=` on `.nosta-*`; use `meta.theme` (`brand_color`, `radius`) or `@nosta/design` (`--ground`, `--surface`, `--sunken-1`, `--ink`, `--icon-base`, `--accent`, `--nosta-radius`).
2. **Lint:** `C artifact lint --file <path>` (HTML & `nosta.dashboard/v1` YAML); fix all `error` findings and `designWarnings` (`artifacts.create` / `artifacts.update` / `artifacts.publish`).
3. **Self-review:** `C artifact guide --json '{"modules":["review"]}'` — Flag-on-Sight (unlabelled icon buttons, lone Unicode glyphs, raw colors outside `<svg>`); ignore prose arrows & `code_block.code`.
4. **Independent review (mandatory pre-share):** never ship user/prospect artifacts on HTTP 200/self-checks. Mint share/frame URL → fresh read-only reviewer (separate context/model e.g. `gpt-6.1-sol`/QA) w/ only live URL, audience, rubric: (a) desktop + mobile interactive check on recipient URL (views/tabs, lang/theme, search/filters, drawers, checklists, triage/actions, forms, copy, links); (b) zero dead/failing controls (no `"Save failed"`, `"Could not verify record"`, no-ops, broken links under `public_read` / `public_db` / `frame`); (c) craft & state clarity (no ugly chrome, clipping/overlap, bad contrast, ambiguous transitions — e.g. completed/archived + Undo/Reopen); (d) honesty & 5s trust (accurate domain/customer facts, labeled sample/template rows, full multilingual UI). Gate: `P1: 0 / P2: 0` (Approved); on P1/P2 fix artifact/viewer, republish, re-review.

## 1. Living Artifacts (`artifacts_*`)
MCP (`POST /mcp`): `toolkits_search({ query: "artifacts" })`, `toolkits_describe({ toolkit: "artifacts", tool })`, `toolkits_call({ toolkit: "artifacts", tool, arguments })` (`?mode=full` → `artifacts_<tool>`; CLI `C artifacts.<tool> --help`). Inspect manifest + `SKILL.md` first:
1. `artifacts_list_types` (`flow_page`, `diff`, `media`, `app`, `openapi_spec`, `seo_article`, `markdown`, `dashboard` + custom) → `artifacts_describe_type({ key })` (`manifest.skillMarkdown`, `contentMode`, `states`, `capabilities`, `dataSchema`).
2. `artifacts_create` (rev 1: `typeKey`, `title`, opt `collection`, `slug`, `status`; by `contentMode`):
   - `standalone` (`app`, `flow_page`): `html`/`files` (`index.html` + JS/CSS); `<link rel="stylesheet" href="_nosta/kit.css">` gives `@nosta/design` + `.nosta-prose`, `.nosta-code`, `.nosta-steps`, `.nosta-prompt` (Frame CSP, 0 build).
   - `overlay` (`dashboard`, `openapi_spec`, custom): write ONLY under `project/` (overlaid on read-only bundle). Dashboard: validated `project/dashboard.yaml` (`schema: "nosta.dashboard/v1"`, opt theme, 0-HTML widgets incl. `code_block`, `steps`, `prompt_card`, `prose`; live list via `describe_type({ key: "dashboard" })`). OpenAPI: `project/openapi.json`.
   - `record` (`seo_article`, collections): structured `data` (collection/BYO D1 + R2), follow `states` (`draft -> in_review -> published -> archived`).
   - `binary` (`diff`, `media`): `files`/upload endpoints.
3. **Revisions:** `artifacts_update({ id, ifMatch, files, deleteFiles, data, status, sourceHash, summary })` → `vN+1` (optimistic concurrency); `artifacts_revisions`, `artifacts_rollback`.
4. **Publish, share & DB:** mutations return `artifactUrl` (`https://app.nosta.dev/artifacts/item/<id>`) + `publicUrl` (if public) — always share clickable URL. `artifacts_publish` promotes rev or upserts ticket `flow_page`. Share: `artifacts_create_share({ artifactId, mode: "live" | "snapshot", access: "public_read" | "public_db" | "org_member" })`, `artifacts_set_visibility({ id, visibility: "public" })`, `artifacts_revoke_shares`, `artifacts_create_frame` (signed iframe). Read: `artifacts_read_file`; ACL DB: `artifacts_db_op` (`get`, `list`, `set`, `patch`, `delete`).
5. **Governance, sources & links:**
   - `artifacts_configure`: freshness (`manual`, `ttl_minutes` `5..10080`, `ttl_days` `1..3650`, `source_hash`, `check_task`), `onStale`, `approval`, `allowedToolkits`, `dataSources`.
   - `settings.dataSources`: `kind: "proxy_secret"` (scope `mode: "proxy"` secret, org-admin only) or `kind: "public_http"` (allowlisted HTTPS); `cacheTtlSeconds` (`0..86400`), `maxCallsPerHour` (`1..1000`), `methods`, `allowedPathPrefixes`. Match `capabilities.sources.allow`; call `window.nosta.sources.fetch(alias, { path, method, query, headers, body, bypassCache })` or `artifacts_fetch_source`. Zero secrets in iframe.
   - Links/clipboard (gesture-gated): `capabilities.links.allowOrigins` (exact `https://` or `"*"` on `app`); `https:`-only `window.nosta.links.open(url)`. Wildcard `["*"]` matching active `manifestHash` gets `allow-popups allow-popups-to-escape-sandbox` (sync 1-click tab, `noopener,noreferrer`); narrowed/empty/stale keep `sandbox="allow-scripts"` via host broker + sticky `Popup blocked` bar. Copy: `window.nosta.clipboard.write(text)` (256 KiB UTF-8 max).
   - Drift: `artifacts_check_staleness({ id, observedSourceHash, applyPolicy: true })` → stale: `flagged` (`flag_only`), inbox ask (`onStale: "inbox_ask"`), or linked `update_existing` refresh (`onStale: "run_refresh_task"`).
   - Tasks/checks: `artifacts_link_task` (`mode: "update_existing" | "create_new"`, `strategy: "new_revision" | "draft_proposal"`), `artifacts_list_tasks`, `artifacts_unlink_task`; `artifacts_get_checks`, `artifacts_write_checks`.

## 2. Custom Plugins
- **Git (auto-synced):** `.nosta/artifacts/<key>.artifact.json` (`ArtifactTypeManifest`: `schemaVersion: 1`, `contract: "0.2.47"`, `key`, `title`, `description`, `contentMode`, `capabilities`, `states`, `defaultSettings`, opt `dataSchema`, `icon`, `tint`); `.nosta/artifacts/<key>/SKILL.md` → `manifest.skillMarkdown`; `.nosta/artifacts/<key>/*` opt read-only `overlay` viewer (`index.html`, `app.js`, `styles.css`; `window.nosta.*`: `artifact`, `db`, `files`, `assets`, `toolkits`, `sources`, `links`, `permissions`, `downloads`, `user`, `sample`; 0 secrets).
- **MCP:** `artifacts_register_type({ manifest, bundleFiles })` registers/updates scope type (org admins: `artifacts_delete_type`). Changing `capabilities`/`manifestHash` re-binds grants (`artifacts_grant_permissions`, `artifacts_revoke_permissions`) to new rev.

## 3. Standalone HTML
1. `C artifact guide --json '{"modules":["spec"]}'` (per Routing). 2. `C artifact lint`, fix errors. 3. `C artifact publish --json '{...}'` (`guideRead: true`, `slot`: `spec | ship | evidence | artifact` or `flow.tabs` id, inner HTML/SVG per tab, preset, `libs`: `echarts`, `mermaid`, `lucide`, `highlight`). Never hand-roll `<!doctype html>`, `<html>`, `<head>` — CLI injects Hand-Inked Studio warm-paper/neutral-charcoal tokens, `Plus Jakarta Sans Variable` + `IBM Plex Mono` + `Caveat`, theme sync, tab-hash persistence.
- **Presets:** `nosta-editorial` (default: specs, RFCs, reviews, research); `nosta-diagnostic` (traces, tests, perf, incidents, evals); `nosta-blueprint` (arch, C4, Crow's Foot ERDs, state machines).
- **Visuals:** inline SVG (`.svg-diagram`, `viewBox="0 0 680 H"`) custom diagrams/timelines; Mermaid (`libs: ["mermaid"]`, ≤4 cols, ≤3 `sequenceDiagram` participants, TD); ECharts (`libs: ["echarts"]`) trends/distributions/heatmaps/timelines. Link primary sources, `tabular-nums` durations, newest/summary tabs first.
