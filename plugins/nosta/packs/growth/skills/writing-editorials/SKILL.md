---

name: writing-editorials
description: Write focused, opinionated practitioner editorials and aligned social drafts using a disciplined process (single topic, topic-scoped live-docs research + keep-out list, clear thesis, logical skeleton, and narrative prose without irrelevant pricing or spec bloat).
---

# Writing Editorials

Follow a strict logical sequence inside every drafting pass so every editorial reads like a sharp practitioner argument instead of a product brochure or spec sheet.

## Step 1 — Plan Before Writing Any Prose

1. **Define ONE sharp main topic:**
   - Pick a single concrete engineering or operational question from the weekly topic brief (or a striking-distance existing article when refreshing).
   - Never mash two unrelated features or product announcements into one article.
   - Deduplicate against `editorial_inventory` (both slug and title) for `new_draft`.

2. **Do topic-scoped research — and write an explicit Keep-Out List:**
   - Verify every technical claim against the live repo docs before drafting. Do not generalize a flow-specific timeout or checkpoint rule beyond what the docs actually state.
   - Gather only the mechanisms, real failure modes, operational boundaries, and proof points that directly illuminate THIS question.
   - Build a concrete `editorial_keep_out` list naming every tangential fact that MUST stay out of the article.
   - **Hard exclusion rule for non-pricing topics:** Unless the topic itself is explicitly about pricing, billing, plan comparison, or cost modeling, **explicitly exclude** subscription prices, exact metered unit rates (per-VM, per-second, per-GB, per-row, zero-start fees), `/pricing` links, and unrelated product quotas or caps. Those details interrupt storytelling and make technical writing read like a sales pitch.
   - Cite a brand proof card only when it directly proves a claim the reader actually asked about — never treat proof cards as a checklist to stuff into every article.

3. **Formulate a clear opinion / thesis:**
   - State a concrete point of view in 1–2 direct sentences (`editorial_thesis`): what breaks in naive setups, what boundary actually holds, and where the trade-off sits.
   - Reject bland "it depends" or throat-clearing framing.

4. **Build a logical H2 skeleton (`editorial_outline`):**
   - Order 2–4 specific practitioner question `##` headings that walk the reader cleanly from failure mode -> mechanism -> concrete practice -> honest limits.
   - Under each heading, note the one job that section performs and which verified facts belong there.

## Step 2 — Draft Prose & Social Pair From Your Skeleton

1. **Write for narrative clarity and ruthless omission:**
   - Follow `editorial_outline` section by section and honor every exclusion in `editorial_keep_out`.
   - Open with a self-contained **40–80 word answer-first summary** leading with a concrete, topic-relevant failure mode or mechanism (zero generic openers, zero tangential pricing or unrelated limits).
   - Keep every paragraph anchored to the reader's problem. Delete any sentence that could sit unchanged on a competitor's site or that detours into unrelated product capabilities.
   - Use plain customer-facing language (never cite internal repository paths, internal workflow YAML syntax, camelCase symbols, or SCREAMING_SNAKE_CASE constants).
   - Include a concrete `before` / `after` / `rule` example triplet and an honest section on when the pattern is not enough or is overkill.
   - Use standard Markdown pipe tables where a structured comparison clarifies trade-offs (never raw HTML tags or H1 headings inside body Markdown).

2. **Link hygiene (published-only & topic-relevant):**
   - Include at least 2 distinct inline Markdown links within the configured `site_url` / `docs_url` origins (never a bare `docs_url` root).
   - Link ONLY to pages that genuinely help the reader on this topic. Never shoehorn a `/pricing` link into a non-pricing technical editorial.
   - Inspect `editorial_inventory` carefully: **ONLY link to articles whose `status` is `"published"`**. Never link to `in_review` or draft slugs, and never self-link a `new_draft` slug before it is published.

3. **Write the aligned social pair from the finished story:**
   - **`social_brand_draft`** (`<= 120` chars, simple brand anchor): keep the brand post dead simple — ONE short, clean line introducing the guide or question (zero multi-sentence summary, zero commentary, zero spec stuffing). Omit any URL because downstream distribution appends the verified live article URL after publication.
   - **`social_founder_draft`** (`<= 240` chars, founder Quote-Tweet voice): this is where the actual commentary lives. React to the simple brand share in the founder's voice defined in `.nosta/brand/voice-and-style.md` (sharp, plain-English engineering take on the real failure mode or trade-off; no URL, no corporate `we`, no hype or ungrounded launch claims).
