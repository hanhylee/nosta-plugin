# Nosta Plugin

Official Nosta Remote MCP manifest, personal workspace setup, and workflow skills for Claude Code and Muse.

## Quick Start
1. Create a plugin token at [app.nosta.dev](https://app.nosta.dev) (**Settings → API keys**).
2. Export `NOSTA_BACKEND_URL="https://app.nosta.dev"` and `NOSTA_PLUGIN_TOKEN="<token>"`.
3. Run `npx -y @nostadev/mcp init` (`--project`, `--pack coding`). Or in Claude Code: `/plugin install nosta --marketplace hanhylee/nosta-plugin`.

## Surfaces & Links
- **Remote MCP (`https://app.nosta.dev/mcp`)**: catalog toolkits, `wait_for_flow`, `validate_flow_yaml`.
- **Local CLI (`nosta`)**: `init`, `flow`, `artifact`, `proof`, `run`, `time`, `secret`, `doctor`, `sync`, `classify-risk`, `signal`.
- **Hooks**: zero native hooks; author explicitly via `create-hooks`.
- Console: https://app.nosta.dev · Docs: https://docs.nosta.dev · Site: https://nosta.dev
