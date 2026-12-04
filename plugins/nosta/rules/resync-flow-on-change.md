---

trigger: always_on
description: Resync flow artifacts immediately when a decision or design changes.
---

# Resync flow artifacts immediately when a decision or design changes

Whenever the owner changes a settled decision or design after publishing alignment or spec artifacts, update the source docs immediately and re-sync the affected Flow tabs before continuing implementation or asking to ship.

## Required pattern

1. Update the alignment, spec, or graph source files as soon as a decision changes.
2. Rebuild and publish each affected slot (`alignment`, `spec`) through `nosta artifact publish` or `nosta flow sync` immediately.
3. Never wait until ship time to reconcile stale artifacts; keep every Flow tab aligned with the agreed design.
4. Before asking to ship, publish the cumulative `diff` and **Ship** subtabs (`proof`, `rollout`, `code-health`) and open the ship reply with the clickable Flow URL.
