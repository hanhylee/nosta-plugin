---

trigger: always_on
description: Access local secrets only through the nosta secret CLI without reading or printing secret files.
---

# Access local secrets only through `nosta secret`

Never read, print, copy, or commit `~/.nosta/secrets/agent.env` or any `.env` or `secrets/` file directly.

- `nosta secret names` / `nosta secret check <KEY...>` — inspect secret key names or presence without printing values.
- `nosta secret set <KEY> [--from-env <VAR>]` — save or update a secret atomically (`0600`) from stdin or an env var.
- `nosta secret exec [--only KEY1,KEY2] -- <cmd> [args...]` — inject secrets into child env and scrub loaded values and token patterns from stdout/stderr.
