# Bundled Growth Engine Pack Standard

The bundled `growth` pack ships Nosta's Core Hybrid growth engine as a reusable, parameterized extension pack so repositories consume it without duplicating core flow YAML or Living Artifact HTML.

---

## 1. Pack Contents

Installing `--pack growth` provides:

- **19 Core Hybrid Flows (`flows/*.yaml`)**:
  - **Daily pulse (`08:00 UTC`, `$0` VM starts)**: `run_daily_growth_pulse`, `collect_github`, `collect_hn`, `collect_search_console`, `collect_x_owned`, `collect_plg_signals`, `persist_and_score`, `sync_outcomes`, `send_daily_seo_report`.
  - **Weekly engine (`12:00 UTC` Tuesday)**: `run_weekly_growth_engine`, `reconcile_and_brief` (brief + `editorial_topic_brief`), `draft_editorial` (structured draft -> independent fresh-VM draft review -> 144h Inbox gate), `distribute_marketing`, `run_sales_pipeline`, `run_aeo_audit`.
  - **Per-lead pitch-artifact sales engine (Stages 1–3)**: `source_leads` (Exa + optional user feed -> `sales-lead-guard.ts` -> 5-slot upsert), `upsert_crm_lead` (deterministic `intHashes` D1 row key + collision guard + non-destructive `set`/`patch`), `build_pitch_artifact` (bespoke `typeKey: "app"` HTML + `pitch-artifact-guard.ts` + fresh-VM critic -> private draft), `update_lead_stage` (contact resolution, manual touches, reply/demo/lost/suppress auto-stop).
- **Live Dashboard Artifact (`artifacts/growth-os/index.html`)**: 5-tab Growth Report Living Artifact (`Full Report`, `All AI Queries`, `SEO`, `Content & Social`, `Outreach`) hydrating instantly from `localStorage` + Artifact DB snapshots (`pulse/latest`, `outcomes/latest`, `brief/latest`, `aeo/latest`, `seo/latest`, `seo/history/*`, `editorial/latest`, `marketing/latest`, `marketing/pending`, `crm/latest`, `crm/leads/*`) with explicit Refresh, `#seo` / `?tab=seo` deep-linking, and optional Managed D1 (`toolkits:storage`) sync.
- **Bundled Verification, CRM & Cover Tools (`tools/*.ts`)**: `tools/growth-brief-guard.ts` (stage-locked `isolation: values` post-hook enforcing stage output contracts, customer-facing copy guardrails, published-only internal links, non-pricing exact unit-cost exclusion, inventory dedupe, release-grounded social launch claims, and cover attachment), `tools/crm/index.ts` (zero-dependency 16-state CRM lead state machine & canonical `lead_id`/domain helpers), `tools/sales-lead-guard.ts` (Stage 1 zero-hallucination email check, domain/email dedupe, rubric & discard guards), `tools/pitch-artifact-guard.ts` (Stage 2 design lint, CSP/read-only safety, interactive wiring, prospect grounding, synthetic-data label, CTA & SHA-256 guard), and `tools/editorial-cover.ts` (deterministic zero-dependency 1200×750 axonometric PNG cover renderer with 11 motifs).
- **Skills & Standard**: `skills/running-growth-engine/SKILL.md`, `skills/writing-editorials/SKILL.md`, `skills/reviewing-editorials/SKILL.md`, `skills/sourcing-leads/SKILL.md`, `skills/building-pitch-artifacts/SKILL.md`, `skills/reviewing-pitch-artifacts/SKILL.md`, and `standards/growth-engine.md`.

---

## 2. Consumer Repository Setup

1. Declare `"growth"` in `.nosta/packs.json` (created automatically by `nosta init --project --pack growth`):

   ```json
   {
     "version": 1,
     "packs": ["coding", "growth"]
   }
   ```
2. Author company-specific brand docs in `.nosta/brand/`:
   - `brand-foundation.md`
   - `voice-and-style.md`
   - `signal-analysis-lens.md`
   - `channel-playbooks.md`
   - `proof-cards.md`
3. Provision a Managed D1 database (`growth`) with four typed entity tables (`pulses`, `outcomes`, `briefs`, `crm_leads` via `storage.databases_create` / `storage.databases_table` with typed `columns`) and publish `growth-os/index.html` as a Living Artifact, then pass org-specific parameters (`growth_db_id`, `nosta_org_id`, `growth_artifact_id`, `nosta_app_origin`, `brand_name`, `site_url`, `docs_url`, `editorial_author`, `editorial_path_prefix`, `npm_package`, `github_repo`, `hn_query`, `hn_min_points`, `x_username`, `gsc_site_url`, `brand_social_handle`, `founder_social_handle`, `demo_artifact_url`, `week_releases`, `banned_copy_patterns`, `buffer_brand_channel_id`, `buffer_founder_channel_id`, `outreach_from_email`, `outreach_from_name`, `aeo_q1`..`aeo_q10`) via flow values or repo-local extensions. Never hardcode database UUIDs, org IDs, or secrets in tracked files.
   - `banned_copy_patterns` accepts up to 32 newline-separated entries, each up to 200 characters, formatted as literal substrings (optionally `|`-separated) or safe `/pattern/flags` regular expressions (no nested quantifiers). Exceeding these limits or supplying malformed/unsafe regex fails validation closed before staging any editorial or social draft.

---

## 3. Replacement and Extension Semantics (Zero Duplication)

- **Automatic bundle layering**: When `nosta sync` (`packWorkspaceBundle`) packs a repository with `.nosta/packs.json`, it resolves declared packs in lineage order and layers each pack's `flows/*.yaml`, `artifacts/**`, `skills/**`, and `tools/**` into `.nosta/flows/`, `.nosta/artifacts/`, `.nosta/skills/`, and `.nosta/tools/` inside the bundle only for paths not already present in the repository.
- **Exact replacement**: Commit `.nosta/flows/<name>.yaml`, `.nosta/artifacts/<path>`, `.nosta/skills/<name>/SKILL.md`, or `.nosta/tools/<path>` in your repository to override a bundled pack asset. Both bundle packing and `nosta init` upgrades preserve repo-local replacements.
- **Inheritance (`extends:`)**: Commit `.nosta/flows/<custom_name>.yaml` with `extends: <pack_flow_name>` to override selected parameters or steps while inheriting upstream pack updates automatically.
- **Upgrades**: Re-running `nosta init --project --pack growth` upgrades unmodified bundled flows from known prior baselines while preserving any repo-local edits.

## 4. Weekly validation

Deploy support for `isolation: values` before upgrading the bundle. Use one cloud VM with Bun 1.4.4, distinct unprivileged `node` and `nobody` accounts, `pkill`, `pgrep`, and IPv4 and IPv6 owner rules. Both accounts can reach only the local IPv4 proxy. An unavailable account, process check or network rule stops the brief.

The runner snapshots the selected tools and original inputs before starting the writer. Treat repository overrides as trusted code. The validator starts with a clean home, temporary directory and environment. It receives no hook secrets. Keep the writer’s JSON and the validated output under 256 KiB each. Replace the candidate atomically with a flat string map. The runner rejects unchanged, missing, linked or malformed output.

## 5. Editorial approvals and verification

Keep new drafts in `blog_posts` and create a private `editorial_previews` record for each refresh. The Inbox link pins the proposed text and PNG to revision 1. Only the original live revision can receive the approved refresh. A conflict requires a new approval. Never publish a preview or use `editorial/latest` to construct a live write.

After publication, verify the HTML, Markdown, PNG and sitemap. A missing site URL records `httpVerification: skipped`. A failed check leaves `published_unverified`. Use the standalone `verify_only` mode with the recorded ID and published revision once the route is healthy. It checks the recovery record against the current live article and repeats the HTTP checks without staging or publishing.
