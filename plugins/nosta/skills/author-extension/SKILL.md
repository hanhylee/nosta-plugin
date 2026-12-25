---
name: author-extension
description: Create a reusable local plugin extension in a project's .nosta/extensions/<name>/ with skills, rules, standards, starter Flows, or local tools. For third-party MCP servers or APIs, use author-integration.
---

# Author a local plugin extension

Use this skill when a team or user wants to package reusable skills, rules, standards, starter Flows, or local scripts as a self-contained plugin extension under `.nosta/extensions/<name>/`.

For an extension that talks to a third-party MCP server or external HTTP API, use `author-integration` instead so official provider provenance, safety caps, and standalone verification are enforced.

> Use author-extension to create a project extension in `.nosta/extensions/release-checks/` with one skill, one rule, and one starter Flow. Preview registration with `--dry-run` before installing.

## Layout

Choose a lowercase slug matching `^[a-z0-9][a-z0-9_-]{0,63}$` and keep the directory name equal to `name` in `extension.json`:

```text
.nosta/extensions/<name>/
├── extension.json          # Required manifest (version: 1, extensionVersion, name, description, optional extends)
├── skills/<skill>/SKILL.md # Optional reusable skills (frontmatter: name + description)
├── rules/<rule>.md         # Optional rules (frontmatter: trigger)
├── standards/<doc>.md      # Optional reference standards
├── flows/<verb>.yaml       # Optional starter Flow templates (validate with `nosta flow validate`)
├── tools/<script>          # Optional deterministic local scripts
└── README.md               # Optional setup and usage notes
```

### Manifest (`extension.json`)

```json
{
  "version": 1,
  "extensionVersion": "0.1.0",
  "name": "release-checks",
  "description": "Reusable release checklist skill, rule, and starter Flow for this team."
}
```

- `version: 1` identifies the extension manifest schema format.
- `extensionVersion` records the extension's own semver release (`0.1.0`, `0.1.1`, ...).
- Optional `"extends": ["<parent-extension>"]` declares parent extensions loaded before this extension.
- Never store secrets, credentials, customer data, or machine-specific absolute paths inside the extension directory.

## Workflow

1. **Inspect existing setup first.** Check `.nosta/extensions.json`, `.nosta/extensions/`, and run `nosta doctor --json` so the new slug does not collide with an existing local or installed extension.
2. **Scaffold the extension folder.** Create `.nosta/extensions/<name>/extension.json` plus only the asset directories the team actually needs (`skills/`, `rules/`, `standards/`, `flows/`, `tools/`).
3. **Keep assets clean and portable.**
   - Every `skills/<skill>/SKILL.md` starts with YAML frontmatter (`name:` matching the folder name and `description:`).
   - Every `rules/<rule>.md` starts with YAML frontmatter (`trigger:`).
   - Every `flows/<verb>.yaml` uses a lowercase verb filename, defines verifiable `evidence` / `checks`, and references any local script by project-relative path with `kind: command` and `where: local`.
   - Keep the extension usable offline without a Nosta runtime login, hosted service, or private library.
4. **Validate before registering.**
   - Validate any Flow templates:
     ```sh
     nosta flow validate --json '{"path":".nosta/extensions/<name>/flows/<verb>.yaml","repoRoot":"."}'
     ```
   - Exercise any local scripts in `tools/` directly with synthetic inputs (happy path, valid empty input, and invalid input) before wiring them into a Flow.
5. **Preview registration with `--dry-run`.** Project-local extensions under `.nosta/extensions/` do not auto-register; pass their explicit path to `nosta init`:
   ```sh
   nosta init claude --project --extension ./.nosta/extensions/<name> --dry-run
   ```
   If the project already has extensions in `.nosta/extensions.json`, include all existing extension names and paths in the command so earlier selections are preserved. Stop on collisions, missing sources, or unexpected replacements.
6. **Leave activation under the owner's control.** Show the created files, validation output, and `--dry-run` preview before running `nosta init` without `--dry-run`.

## Keep project config separate

- Put reusable team conventions inside `.nosta/extensions/<name>/`.
- Put single-repo schedules, thresholds, credentials (via `nosta secret` or a local credential manager), and repo-specific overrides outside the extension in `.nosta/flows/`, `.nosta/skills/`, and `.nosta/tools/`.
- Project-local extensions (`.nosta/extensions/<name>/`) stay separate from home-wide extensions installed in `~/.nosta/extensions/` (via `nosta extensions install <name>`).
