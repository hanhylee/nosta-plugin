---
name: interpret-inventory
description: Explain a complete inventory count and distinguish a synthetic example from a live observation.
---

# Interpret an inventory count

Read the result of the local `count_inventory` Flow or the standalone command. The supplied fixture is synthetic. Say so, even if the user has a connected account.

1. Require a successful exit and one result with nonnegative integer counts. Check that `open + closed === total`. On an error, report the failed check and keep the previous complete result. Never substitute zero.
2. State the source and scope, then report open and closed counts. For the fixture, say “Synthetic inventory sample. Two of three items are open and one is closed.”
3. A complete empty list means no items in that snapshot. One snapshot cannot show a trend. Keep the result local unless the owner approves sharing.
