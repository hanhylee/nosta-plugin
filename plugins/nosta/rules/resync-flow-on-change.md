---

trigger: always_on
description: Resync flow artifacts immediately when a decision or design changes.
---

# Resync flow artifacts immediately when a decision or design changes

Whenever the owner changes a settled invariant or design after publishing the Spec artifact, update the source immediately and re-sync the `spec` Flow tab before continuing implementation or shipping.

## Required pattern

1. Update the Spec source as soon as an invariant or design decision changes.
2. Rebuild and publish `slot: "spec"` through `nosta artifact publish` or `nosta flow sync` immediately.
3. Never wait until ship time to reconcile a stale Spec; keep the `spec` tab aligned with the agreed design.
4. Before shipping (or pausing on a `critical` risk zone), publish the cumulative `difit` `diff` and the single `ship` verification tab (`slot: "ship"`) using Nosta's `ProofBundle` components, and include the clickable Flow URL.
