---

name: running-growth-engine
description: Install, configure, operate, and customize the bundled Nosta growth pack (daily telemetry pulse, weekly brief, editorial/SEO/AEO, marketing, D1 CRM sales, and Growth OS artifact).
---

## Covers

- Installing the bundled `growth` pack (`nosta init --project --pack growth`) without duplicating core YAML flows or artifact templates.
- Authoring repo-local brand governance docs under `.nosta/brand/`.
- Provisioning Managed D1, publishing the live `growth-os` Living Artifact, and configuring flow parameters.
- Replacing or extending individual pack flows cleanly from `.nosta/flows/`.

## Actions

1. **Install the pack** in the target repo:
   - Run `nosta init --project --pack growth` (or `--packs coding,growth` to combine with software delivery).
   - `nosta init --project --pack growth` installs local starter templates under `.nosta/flows/` (and adds `.nosta/` to `.gitignore`), while tracked git commits in your repo should keep only `.nosta/packs.json`, `.nosta/brand/*`, and any repo-local replacements or `extends:` children. Do not commit unmodified duplicates of the 15 bundled flows.
2. **Author `.nosta/brand/` reference docs** so `reconcile_and_brief` has grounded context:
   - `brand-foundation.md`: positioning, ICP split, pricing anchor, product primitives.
   - `voice-and-style.md`: per-channel voice rules and anti-slop blacklist.
   - `signal-analysis-lens.md`: research questions, pain themes, evidence rules, and 0-100 lead scoring rubric.
   - `channel-playbooks.md`: channel guardrails, approval gates, and TOS boundaries.
   - `proof-cards.md`: atomic source-verified claims and `route-fact` propagation map.
3. **Provision Managed D1 and publish Growth OS**:
   - Create a Managed D1 database named `growth` with initial typed table `pulses` (`storage.databases_create` with `tableName: "pulses"` and `columns`) and create the remaining three typed tables (`outcomes`, `briefs`, `crm_leads`) via `storage.databases_table` (`kind: "createTable"`, typed `columns`), then record the database UUID as `growth_db_id`.
   - Lint and publish the bundled `growth-os` Living Artifact (`artifacts/growth-os/index.html`) via `nosta artifact lint` and `artifacts.create` / `artifacts.publish`, then record its artifact ID as `growth_artifact_id`.
4. **Configure org-specific flow values and secrets** (never hardcode secrets in YAML or git):
   - Values: `brand_name`, `site_url`, `docs_url`, `nosta_app_origin`, `growth_artifact_url`, `editorial_author`, `editorial_path_prefix`, `npm_package`, `github_repo`, `hn_query`, `hn_min_points`, `x_username`, `gsc_site_url`, `gsc_oauth_client_id`, `gsc_28d_start_date`, `seo_report_inbox_enabled`, `seo_email_provider` (`cloudflare` or `resend` for BYO; empty/`nosta` for native Nosta Inbox email), `seo_cloudflare_account_id`, `seo_email_from`, `seo_email_to`, `seo_email_fallback_to_nosta`, `outreach_from_email`, `outreach_from_name`, `brand_social_handle`, `founder_social_handle`, `demo_artifact_url`, `week_releases`, `banned_copy_patterns` (max 32 newline-separated lines, max 200 chars each, literal substrings or safe `/regex/flags`; unsupported or malformed entries fail closed), `nosta_org_id`, `growth_db_id`, `growth_artifact_id`, `buffer_brand_channel_id`, `buffer_founder_channel_id`, and `aeo_q1`..`aeo_q10`.
   - Store third-party tokens in Nosta SecretStore / `nosta secret set` (never read or print secret files).
5. **Replace or extend pack flows without duplication**:
   - **Replace**: add `.nosta/flows/<flow_name>.yaml` in the repo with your customized flow. Both `nosta sync` (`packWorkspaceBundle`) and `nosta init` preserve repo-local files and let them shadow the bundled pack copy.
   - **Extend**: add `.nosta/flows/<custom_name>.yaml` with `extends: <pack_flow_name>` to inherit the bundled flow and override only selected values or steps.
6. **Operate the loops**:
   - `run_daily_growth_pulse` runs daily at `08:00 UTC` with `$0` VM starts across 5 parallel collectors (`collect_github` for npm package downloads or repo stars, `collect_hn` via Algolia HN topic search, `collect_search_console` for 7d/28d clicks, impressions, top pages, top queries, and sitemaps, `collect_x_owned`, `collect_plg_signals`), `persist_and_score`, `sync_outcomes`, and `send_daily_seo_report`, writing authoritative rows to Managed D1, mirroring `pulse/latest`, `outcomes/latest`, `seo/latest`, and `seo/history/{date}` into the Growth OS Artifact DB for instant loads, and optionally dispatching a daily SEO Inbox card (`#seo`) + BYO-first email (Cloudflare Email Sending or Resend, falling back to native Nosta `inbox.create` `notifyEmail` when unconfigured or failing).
   - `run_weekly_growth_engine` runs Tuesdays at `12:00 UTC` with 1 weekly reconciliation VM (`reconcile_and_brief`, emitting the executive brief, CRM scoring, and `editorial_topic_brief` under `guard_stage: "brief"`) followed by 3 parallel tracks: sequential `draft_editorial` -> `distribute_marketing` (where `draft_editorial` runs a structured editorial + social drafting VM followed by an independent fresh-VM draft review with 1 bounded revision pass loaded with bundled `writing-editorials` and `reviewing-editorials` skills and verified by `.nosta/tools/growth-brief-guard.ts` + `.nosta/tools/editorial-cover.ts` before its 144h Inbox approval gate), plus `run_sales_pipeline` and `run_aeo_audit`.

7. **Check runtime support before changing a schedule.** The backend must support the cloud VM post hook with `isolation: values`. Verify the bundle includes both TypeScript tools, then check Bun 1.4.4, process cleanup and proxy-only access for both VM accounts. A failed validator stops the weekly brief. Restore the previous bundle pin if the runner lacks support.

8. **Review each proposed refresh in its own private preview.** Open the Inbox link pinned to revision 1. Check the article, cover, live slug and expected live revision. A rejection or timeout leaves the live article untouched. Start a fresh review if the live revision changed. Keep the private previews as review history.
9. **Retry delivery checks after a publication failure.** Each unverified publication persists a durable recovery record at `editorial/recovery/<draftId>/rev-<revision>` bound to its original `siteUrl` and `editorialPathPrefix`. Repair the route first, then run `draft_editorial` with the exact original `site_url`, `editorial_path_prefix`, and `growth_artifact_id`, `editorial_mode=verify_only`, `editorial_existing_id` set to the recorded draft ID, and `editorial_expected_revision` set to its published revision. Any site, prefix, revision, or key mismatch stops the retry without mutating live articles or newer pending proposals in `editorial/latest`.

## Tools

| Tool                                 | For                                                                                              |
| ------------------------------------ | ------------------------------------------------------------------------------------------------ |
| `nosta init --project --pack growth` | Install pack manifest, skill, standard, and starter templates                                    |
| `nosta sync`                         | Pack workspace bundle with layered pack flows, `skills/**`, `tools/**`, and `growth-os` artifact |
| `nosta artifact lint --file <path>`  | Verify `growth-os` HTML passes all design and structure checks                                   |
| `nosta flow validate`                | Validate repo-local flow replacements and `extends:` children                                    |
| `nosta run <flow>`                   | Execute or dry-run a growth flow locally or in cloud                                             |

## References

Project `.nosta/standards/growth-engine.md`; global `~/.nosta/standards/growth-engine.md`.
