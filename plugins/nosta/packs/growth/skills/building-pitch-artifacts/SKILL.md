---

name: building-pitch-artifacts
description: Author bespoke, interactive per-lead Nosta Living Artifacts (typeKey app linking _nosta/kit.css) plus paired concise founder outreach copy for primary_dev and secondary_ops ICP lanes.
---

# Building Per-Lead Pitch Artifacts (Stage 2)

## Hard Constraints

1. **Always author standalone `typeKey: "app"` HTML** (`<!doctype html>`, `<html lang="en" data-style="nosta-pitch-...">`, `<link rel="stylesheet" href="_nosta/kit.css" />`, `<main class="nosta-main">`) sized between `2.5 KiB` and `96 KiB`.
2. **Design System Compliance:** Never hardcode hex/`rgb()`/`hsl()`/`oklch()` colors in CSS or inline `style=` outside `<svg>` fills. Use `@nosta/design` tokens (`var(--ground)`, `var(--surface)`, `var(--panel)`, `var(--ink)`, `var(--ink-2)`, `var(--muted)`, `var(--line)`, `var(--accent)`, `var(--corner-card)`, `var(--corner-control)`). Never override fonts with unapproved families (`var(--font)`, `var(--font-mono)`, `var(--font-hand)` only). Never restyle `.nosta-*`, `.card`, `.kpi`, `.badge`, `.pill`, or `.callout`. Never use unicode glyph icons inside buttons or `aria-hidden="true"` spans — use crisp inline SVGs and `aria-label` on icon-only buttons.
3. **100% Client-Side Safe Interactivity (Zero Broken UX on `/s/` Shares):**
   - Never use `<form>`, `fetch()`, `XMLHttpRequest`, `WebSocket`, `eval()`, `new Function()`, `document.write()`, external `<script src>`, dead `href="#"`, or `window.nosta.db.(set|patch|delete)`.
   - Wire at least 2 meaningful interactive controls (segmented toggle, scenario tabs, range sliders, copy button) inside one clean inline `<script>`. Every button with an `id` or `data-*` action attribute must be handled in `<script>`.
4. **Honest Grounding & Zero PII:**
   - Ground every prospect claim strictly in `sales_prospect_company`, `sales_prospect_domain`, `sales_pain_evidence`, and `sales_public_facts`.
   - Clearly label all simulated scenarios or sample numbers with an explicit visible `Illustrative Demo Data` or `Synthetic Walkthrough` badge.
   - Never embed `sales_recipient` email or personal phone numbers in the HTML.
   - Include a clear booking CTA anchor with exact `href="{pitch_booking_url}" target="_blank" rel="noopener noreferrer"`.

## Two-Lane Blueprints

- **`primary_dev` (Dev Teams & 2–10 Person Software Agencies):**
  1. Top bar (`Prepared for {company} · {domain}`, `Illustrative Demo Data` badge, working Light/Dark theme toggle, booking CTA).
  2. Grounded 3-card Signal Strip mapping verified stack/pain to Nosta primitives (`.nosta/risk-zones.yaml`, fresh read-only Ship Review, single Ship Proof link).
  3. Interactive Before / After Delivery Loop segmented toggle (`Today` vs `With Nosta Risk Gates`).
  4. Interactive 3-PR Risk-Zone & Ship-Proof Simulator (`leaf`, `medium`, `critical` scenarios tailored to their actual stack/work).
  5. Illustrative Weekly Reviewer Load sliders + copyable setup command (grounded in `.nosta/brand/`) + 15-minute setup CTA.
- **`secondary_ops` (Ops / Automation Consultants & Client-Facing Teams):**
  1. Top bar (`Prepared for {company} · {domain}`, `Illustrative Demo Data` badge, Light/Dark toggle, booking CTA).
  2. Grounded 3-card Service Fit Strip mapping their public services & client-handoff friction to Nosta Living Artifacts + approval-gated flows.
  3. Interactive Before / After Client Experience toggle (`Email/PDF Thread` vs `One Live Nosta Link`).
  4. Interactive 3-stage Client Deliverable Previewer (read-only client milestone cards with synthetic demo records — zero write checkboxes).
  5. Illustrative Team Hours sliders + 15-minute setup CTA.

## Paired Outreach Copy (`$NOSTA_VALUES_FILE`)

Write flat string keys: `pitch_title`, `pitch_summary`, `pitch_html`, `sales_subject` (`10..110` chars, peer tone, zero clickbait), `sales_copy_intro` (`60..700` chars, mentions `{company}`, explains in 1–2 sentences why you built this interactive walkthrough for them, **zero raw URLs**), and `sales_copy_close` (`<= 400` chars, concise sign-off).
