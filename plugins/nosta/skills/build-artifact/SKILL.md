---
name: build-artifact
description: Create, update, govern, and author Nosta Living Artifacts (built-in and custom artifact type plugins via Remote MCP `artifacts_*` tools, plus standalone Nosta-styled HTML pages via `npx -y @nostadev/mcp artifact guide` and `artifact publish`).
---

# Building & Using Nosta Artifacts

When asked to build an artifact, dashboard, report, spec, or shareable page, **always publish it as a Nosta Living Artifact using Nosta primitives and return the live Nosta link (`artifactUrl` or share URL)** — never leave unstyled local HTML on disk.

Nosta supports two complementary artifact workflows:

1. **Living Artifacts (`artifacts_*` toolkit over Remote MCP — works with zero local CLI on `PATH`)** — typed, versioned, interactive, and freshness-governed artifacts (`dashboard`, `app`, `flow_page`, `markdown`, `openapi_spec`, `seo_article`, `diff`, `media`, or custom artifact type plugins).
2. **Standalone HTML Flow Pages (CLI `npx -y @nostadev/mcp artifact guide` + `artifact lint` + `artifact publish`, or `nosta ...` if installed globally)** — quick one-off editorial specs, diagrams, diagnostics reports, and charts styled with Nosta's built-in Hand-Inked Studio shell.

### Routing Table (Need → Primitive → Guide Module)

| Need                                                                    | Artifact Type / Primitive                                                                                             | Guide Module(s)                              |
| :---------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------- | :------------------------------------------- |
| Data cockpit, runbook, prompt/code showcase, zero-HTML interactive tool | `dashboard` (`project/dashboard.yaml` — `schema: "nosta.dashboard/v1"`, Hand-Inked Studio widgets + `meta.theme`)     | `yaml`, `tokens`, `review`                   |
| Custom interactive HTML/JS app inside Frame CSP                         | `app` (`index.html` linking `<link rel="stylesheet" href="_nosta/kit.css">`)                                          | `app-kit`, `tokens`, `interactive`, `review` |
| Spec, RFC, design decision, ship proof                                  | `flow_page` (`npx -y @nostadev/mcp artifact publish` on `slot: "spec"` / `"ship"`)                                    | `spec`, `diagnostics`, `diagram`, `review`   |
| Charts, diagrams, traces                                                | `flow_page` with `libs: ["echarts"]` / `["mermaid"]` or `dashboard` charts                                            | `chart`, `diagram`, `diagnostics`            |

### 4-Step Guardrail, Lint & Independent Review Protocol

1. **Never fight the kit:** Do not override Nosta tokens with raw hex/rgb/hsl colors, `Inter` / `JetBrains Mono` / `Segoe UI` fonts, or inline `style=` on `.nosta-*` primitives. Use `meta.theme` (`brand_color`, `radius`) in YAML or `@nosta/design` CSS vars (`--ground`, `--surface`, `--sunken-1`, `--ink`, `--icon-base`, `--accent`, `--nosta-radius`).
2. **Lint & resolve warnings before sharing:** Run `npx -y @nostadev/mcp artifact lint --file <path>` (or `nosta artifact lint --file <path>` if installed globally; auto-detects HTML fragments and `nosta.dashboard/v1` YAML) and resolve all `error` findings and any `designWarnings` returned by `artifacts.create` / `artifacts.update` / `artifacts.publish`.
3. **Self-review against `review` module:** Load `npx -y @nostadev/mcp artifact guide --json '{"modules":["review"]}'` to check Flag-on-Sight rules (unlabelled icon buttons, lone Unicode glyphs, raw colors outside `<svg>`) without false-positiving prose arrows or `code_block.code` snippets.
4. **Independent Unbiased Artifact Review (mandatory before sharing):** Never hand off or share a user-facing or prospect-facing Living Artifact based on HTTP 200 or author self-checks alone. After publishing and minting the share/frame URL, launch a **fresh, read-only independent reviewer** (separate context / external model, e.g. `gpt-6.1-sol` or dedicated QA reviewer) given only the live URL, intended audience, and this rubric:
   - **Live interactive verification (desktop + mobile):** Open the exact share/frame URL the recipient will open and exercise every interactive control (views/tabs, language and theme toggles, search/filters, drawers, checklists, triage/action buttons, forms, copy buttons, external links).
   - **Zero dead or failing controls:** Confirm zero `"Save failed"`, `"Could not verify record"`, silent no-ops, or broken links under the actual share access level (`public_read`, `public_db`, or `frame`).
   - **Visual craft & state clarity:** Catch ugly or unpolished widget chrome, text clipping/overlap, broken contrast, or ambiguous state transitions (every action must make its effect unmistakable, e.g. completed/archived state + Undo/Reopen).
   - **Factual honesty & 5-second credibility:** Verify customer/domain facts are accurate, template/sample rows are clearly labeled, multilingual toggles translate all visible sections, and a real recipient would trust the artifact within 5 seconds.
   - **Gate:** Require **`P1: 0 / P2: 0` (Approved)** from the independent reviewer before delivering the link. If any P1 or P2 finding is raised, fix the artifact (or underlying viewer bug), publish a new revision, and run a fresh review pass.

---

## 1. Using Living Artifacts (`artifacts_*` Toolkit)

With default slim Remote MCP (`POST /mcp`), discover tools with `toolkits_search({ query: "artifacts" })`, inspect schemas with `toolkits_describe({ toolkit: "artifacts", tool })`, and invoke via `toolkits_call({ toolkit: "artifacts", tool, arguments })` (or directly by `artifacts_<tool>` when connected with `?mode=full`, or via CLI `npx -y @nostadev/mcp artifacts.<tool> --help`).

Always inspect the Artifact Type's manifest and `SKILL.md` before writing an instance:

1. **Discover available types:** Call `artifacts_list_types` to see built-in types (`flow_page`, `diff`, `media`, `app`, `openapi_spec`, `seo_article`, `markdown`, `dashboard`) and any scope-registered or workspace-bundled custom types.
2. **Load the type's rules:** Call `artifacts_describe_type({ key })` and follow its `manifest.skillMarkdown`, `contentMode`, `states`, `capabilities`, and `dataSchema`.
3. **Create an instance (revision 1):** Call `artifacts_create` with `typeKey`, `title`, optional `collection`/`slug`/`status`, and the content matching the type's `contentMode`:
   - `standalone` (`app`, `flow_page`): supply `html` or `files` (e.g. `index.html` + relative JS/CSS assets). For `app`, include `<link rel="stylesheet" href="_nosta/kit.css">` to get `@nosta/design` tokens, `.nosta-prose`, `.nosta-code`, `.nosta-steps`, and `.nosta-prompt` under Frame CSP with zero build step.
   - `overlay` (`dashboard`, `openapi_spec`, custom viewer plugins): write ONLY instance files under `project/` — for `dashboard`, author a single validated `project/dashboard.yaml` (`schema: "nosta.dashboard/v1"`) with optional `meta.theme` (`brand_color`, `radius`) and registered zero-HTML widgets (including `code_block`, `steps`, `prompt_card`, and `prose`; inspect the live widget list via `artifacts_describe_type({ key: "dashboard" })`); for `openapi_spec`, write `project/openapi.json`. The viewer overlays `project/` onto the type's read-only bundle.
   - `record` (`seo_article`, structured collections): supply structured `data` (stored in the bound collection/BYO D1 + R2) and follow declared `states` transitions (e.g. `draft -> in_review -> published -> archived`).
   - `binary` (`diff`, `media`): binary deliverables attached via `files` or media/diff upload endpoints.
4. **Update with immutable revisions & optimistic concurrency:** Call `artifacts_update({ id, ifMatch, files, deleteFiles, data, status, sourceHash, summary })` to append revision `vN+1`. Inspect history with `artifacts_revisions` and restore prior revisions with `artifacts_rollback`.
5. **Publish, share, and always return a live link:**
   - Every `artifacts_create`, `artifacts_update`, `artifacts_publish`, and `artifacts_rollback` response includes `artifactUrl` (`https://app.nosta.dev/artifacts/item/<id>`) and `publicUrl` (when public). Always include the clickable live URL in your response to the user, and resolve any returned `designWarnings`.
   - Call `artifacts_publish` to promote a revision (or upsert a ticket-bound `flow_page` deliverable in one step).
   - Call `artifacts_create_share({ artifactId, mode: "live" | "snapshot", access: "public_read" | "public_db" | "org_member" })` or `artifacts_set_visibility({ id, visibility: "public" })` when the user wants an external/public link (`artifacts_revoke_shares` to revoke), or `artifacts_create_frame` for a signed in-app iframe URL.
   - Read overlay-resolved files with `artifacts_read_file` and execute ACL-checked reactive state operations with `artifacts_db_op` (`get`, `list`, `set`, `patch`, `delete`).
6. **Settings, freshness, live data sources, and linked tasks:**
   - Configure freshness (`manual`, `ttl_minutes` `5..10080`, `ttl_days` `1..3650`, `source_hash`, `check_task`), `onStale` policy (`flag_only`, `inbox_ask`, `run_refresh_task`), `approval`, `allowedToolkits`, and `dataSources` via `artifacts_configure`.
   - Bind governed live data sources inside `settings.dataSources` (`kind: "proxy_secret"` referencing a scope-owned `mode: "proxy"` secret, org-admin only; or `kind: "public_http"` for allowlisted HTTPS origins) with per-source configurable `cacheTtlSeconds` (`0..86400`), `maxCallsPerHour` (`1..1000`), `methods`, and `allowedPathPrefixes`. Declare matching `capabilities.sources.allow` in the artifact type manifest and call them from the sandboxed iframe via `window.nosta.sources.fetch(alias, { path, method, query, headers, body, bypassCache })` (or via `artifacts_fetch_source`). Secrets never enter the iframe.
   - Declare allowed external link origins in `capabilities.links.allowOrigins` (exact `https://` origins or `"*"` on `app`) and open external actions directly in one click via `window.nosta.links.open(url)` (gesture-gated, `https:` only). Wildcard `["*"]` types whose revision `manifestHash` matches the active type manifest receive `allow-popups allow-popups-to-escape-sandbox` so `links.open` opens tabs synchronously in one click with `noopener,noreferrer`; narrowed-origin, empty, and stale-revision types remain strict `sandbox="allow-scripts"` and route through the host broker with a sticky `Popup blocked` fallback bar. Copy text from sandboxed iframes inside user click handlers via `window.nosta.clipboard.write(text)` (gesture-gated, 256 KiB UTF-8 max).
   - Evaluate drift via `artifacts_check_staleness({ id, observedSourceHash, applyPolicy: true })`, which marks the artifact stale, reports `flagged` for `flag_only`, creates an inbox ask when `onStale: "inbox_ask"`, and triggers linked `update_existing` refresh workflows when `onStale: "run_refresh_task"`.
   - Link schedules or workflow definitions via `artifacts_link_task` (`mode: "update_existing" | "create_new"`, `strategy: "new_revision" | "draft_proposal"`), inspect with `artifacts_list_tasks`, remove with `artifacts_unlink_task`.
   - Manage interactive checklist state with `artifacts_get_checks` / `artifacts_write_checks`.

---

## 2. Authoring Custom Artifact Type Plugins

You can define reusable custom Living Artifact types in two ways (both use `schemaVersion: 1` and `contract: "0.2.47"`):

### Option A: Workspace-Owned Type in `.nosta/artifacts/` (Git-Backed)

Commit a manifest file and companion folder under `.nosta/artifacts/` in your repository so workspace bundle sync automatically registers and updates the type:

- `.nosta/artifacts/<key>.artifact.json` — valid `ArtifactTypeManifest` (`schemaVersion: 1`, `key`, `title`, `description`, `contract: "0.2.47"`, `contentMode`, `capabilities`, `states`, `defaultSettings`, optional `dataSchema`, `icon`, `tint`).
- `.nosta/artifacts/<key>/SKILL.md` — authoring guide loaded into `manifest.skillMarkdown` whenever an agent calls `artifacts_describe_type({ key })`.
- `.nosta/artifacts/<key>/*` — optional read-only viewer bundle files (e.g. `index.html`, `app.js`, `styles.css`) for `overlay` types. Inside the sandboxed Frame, the viewer uses `window.nosta.*` (`artifact`, `db`, `files`, `assets`, `toolkits`, `sources`, `links`, `permissions`, `downloads`, `user`, `sample`) and never embeds secrets in client code.

### Option B: Register Directly via MCP (`artifacts_register_type`)

Call `artifacts_register_type({ manifest, bundleFiles })` to register or update a scope-owned custom type immediately (org admins can remove custom types via `artifacts_delete_type`). Whenever a type's `capabilities` or `manifestHash` changes, interactive capability grants (`artifacts_grant_permissions` / `artifacts_revoke_permissions`) re-bind to the new revision and `manifestHash`.

---

## 3. Standalone HTML Pages (`npx -y @nostadev/mcp artifact guide` + `artifact publish`)

For standalone Flow deliverables (specs, ship verification records, architecture diagrams, diagnostics reports, charts) without a custom type bundle (use `nosta ...` if `@nostadev/mcp` is installed globally, otherwise prefix with `npx -y @nostadev/mcp`):

1. **Load design modules first:** Run `npx -y @nostadev/mcp artifact guide --json '{"modules":["spec"]}'` with only the modules needed (`spec`, `diagram`, `diagnostics`, `chart`, `interactive`, `tokens`, `yaml`, `app-kit`, `review`).
2. **Lint before publishing:** Run `npx -y @nostadev/mcp artifact lint --file <path>` on HTML fragments or `project/dashboard.yaml` and fix every reported error.
3. **Publish fragments inside Nosta's shell:** Run `npx -y @nostadev/mcp artifact publish --json '{...}'` with `guideRead: true`, `slot` (`spec`, `ship`, `evidence`, `artifact`, or a custom tab id from `flow.tabs`), inner HTML/SVG fragments per tab, a style preset, and required `libs` (`echarts`, `mermaid`, `lucide`, `highlight`).

Never hand-roll `<!doctype html>`, `<html>`, or `<head>` wrappers inside tab fragments — the Nosta CLI injects Hand-Inked Studio warm-paper/neutral-charcoal tokens, typography (`Plus Jakarta Sans Variable` + `IBM Plex Mono` + `Caveat`), theme sync, and tab-hash persistence automatically.

| Preset                        | Use for                                                              |
| ----------------------------- | -------------------------------------------------------------------- |
| `nosta-editorial` _(default)_ | Specs, RFCs, design reviews, research reports                        |
| `nosta-diagnostic`            | Traces, test runs, perf profiles, incident reports, eval comparisons |
| `nosta-blueprint`             | System architecture, C4 diagrams, Crow's Foot ERDs, state machines   |

### Craft & Anti-Slop Rules

- **Lead with the answer:** Put a one-sentence executive callout (`.callout`) or compact monochrome `.kpi-grid` at the top of the first tab.
- **Keep surfaces monochrome neutral:** All `.card` and `.kpi` blocks stay neutral (`--surface` + `--line`). Use semantic classes (`.c-sage` pass, `.c-amber` warn, `.c-terracotta` fail) strictly on small status badges, trace borders, and progress bars — never pastel-filled cards or raw hex colors.
- **Choose the right visual:** Inline SVG (`.svg-diagram`, `viewBox="0 0 680 H"`) for custom diagrams/timelines; Mermaid (`libs: ["mermaid"]`, hard ≤ 4 horizontal columns, ≤ 3 participants for `sequenceDiagram`; prefer `TD`); Apache ECharts (`libs: ["echarts"]`) for trends, distributions, heatmaps, and timelines.
- **Keep evidence concrete:** Link primary sources, record measured durations in `tabular-nums`, and put newest/summary tabs first.
