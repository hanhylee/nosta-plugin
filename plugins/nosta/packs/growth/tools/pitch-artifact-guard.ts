// Deterministic `isolation: values` post-hook for `build_pitch_artifact.yaml`.
// Enforces design-lint parity (`_nosta/kit.css`, zero raw colors/disallowed
// fonts/kit restyles/unicode icons/unlabeled icon buttons), Frame CSP safety
// (zero <form>, fetch, window.nosta.db writes, dead # links, JS syntax errors),
// interactive control wiring, prospect grounding, synthetic-data labeling,
// zero recipient PII leaks, exact booking CTA, paired email copy guards,
// byte-size budget (2.5 KiB - 96 KiB), SHA-256 hashing, and stage-locked
// fail-closed `pitch_review` verdicts.
import { createHash } from "node:crypto";

export type PitchValuesMap = Record<string, string>;

export const MIN_PITCH_HTML_BYTES = 2_500;
export const MAX_PITCH_HTML_BYTES = 96_000;
export const DEFAULT_PITCH_BOOKING_URL =
  "https://calendar.app.google/XuVfTHEfKAcWwNHL6";

const KIT_LINK_RE =
  /<link\b[^>]*rel\s*=\s*["']stylesheet["'][^>]*href\s*=\s*["'](?:\.?\/)?_nosta\/kit\.css(?:\?[^"']*)?["'][^>]*>/i;
const KIT_LINK_REV_RE =
  /<link\b[^>]*href\s*=\s*["'](?:\.?\/)?_nosta\/kit\.css(?:\?[^"']*)?["'][^>]*rel\s*=\s*["']stylesheet["'][^>]*>/i;
const NOSTA_STYLE_ATTR_RE = /\bdata-style\s*=\s*["']nosta-[a-z0-9-]+["']/i;
const NOSTA_MAIN_CLASS_RE = /\bclass\s*=\s*["'][^"']*\bnosta-main\b[^"']*["']/i;

const STYLE_TAG_RE = /<style\b([^>]*)>([\s\S]*?)<\/style>/gi;
const SCRIPT_TAG_RE = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
const SVG_BLOCK_RE = /<svg\b[\s\S]*?<\/svg>/gi;
const GENERATED_THEME_BLOCK_RE =
  /^\s*:root\s*\{[\s\S]*?--accent\s*:[\s\S]*?\}\s*(?:@media\s*\(\s*prefers-color-scheme:\s*dark\s*\)\s*\{[\s\S]*?\}\s*)?(?:html\[data-theme=["']dark["']\]\s*\{[\s\S]*?\}\s*)?(?:html\[data-theme=["']light["']\]\s*\{[\s\S]*?\}\s*)?$/;

const RAW_COLOR_RE =
  /#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})\b|\b(?:rgba?|hsla?|oklch|oklab|lab|lch|color-mix)\s*\(/i;
const INLINE_STYLE_ATTR_RE = /\bstyle\s*=\s*(?:"([^"]*)"|'([^']*)')/gi;
const FONT_FAMILY_RE = /font-family\s*:\s*([^;}{]+)/gi;
const APPROVED_LEAD_FONTS = new Set([
  "var(--font)",
  "var(--font-mono)",
  "var(--font-hand)",
  "plus jakarta sans",
  "plus jakarta sans variable",
  "ibm plex mono",
  "caveat",
  "inherit",
  "initial",
  "unset",
  "system-ui",
  "sans-serif",
  "monospace",
  "cursive",
]);

const KIT_RESTYLE_RE =
  /(?:^|[},;\s])(\.(?:nosta-[a-z0-9_-]+|card|kpi|badge|pill|callout))(?:\s*,\s*|\s*\{)/gi;
const LEGACY_SHELL_RE = /#f4f6f8|#0b6e78|\bSegoe UI\b/i;
const EXTERNAL_SCRIPT_SRC_RE = /<script\b[^>]*\bsrc\s*=/i;
const NON_KIT_STYLESHEET_RE =
  /<link\b[^>]*rel\s*=\s*["']stylesheet["'][^>]*>/gi;
const FORM_TAG_RE = /<form\b/i;
const UNSAFE_URI_RE =
  /\b(?:href|src)\s*=\s*["']\s*(?:javascript:|file:|data:text\/html)/i;
const DEAD_HREF_RE = /\bhref\s*=\s*["']\s*(?:#|)\s*["']/i;
const FORBIDDEN_JS_RE =
  /\b(?:eval\s*\(|new\s+Function\s*\(|document\.write\s*\(|fetch\s*\(|XMLHttpRequest\b|WebSocket\b|window\.nosta\s*\.\s*db\s*\.\s*(?:set|patch|delete)\b)/i;

const PLACEHOLDER_RE =
  /\b(?:lorem\s+ipsum|todo\b|tbd\b|coming\s+soon|insert\s+here|placeholder|acme\s+corp|example\.com)\b|\[company\]|\{\{[^}]+\}\}/i;
const SYNTHETIC_LABEL_RE = /\b(?:illustrative|synthetic|demo\s+data)\b/i;
const UNICODE_ICON_RE =
  /^[×✕✖✓✔✗✘→←↑↓↗↘▶▷▼▲◀★☆☀☼☾🌙🔒🔓⚙⚡🔥💡📌📎📋📄📁✨🎯🚀]+$/u;
const BUTTON_TAG_RE = /<button\b([^>]*)>([\s\S]*?)<\/button>/gi;
const ARIA_HIDDEN_SPAN_RE =
  /<span\b[^>]*aria-hidden\s*=\s*["']true["'][^>]*>([\s\S]*?)<\/span>/gi;
const ANCHOR_TAG_RE = /<a\b([^>]*)>/gi;
const RANGE_INPUT_RE = /<input\b[^>]*type\s*=\s*["']range["'][^>]*>/gi;
const RAW_URL_RE = /\bhttps?:\/\/[^\s<>]+/i;
const EXCESS_PUNCT_RE = /[!?]{2,}|^[A-Z0-9\s!?.,:'"-]{12,}$/;

const STOPWORDS = new Set([
  "about",
  "after",
  "agent",
  "agents",
  "build",
  "built",
  "client",
  "clients",
  "code",
  "every",
  "from",
  "have",
  "into",
  "more",
  "nosta",
  "their",
  "there",
  "these",
  "they",
  "this",
  "team",
  "teams",
  "that",
  "with",
  "work",
  "workflow",
  "workflows",
  "your",
]);

interface PitchAuditContext {
  readonly html: string;
  readonly inValues: PitchValuesMap;
  readonly outValues: PitchValuesMap;
  readonly errors: string[];
}

function readStr(map: PitchValuesMap, key: string): string {
  return (map[key] ?? "").trim();
}

const PitchHtml = {
  stripTags(html: string): string {
    return html
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  },
  sha256Hex(value: string): string {
    return createHash("sha256").update(value, "utf8").digest("hex");
  },
  readAttr(attrs: string, name: string): string {
    const re = new RegExp(
      `\\b${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`,
      "i",
    );
    const m = re.exec(attrs);
    return (m?.[1] ?? m?.[2] ?? m?.[3] ?? "").trim();
  },
};

function auditFontDeclaration(ctx: PitchAuditContext, value: string): void {
  const lead = value
    .split(",")[0]
    ?.trim()
    .replace(/^["']|["']$/g, "")
    .toLowerCase();
  if (lead && !APPROVED_LEAD_FONTS.has(lead)) {
    ctx.errors.push(`disallowed lead font-family: ${lead}`);
  }
}

function checkStylesAndDesign(ctx: PitchAuditContext): void {
  const { html, errors } = ctx;
  if (!KIT_LINK_RE.test(html) && !KIT_LINK_REV_RE.test(html)) {
    errors.push('missing <link rel="stylesheet" href="_nosta/kit.css">');
  }
  if (!NOSTA_STYLE_ATTR_RE.test(html)) {
    errors.push('missing data-style="nosta-..." attribute on root html');
  }
  if (!NOSTA_MAIN_CLASS_RE.test(html)) {
    errors.push('missing class="nosta-main" primary container');
  }
  if (LEGACY_SHELL_RE.test(html)) {
    errors.push("contains legacy shell token (#f4f6f8, #0b6e78, or Segoe UI)");
  }

  for (const m of html.matchAll(NON_KIT_STYLESHEET_RE)) {
    const tag = m[0];
    if (!KIT_LINK_RE.test(tag) && !KIT_LINK_REV_RE.test(tag)) {
      errors.push("external or non-kit stylesheet link is forbidden");
    }
  }

  for (const m of html.matchAll(STYLE_TAG_RE)) {
    const attrs = m[1] ?? "";
    const css = m[2] ?? "";
    if (
      /\bdata-nosta-theme\b/i.test(attrs) &&
      GENERATED_THEME_BLOCK_RE.test(css)
    ) {
      continue;
    }
    if (RAW_COLOR_RE.test(css)) {
      errors.push(
        "raw color literal in <style> block (use @nosta/design CSS vars)",
      );
    }
    for (const fm of css.matchAll(FONT_FAMILY_RE)) {
      auditFontDeclaration(ctx, fm[1] ?? "");
    }
    if (KIT_RESTYLE_RE.test(css)) {
      errors.push(
        "kit primitive restyling (.nosta-*, .card, .kpi, .badge, .pill, .callout) is forbidden",
      );
    }
    KIT_RESTYLE_RE.lastIndex = 0;
  }

  const withoutSvg = html.replace(SVG_BLOCK_RE, "");
  for (const m of withoutSvg.matchAll(INLINE_STYLE_ATTR_RE)) {
    const styleVal = m[1] ?? m[2] ?? "";
    if (RAW_COLOR_RE.test(styleVal)) {
      errors.push("raw color literal in inline style attribute");
    }
    for (const fm of styleVal.matchAll(FONT_FAMILY_RE)) {
      auditFontDeclaration(ctx, fm[1] ?? "");
    }
  }
}

function checkAccessibilityAndControls(
  ctx: PitchAuditContext,
  allScriptCode: string,
): void {
  const { html, errors } = ctx;
  let controlCount = [...html.matchAll(RANGE_INPUT_RE)].length;

  for (const m of html.matchAll(BUTTON_TAG_RE)) {
    controlCount += 1;
    const attrs = m[1] ?? "";
    const visibleText = PitchHtml.stripTags(m[2] ?? "");
    const hasLabel =
      Boolean(PitchHtml.readAttr(attrs, "aria-label")) ||
      Boolean(PitchHtml.readAttr(attrs, "aria-labelledby")) ||
      Boolean(PitchHtml.readAttr(attrs, "title"));

    if (!visibleText && !hasLabel) {
      errors.push(
        "icon-only <button> missing aria-label, aria-labelledby, or title",
      );
    }
    if (visibleText && UNICODE_ICON_RE.test(visibleText)) {
      errors.push("lone unicode icon glyph inside <button> (use inline SVG)");
    }

    const btnId = PitchHtml.readAttr(attrs, "id");
    const dataAttrs = [...attrs.matchAll(/\b(data-[a-z0-9-]+)\s*=/gi)].map(
      (d) => d[1] ?? "",
    );
    if (btnId || dataAttrs.length > 0) {
      const wiredById = btnId ? allScriptCode.includes(btnId) : false;
      const wiredByData = dataAttrs.some((da) => {
        const camel = da
          .slice(5)
          .replace(/-([a-z])/g, (_, ch: string) => ch.toUpperCase());
        return allScriptCode.includes(da) || allScriptCode.includes(camel);
      });
      if (!wiredById && !wiredByData) {
        errors.push(
          `unwired interactive button (${btnId || dataAttrs.join(",")}) not referenced in inline <script>`,
        );
      }
    }
  }

  for (const m of html.matchAll(ARIA_HIDDEN_SPAN_RE)) {
    const text = PitchHtml.stripTags(m[1] ?? "");
    if (text && UNICODE_ICON_RE.test(text)) {
      errors.push('lone unicode icon glyph in aria-hidden="true" <span>');
    }
  }

  if (controlCount < 2) {
    errors.push(
      `pitch artifact requires >= 2 interactive controls (got ${controlCount})`,
    );
  }
}

function checkScriptsAndCsp(ctx: PitchAuditContext): string {
  const { html, errors } = ctx;
  if (EXTERNAL_SCRIPT_SRC_RE.test(html)) {
    errors.push("external <script src=...> is forbidden");
  }
  if (FORM_TAG_RE.test(html)) {
    errors.push("<form> tag is blocked by Frame CSP form-action 'none'");
  }
  if (UNSAFE_URI_RE.test(html)) {
    errors.push("unsafe javascript:/file:/data:text/html URI is forbidden");
  }
  if (DEAD_HREF_RE.test(html)) {
    errors.push('dead href="#" or empty href="" link is forbidden');
  }

  const scripts: string[] = [];
  for (const m of html.matchAll(SCRIPT_TAG_RE)) {
    const code = m[2] ?? "";
    if (!code.trim()) continue;
    scripts.push(code);
    if (FORBIDDEN_JS_RE.test(code)) {
      errors.push(
        "forbidden runtime API in <script> (eval, new Function, document.write, fetch, XHR, WebSocket, or window.nosta.db write)",
      );
    }
    try {
      new Function(code);
    } catch (err) {
      errors.push(
        `inline <script> syntax error: ${err instanceof Error ? err.message : String(err)}`,
      );
    }
  }
  return scripts.join("\n");
}

function hasValidBookingCta(
  ctx: PitchAuditContext,
  bookingUrl: string,
): boolean {
  for (const m of ctx.html.matchAll(ANCHOR_TAG_RE)) {
    const attrs = m[1] ?? "";
    if (PitchHtml.readAttr(attrs, "href") !== bookingUrl) continue;
    const target = PitchHtml.readAttr(attrs, "target").toLowerCase();
    const rel = PitchHtml.readAttr(attrs, "rel").toLowerCase();
    if (
      target === "_blank" &&
      rel.includes("noopener") &&
      rel.includes("noreferrer")
    ) {
      return true;
    }
  }
  return false;
}

function checkPainGrounding(ctx: PitchAuditContext, plainLower: string): void {
  const domain = readStr(ctx.inValues, "sales_prospect_domain").toLowerCase();
  const painEvidence = readStr(ctx.inValues, "sales_pain_evidence");
  const hasDomain = Boolean(domain) && plainLower.includes(domain);
  const painTokens = [
    ...new Set(
      painEvidence
        .toLowerCase()
        .split(/[^a-z0-9-]+/)
        .filter((tok) => tok.length >= 5 && !STOPWORDS.has(tok)),
    ),
  ];
  const matched = painTokens.filter((tok) => plainLower.includes(tok)).length;
  if (!hasDomain && matched < 2 && (domain || painTokens.length >= 2)) {
    ctx.errors.push(
      "pitch HTML not grounded in prospect domain or >= 2 distinctive pain evidence tokens",
    );
  }
}

function checkGroundingAndCta(ctx: PitchAuditContext): void {
  const { html, inValues, errors } = ctx;
  const company = readStr(inValues, "sales_prospect_company");
  const recipient = readStr(inValues, "sales_recipient").toLowerCase();
  const bookingUrl =
    readStr(inValues, "pitch_booking_url") || DEFAULT_PITCH_BOOKING_URL;
  const plain = PitchHtml.stripTags(html);
  const plainLower = plain.toLowerCase();

  if (PLACEHOLDER_RE.test(plain) || PLACEHOLDER_RE.test(html)) {
    errors.push("contains placeholder or template debris");
  }
  if (!SYNTHETIC_LABEL_RE.test(plain)) {
    errors.push(
      "missing explicit synthetic-data disclaimer (illustrative, synthetic, or demo data)",
    );
  }
  if (recipient && html.toLowerCase().includes(recipient)) {
    errors.push("recipient email PII leaked inside pitch HTML");
  }
  if (company && !plainLower.includes(company.toLowerCase())) {
    errors.push(`pitch HTML missing prospect company "${company}"`);
  }
  checkPainGrounding(ctx, plainLower);
  if (!hasValidBookingCta(ctx, bookingUrl)) {
    errors.push(
      `missing booking CTA anchor with exact href="${bookingUrl}" target="_blank" rel="noopener noreferrer"`,
    );
  }
}

function checkPairedEmailCopy(
  outValues: PitchValuesMap,
  inValues: PitchValuesMap,
  errors: string[],
): void {
  const company = readStr(inValues, "sales_prospect_company");
  const subject = readStr(outValues, "sales_subject");
  const intro = readStr(outValues, "sales_copy_intro");
  const close = readStr(outValues, "sales_copy_close");

  if (subject.length < 10 || subject.length > 110) {
    errors.push(`sales_subject must be 10..110 chars (got ${subject.length})`);
  }
  if (EXCESS_PUNCT_RE.test(subject)) {
    errors.push(
      "sales_subject contains clickbait ALL-CAPS or excessive punctuation",
    );
  }
  if (intro.length < 60 || intro.length > 700) {
    errors.push(`sales_copy_intro must be 60..700 chars (got ${intro.length})`);
  }
  if (RAW_URL_RE.test(intro)) {
    errors.push(
      "sales_copy_intro must not contain raw URLs (share URL is injected cleanly)",
    );
  }
  if (company && !intro.toLowerCase().includes(company.toLowerCase())) {
    errors.push(`sales_copy_intro must mention prospect company "${company}"`);
  }
  if (close.length > 400) {
    errors.push(`sales_copy_close must be <= 400 chars (got ${close.length})`);
  }
  if (PLACEHOLDER_RE.test(`${subject} ${intro} ${close}`)) {
    errors.push("paired email copy contains placeholder debris");
  }
}

function validatePitchReviewStage(
  inValues: PitchValuesMap,
  outValues: PitchValuesMap,
): PitchValuesMap {
  const rawVerdict = readStr(outValues, "pitch_review_verdict");
  const notes = readStr(outValues, "pitch_review_notes").slice(0, 2000);
  const prevValid = readStr(inValues, "pitch_validated") === "true";
  const verdict =
    prevValid && rawVerdict === "approved" ? "approved" : "changes_requested";
  return {
    pitch_review_verdict: verdict,
    pitch_review_notes:
      !prevValid && rawVerdict === "approved"
        ? `Deterministic guard failed (${readStr(inValues, "pitch_validation_errors")}); overriding verdict to changes_requested. ${notes}`.trim()
        : notes ||
          (verdict === "approved" ? "Approved." : "Changes requested."),
  };
}

export function validatePitchStage(input: {
  inValues: PitchValuesMap;
  outValues: PitchValuesMap;
}): PitchValuesMap {
  const { inValues, outValues } = input;
  if ((readStr(inValues, "guard_stage") || "pitch_draft") === "pitch_review") {
    return validatePitchReviewStage(inValues, outValues);
  }

  const title = readStr(outValues, "pitch_title").slice(0, 140);
  const summary = readStr(outValues, "pitch_summary").slice(0, 480);
  const html = outValues.pitch_html ?? "";
  const bytes = Buffer.byteLength(html, "utf8");
  const errors: string[] = [];

  if (title.length < 6) errors.push("pitch_title must be >= 6 chars");
  if (summary.length < 20) errors.push("pitch_summary must be >= 20 chars");
  if (bytes < MIN_PITCH_HTML_BYTES || bytes > MAX_PITCH_HTML_BYTES) {
    errors.push(
      `pitch_html byte size must be ${MIN_PITCH_HTML_BYTES}..${MAX_PITCH_HTML_BYTES} (got ${bytes})`,
    );
  }
  if (!/<!doctype\s+html>/i.test(html) || !/<html\b/i.test(html)) {
    errors.push("pitch_html must be a complete HTML5 document");
  }

  const ctx: PitchAuditContext = { html, inValues, outValues, errors };
  checkStylesAndDesign(ctx);
  checkAccessibilityAndControls(ctx, checkScriptsAndCsp(ctx));
  checkGroundingAndCta(ctx);
  checkPairedEmailCopy(outValues, inValues, errors);

  const uniqueErrors = [...new Set(errors)];
  const passed = uniqueErrors.length === 0;
  return {
    pitch_title: title,
    pitch_summary: summary,
    pitch_html: html,
    pitch_html_sha256: passed ? PitchHtml.sha256Hex(html) : "",
    pitch_byte_size: String(bytes),
    pitch_validated: passed ? "true" : "false",
    pitch_validation_errors: uniqueErrors.join("; ").slice(0, 1500),
    sales_subject: readStr(outValues, "sales_subject"),
    sales_copy_intro: readStr(outValues, "sales_copy_intro"),
    sales_copy_close: readStr(outValues, "sales_copy_close"),
  };
}

function parseFlatObject(
  raw: string,
  label: string,
  allowNonString: boolean,
): PitchValuesMap {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch (err) {
    throw new Error(
      `${label} contains malformed JSON: ${err instanceof Error ? err.message : String(err)}`,
    );
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new Error(`${label} must contain a flat JSON object`);
  }
  const out: PitchValuesMap = {};
  for (const [k, v] of Object.entries(parsed)) {
    if (typeof v === "string") {
      out[k] = v;
    } else if (allowNonString) {
      out[k] =
        typeof v === "number" || typeof v === "boolean"
          ? String(v)
          : JSON.stringify(v);
    } else if (typeof v === "number" && Number.isFinite(v)) {
      out[k] = String(v);
    } else {
      throw new Error(`${label}.${k} must be a string`);
    }
  }
  return out;
}

async function main(): Promise<void> {
  const inPath = process.env.NOSTA_VALUES_IN_FILE;
  const outPath = process.env.NOSTA_VALUES_FILE;
  if (!inPath || !outPath) {
    throw new Error("NOSTA_VALUES_IN_FILE and NOSTA_VALUES_FILE are required");
  }
  const inValues = parseFlatObject(
    await Bun.file(inPath).text(),
    "NOSTA_VALUES_IN_FILE",
    true,
  );
  const outValues = parseFlatObject(
    await Bun.file(outPath).text(),
    "NOSTA_VALUES_FILE",
    false,
  );
  const validated = validatePitchStage({ inValues, outValues });
  const serialized = `${JSON.stringify(validated, null, 2)}\n`;
  const tmpPath = `${outPath}.tmp.${process.pid}`;
  await Bun.write(tmpPath, serialized);
  const moved = Bun.spawnSync(["mv", "-f", tmpPath, outPath]);
  if (moved.exitCode !== 0) {
    Bun.spawnSync(["rm", "-f", tmpPath]);
    throw new Error(
      `Failed to atomically replace NOSTA_VALUES_FILE: ${moved.stderr.toString().trim()}`,
    );
  }
}

if (import.meta.main) {
  await main();
}
