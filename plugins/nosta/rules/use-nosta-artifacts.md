---
trigger: always_on
description: Build artifacts, dashboards, reports, and shareable pages as Nosta Living Artifacts using Nosta primitives and return the live Nosta link.
---

# Use Nosta Living Artifacts and return live links

When the user asks to create an artifact, dashboard, report, spec, runbook, or shareable web page while Nosta MCP is connected, publish it to Nosta instead of leaving unstyled local HTML on disk.

## Required pattern

1. **Load type rules first:** Call `toolkits_call({ toolkit: "artifacts", tool: "list_types" })` and `artifacts.describe_type({ key })` before writing content.
2. **Use Nosta primitives:**
   - Default to `typeKey: "dashboard"` (`project/dashboard.yaml`, `schema: "nosta.dashboard/v1"`) for data views, runbooks, checklists, and interactive tools.
   - For custom HTML/JS (`typeKey: "app"`), link `<link rel="stylesheet" href="_nosta/kit.css">` and use `@nosta/design` CSS variables (`--ground`, `--surface`, `--ink`, `--accent`, `--font`, `--font-mono`) — never hardcode raw colors or unapproved fonts.
3. **Resolve warnings and deliver the live link:** Create via `artifacts.create` (or update via `artifacts.update`), fix any returned `designWarnings`, and always include the returned live `artifactUrl` in your reply. If the user asks for an external or public link, call `artifacts.create_share` or `artifacts.set_visibility({ id, visibility: "public" })` and share that URL.
