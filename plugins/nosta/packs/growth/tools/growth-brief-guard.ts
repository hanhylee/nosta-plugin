// Deterministic post-hook for reconcile_and_brief: normalizes and validates
// customer-facing editorial/social drafts, enforces inventory dedupe and
// refresh_existing fallback, rejects ungrounded launch claims without releases,
// filters outputs to the declared brief contract, and attaches a verified
// content-addressed 1200x750 indexed PNG cover.
import { createHash } from "node:crypto";
import { inflateSync } from "node:zlib";
import {
  type CoverMotif,
  type CoverRenderResult,
  renderCover,
  selectCoverMotif,
} from "./editorial-cover.ts";
import { parsePngStructure, pngScanlines } from "./png/index.ts";

const BASE64_STRICT_RE = /^[A-Za-z0-9+/]+={0,2}$/;
const MIN_COVER_BYTES = 1024;
const EXPECTED_COVER_W = 1200;
const EXPECTED_COVER_H = 750;
const MIN_EDITORIAL_BODY_CHARS = 450;
const MAX_BANNED_PATTERN_LINES = 32;
const MAX_BANNED_PATTERN_CHARS = 200;
const SLUG_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const H2_HEADING_RE = /^ {0,3}(?:>[ \t]*)*##[ \t]+\S/gm;
const H1_HEADING_RE = /^ {0,3}(?:>[ \t]*)*#(?:[ \t]|$)/m;
const SETEXT_H1_RE =
  /^ {0,3}(?:>[ \t]*)*\S[^\n]*\n {0,3}(?:>[ \t]*)*=+[ \t]*$/m;
const RAW_HTML_RE =
  /(?:<!--[\s\S]*?-->|<![A-Za-z][^>]*>|<\?[\s\S]*?\?>|<\/?[a-z][a-z0-9-]*(?:\s[^<>]*)?\/?>)/i;
const ANGLE_BRACKET_RE = /[<>]/;
const MD_INLINE_LINK_RE =
  /(?<!!)\[[^\]\n]+\]\(\s*<?([^)\s>]+)>?(?:\s+(?:"[^"]*"|'[^']*'|\([^)]*\)))?\s*\)/g;
const MD_REF_DEF_RE = /^ {0,3}\[[^\]]+\]:\s*<?([^\s>]+)>?/gm;
const MD_AUTOLINK_RE = /<(https?:\/\/[^\s>]+)>/gi;
const BARE_GFM_URL_RE = /\bhttps?:\/\/[^\s<>)\]"'`]+/gi;
const BARE_GFM_WWW_RE =
  /(?:^|[\s(>])(www\.[a-z0-9-]+(?:\.[a-z0-9-]+)+(?:\/[^\s<>)\]"'`]*)?)/gi;
const INTERNAL_PATH_RE =
  /(?:^|[\s(["'`])(?:\.?\/)?(?:\.nosta|apps|packages|lint|src)\/[A-Za-z0-9._/-]+/;
const INTERNAL_YAML_RE =
  /(?:\b(?:kind:\s*(?:restricted_agent|flow|call|choose|wait|parallel|command|end)|restricted_agent|signal:\s*[a-z0-9_-]+|unsignalled|ifMatch)\b|\breferences\s*:)/i;
const MULTI_CAMEL_RE = /\b[a-z]+[A-Z][a-z0-9]+[A-Z][A-Za-z0-9]*\b/;
const SCREAMING_CONST_RE = /\b[A-Z]{2,}(?:_[A-Z0-9]{2,})+\b/;
const RETIRED_SEAT_CAP_RE =
  /\b(?:up\s+to\s+\d+\s+(?:seats|team\s+members|users)|\d+-seat|\d+\s+seats|\$99\s*\/\s*mo(?:nth)?\s*for\s*\d+\s*(?:seats|team\s+members))\b/i;
const PRICING_TOPIC_RE =
  /\b(?:pricing|price|cost|costs|billing|budget|credits?|meter(?:ed|ing)?|spend|per-seat)\b/i;
const EXACT_UNIT_COST_RE =
  /\$\d+(?:\.\d+)?\s*(?:usd\s*)?(?:\/\s*|\s+per\s+)(?:vm(?:\s+start)?|sec(?:ond)?|min(?:ute)?|hour|hr|gb(?:-mo)?|gib(?:-day)?|mb|m\b|million|row|req(?:uest)?|call|run|start|day|mo(?:nth)?|yr|year|seat|user|org)\b/i;
const FLAT_MONTHLY_PRICE_RE =
  /\$\d+(?:\.\d+)?\s*(?:usd\s*)?(?:\/\s*mo(?:nth)?|per\s+month)\b/i;
const ZERO_START_FEE_RE = /\$0(?:\.0+)?\s+vm[- ]start\s+fees?\b/i;
const NESTED_QUANTIFIER_RE = /\([^)]*[+*][^)]*\)[+*{]/;
const PLACEHOLDER_RELEASE_RE =
  /^(?:none|null|false|n\/a|na|unknown|tbd|unavailable|not\s+available|no\s+releases?|empty|error|\[\]|\{\})$/i;
const NEGATIVE_RELEASE_RE =
  /(?:^\s*(?:no|none|nothing|zero|empty|n\/a|na|nil|tbd|unavailable|not\s+available|skipped?|error)\b|\b(?:no|zero|none|without|didn't|did\s+not|haven't|have\s+not|nothing)\b.{0,32}\b(?:release|releases|shipped|ship|launch|launched|changelog|pr|prs|pull\s+requests?|updates?|features?)\b)/i;
const PLANNED_RELEASE_RE =
  /\b(?:planning|planned|upcoming|next\s+(?:week|month|quarter|sprint)|will\s+(?:ship|launch|release)|roadmap|draft|wip|todo|tbd|open\s+pr|unmerged|not\s+yet\s+(?:shipped|merged|released))\b/i;
const AFFIRMATIVE_RELEASE_TEXT_RE =
  /(?:\/releases\/tag\/[A-Za-z0-9._-]+|\b(?:shipped|released|merged|published)\b.{0,48}(?:\bv?\d+\.\d+\.\d+\b|#\d{2,6}\b|PR\s*#\d+\b)|^\s*v\d+\.\d+\.\d+(?:\+[A-Za-z0-9.-]+)?(?:\s*[:\-–—]\s*\S+|\s*$))/i;
const PRERELEASE_TEXT_RE =
  /(?:\bv?\d+\.\d+\.\d+-[0-9A-Za-z.-]+|\/releases\/tag\/[^\s/]*-(?:alpha|beta|rc|pre|next|canary|dev|nightly|preview|snapshot)\b)/i;
const RELEASE_TAG_URL_RE =
  /^(?:\/([A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+))?\/releases\/tag\/([A-Za-z0-9._+-]+)\/?$/i;
const PR_URL_RE = /^(?:\/([A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+))?\/pull\/\d+\/?$/i;
const PRERELEASE_TAG_SUFFIX_RE =
  /(?:^v?\d+\.\d+\.\d+-|-(?:alpha|beta|rc|pre|next|canary|dev|nightly|preview|snapshot)(?:[.-][0-9A-Za-z.-]*)?$)/i;
const SEMVER_TAG_RE = /^v?\d+\.\d+\.\d+(?:\+[0-9A-Za-z.-]+)?$/;
const REPO_SLUG_RE = /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/;
const RELEASE_WINDOW_LOOKBACK_MS = 14 * 86_400_000;
const RELEASE_WINDOW_SKEW_MS = 5 * 60_000;
const ISO_TS_RE =
  /^\d{4}-\d{2}-\d{2}(?:[T ]\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:?\d{2})?)?$/;
const SHIPPED_STATES = new Set([
  "merged",
  "published",
  "released",
  "shipped",
  "success",
  "succeeded",
  "completed",
  "deployed",
  "live",
]);
const RELEASE_TAG_KEYS = ["tag", "tag_name", "tagName"] as const;
const RELEASE_TS_KEYS = [
  "mergedAt",
  "merged_at",
  "publishedAt",
  "published_at",
] as const;
const RELEASE_URL_KEYS = ["url", "html_url", "releaseUrl"] as const;
const NUMERIC_OUTPUT_KEYS = new Set([
  "editorial_expected_revision",
  "claim_confidence",
  "sales_score",
]);
const LAUNCH_CLAIM_PATTERNS: readonly RegExp[] = [
  /(?:^|\b)(?:shipped|launched|released)\b/i,
  /^\s*(?:added|introducing|announcing)\b/i,
  /(?:^|\b)(?:we\s+(?:just\s+)?(?:added|shipped|launched|released)|added\s+support\s+for|just\s+(?:added|shipped|launched|released)|now\s+live)\b/i,
];
const NORMALIZED_FIELDS = [
  "editorial_mode",
  "editorial_existing_id",
  "editorial_expected_revision",
  "editorial_title",
  "editorial_slug",
  "editorial_section",
  "editorial_summary",
  "editorial_body",
  "editorial_before",
  "editorial_after",
  "editorial_rule",
  "editorial_cover_motif",
  "editorial_topic_brief",
  "editorial_thesis",
  "editorial_research_notes",
  "editorial_outline",
  "editorial_keep_out",
  "editorial_is_pricing_topic",
  "social_brand_draft",
  "social_founder_draft",
  "demo_artifact_url",
] as const;
export const BRIEF_OUTPUT_KEYS: ReadonlySet<string> = new Set([
  "week_date",
  "claim_confidence",
  "brief_summary",
  "brief_executive_summary",
  "brief_recommended_moves",
  "brief_question_notes",
  "brief_hn_notes",
  "route_fact_stale",
  "diff_marketing_summary",
  "editorial_validated",
  "editorial_mode",
  "editorial_existing_id",
  "editorial_expected_revision",
  "editorial_title",
  "editorial_slug",
  "editorial_section",
  "editorial_summary",
  "editorial_body",
  "editorial_before",
  "editorial_after",
  "editorial_rule",
  "editorial_cover_motif",
  "editorial_cover_key",
  "editorial_cover_b64",
  "editorial_cover_alt",
  "editorial_cover_sha256",
  "editorial_validation_errors",
  "editorial_topic_brief",
  "editorial_thesis",
  "editorial_research_notes",
  "editorial_outline",
  "editorial_keep_out",
  "editorial_is_pricing_topic",
  "draft_review_verdict",
  "draft_review_notes",
  "social_brand_draft",
  "social_founder_draft",
  "social_brand_preview",
  "social_founder_preview",
  "social_validation_errors",
  "demo_artifact_url",
  "sales_target_id",
  "sales_recipient",
  "sales_score",
  "sales_suppressed",
  "sales_consent",
  "sales_cooldown_active",
  "sales_subject",
  "sales_copy",
]);
const BRIEF_STAGE_KEYS: ReadonlySet<string> = new Set(
  "week_date claim_confidence brief_summary brief_executive_summary brief_recommended_moves brief_question_notes brief_hn_notes route_fact_stale diff_marketing_summary editorial_mode editorial_existing_id editorial_expected_revision editorial_slug editorial_topic_brief social_brand_draft social_founder_draft demo_artifact_url sales_target_id sales_recipient sales_score sales_suppressed sales_consent sales_cooldown_active sales_subject sales_copy".split(
    " ",
  ),
);
const EDITORIAL_STAGE_KEYS: ReadonlySet<string> = new Set(
  "editorial_mode editorial_existing_id editorial_expected_revision editorial_title editorial_slug editorial_section editorial_thesis editorial_outline editorial_keep_out editorial_summary editorial_body editorial_before editorial_after editorial_rule editorial_cover_motif social_brand_draft social_founder_draft demo_artifact_url".split(
    " ",
  ),
);
type GuardStage = "all" | "brief" | "editorial" | "draft_review";

type BriefValues = Record<string, string>;

type InventoryItem = {
  id?: string;
  slug?: string;
  title?: string;
  status?: string;
  currentRevision?: number | string;
};

type ParsedInventoryResult = {
  items: InventoryItem[];
  malformed: boolean;
  reason?: string;
};

type ParsedUrlBase = {
  origin: string;
  pathPrefix: string;
};

type LinkScopeConfig = {
  site: ParsedUrlBase | null;
  docs: ParsedUrlBase | null;
  invalidSite: boolean;
  invalidDocs: boolean;
};

type MarkdownLinkAudit = {
  inlineHrefs: string[];
  allHrefs: string[];
};

type CopyCheckInput = {
  label: string;
  text: string;
  docsUrl: string;
  extraMatchers: ReadonlyArray<(text: string) => boolean>;
  docsRootText?: string;
  forbidUnitCosts?: boolean;
};

type ReleaseEvalContext = {
  expectedRepo: string | null;
  windowMinMs: number;
  windowMaxMs: number;
};

type EditorialMarkdownInput = {
  markdown: string;
  source: "editorial_body";
};

type ParsedBannedConfig = {
  matchers: Array<(text: string) => boolean>;
  errors: string[];
};

type EditorialGuardContext = {
  inValues: BriefValues;
  outValues: BriefValues;
  extraMatchers: ReadonlyArray<(text: string) => boolean>;
  bannedConfigErrors: readonly string[];
  renderCoverFn: (motif: CoverMotif) => CoverRenderResult;
};

type SocialGuardContext = {
  inValues: BriefValues;
  outValues: BriefValues;
  extraMatchers: ReadonlyArray<(text: string) => boolean>;
  bannedConfigErrors?: readonly string[];
};

type ReleaseProbe = { value: unknown };

type StrictFileReadInput = {
  filePath: string | undefined;
  label: string;
};

export type GuardInput = {
  inValues: BriefValues;
  outValues: BriefValues;
  renderCoverFn?: (motif: CoverMotif) => CoverRenderResult;
};

function readField(values: BriefValues, key: string): string {
  const value = values[key];
  return typeof value === "string" ? value.trim() : "";
}

function filterAllowedOutputs(
  rawOutValues: BriefValues,
  allowedKeys: ReadonlySet<string> = BRIEF_OUTPUT_KEYS,
): BriefValues {
  const outValues: BriefValues = {};
  for (const [key, value] of Object.entries(rawOutValues)) {
    if (allowedKeys.has(key) && typeof value === "string") {
      outValues[key] = value;
    }
  }
  return outValues;
}

function resolveGuardStage(inValues: BriefValues): GuardStage {
  const raw = readField(inValues, "guard_stage");
  if (raw === "brief" || raw === "editorial" || raw === "draft_review") {
    return raw;
  }
  return "all";
}

function normalizeOutFields(outValues: BriefValues): void {
  for (const key of NORMALIZED_FIELDS) {
    if (key in outValues) {
      outValues[key] = readField(outValues, key);
    }
  }
}

function parseBriefJson(values: BriefValues, key: string): unknown {
  const raw = readField(values, key);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function isValidInventoryEntry(item: unknown): item is InventoryItem {
  if (!item || typeof item !== "object" || Array.isArray(item)) return false;
  const obj = item as Record<string, unknown>;
  for (const key of ["id", "slug", "title", "status"] as const) {
    if (key in obj && obj[key] !== undefined && typeof obj[key] !== "string") {
      return false;
    }
  }
  const hasKey =
    (typeof obj.id === "string" && obj.id.trim().length > 0) ||
    (typeof obj.slug === "string" && obj.slug.trim().length > 0) ||
    (typeof obj.title === "string" && obj.title.trim().length > 0);
  if (!hasKey) return false;
  if ("currentRevision" in obj && obj.currentRevision !== undefined) {
    if (parseInventoryRevision(obj as InventoryItem) === null) return false;
  }
  return true;
}

function parseInventory(values: BriefValues): ParsedInventoryResult {
  const raw = readField(values, "editorial_inventory");
  if (!raw) {
    return {
      items: [],
      malformed: true,
      reason: "editorial_inventory is missing or blank",
    };
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return {
      items: [],
      malformed: true,
      reason: "editorial_inventory must be a valid JSON array",
    };
  }
  const list = Array.isArray(parsed)
    ? parsed
    : parsed &&
        typeof parsed === "object" &&
        Array.isArray((parsed as { items?: unknown }).items)
      ? (parsed as { items: unknown[] }).items
      : null;
  if (!list) {
    return {
      items: [],
      malformed: true,
      reason: "editorial_inventory must be a valid JSON array",
    };
  }
  const items: InventoryItem[] = [];
  for (const entry of list) {
    if (!isValidInventoryEntry(entry)) {
      return {
        items: [],
        malformed: true,
        reason: "editorial_inventory contains malformed entry",
      };
    }
    items.push(entry);
  }
  return { items, malformed: false };
}

function parseUrlBase(values: BriefValues, key: string): ParsedUrlBase | null {
  const raw = readField(values, key);
  if (!raw) return null;
  try {
    const u = new URL(raw);
    if (u.protocol !== "https:" && u.protocol !== "http:") return null;
    const pathPrefix = u.pathname.replace(/\/+$/, "");
    return { origin: u.origin.toLowerCase(), pathPrefix };
  } catch {
    return null;
  }
}

function resolveLinkScope(inValues: BriefValues): LinkScopeConfig {
  const siteRaw = readField(inValues, "site_url");
  const docsRaw = readField(inValues, "docs_url");
  const site = parseUrlBase(inValues, "site_url");
  const docs = parseUrlBase(inValues, "docs_url");
  return {
    site,
    docs,
    invalidSite: Boolean(siteRaw) && !site,
    invalidDocs: Boolean(docsRaw) && !docs,
  };
}

function matchesUrlBase(parsed: URL, base: ParsedUrlBase): boolean {
  if (parsed.origin.toLowerCase() !== base.origin) return false;
  if (!base.pathPrefix) return true;
  return (
    parsed.pathname === base.pathPrefix ||
    parsed.pathname.startsWith(`${base.pathPrefix}/`)
  );
}

function isAllowedBodyLink(href: string, scope: LinkScopeConfig): boolean {
  let parsed: URL;
  try {
    parsed = new URL(href);
  } catch {
    return false;
  }
  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return false;
  if (parsed.username || parsed.password) return false;
  if (!scope.site && !scope.docs) return false;
  if (scope.site && matchesUrlBase(parsed, scope.site)) return true;
  if (scope.docs && matchesUrlBase(parsed, scope.docs)) {
    const cleanPath = parsed.pathname.replace(/\/+$/, "");
    return cleanPath.length > scope.docs.pathPrefix.length;
  }
  return false;
}

type CodeBlockState = {
  fenceChar: string;
  fenceLen: number;
  fenceQuoteDepth: number;
  prevBlank: boolean;
  inIndented: boolean;
};

function resetMarkdownFence(state: CodeBlockState): void {
  state.fenceChar = "";
  state.fenceLen = 0;
  state.fenceQuoteDepth = 0;
}

function tryConsumeFenceLine(
  info: { unquoted: string; quoteDepth: number },
  state: CodeBlockState,
): boolean {
  if (state.fenceChar && info.quoteDepth < state.fenceQuoteDepth) {
    resetMarkdownFence(state);
    state.inIndented = false;
    state.prevBlank = true;
  }
  if (state.fenceChar) {
    const closeRe = new RegExp(
      `^ {0,3}${state.fenceChar}{${state.fenceLen},}[ \\t]*$`,
    );
    if (closeRe.test(info.unquoted)) resetMarkdownFence(state);
    state.prevBlank = true;
    return true;
  }
  const openMatch = /^ {0,3}(`{3,}|~{3,})/.exec(info.unquoted);
  if (
    !openMatch?.[1] ||
    (openMatch[1][0] === "`" &&
      info.unquoted.slice(openMatch[0].length).includes("`"))
  ) {
    return false;
  }
  state.fenceChar = openMatch[1][0]!;
  state.fenceLen = openMatch[1].length;
  state.fenceQuoteDepth = info.quoteDepth;
  state.inIndented = false;
  state.prevBlank = false;
  return true;
}

function stepMarkdownCodeLine(line: string, state: CodeBlockState): string {
  const quotePrefix = /^(?: {0,3}>[ \t]?)+/.exec(line)?.[0] ?? "";
  const quoteDepth = quotePrefix.split(">").length - 1;
  const unquoted = line.slice(quotePrefix.length);
  if (tryConsumeFenceLine({ unquoted, quoteDepth }, state)) return "";
  const isBlank = /^[ \t]*$/.test(unquoted);
  const isIndented = /^(?: {4}|\t)/.test(unquoted);
  if ((state.prevBlank || state.inIndented) && isIndented && !isBlank) {
    state.inIndented = true;
    state.prevBlank = false;
    return "";
  }
  if (!isBlank) state.inIndented = false;
  state.prevBlank = isBlank;
  return line;
}

function stripEditorialCodeBlocks(outValues: BriefValues): string {
  const state: CodeBlockState = {
    fenceChar: "",
    fenceLen: 0,
    fenceQuoteDepth: 0,
    prevBlank: true,
    inIndented: false,
  };
  return readField(outValues, "editorial_body")
    .split(/\r?\n/)
    .map((line) => stepMarkdownCodeLine(line, state))
    .join("\n");
}

function findMatchingBacktickClose(
  input: EditorialMarkdownInput,
  from: number,
  runLen: number,
): number {
  const s = input.markdown;
  let k = from;
  while (k < s.length) {
    if (s[k] === "\n" && /^[ \t]*\n/.test(s.slice(k + 1))) return -1;
    if (s[k] !== "`") {
      k += 1;
      continue;
    }
    let end = k;
    while (end < s.length && s[end] === "`") end += 1;
    if (end - k === runLen) return end;
    k = end;
  }
  return -1;
}

function stripInlineCodeSpans(input: EditorialMarkdownInput): string {
  const s = input.markdown;
  let out = "";
  let i = 0;
  while (i < s.length) {
    if (s[i] !== "`") {
      out += s[i];
      i += 1;
      continue;
    }
    let j = i;
    while (j < s.length && s[j] === "`") j += 1;
    const closeEnd = findMatchingBacktickClose(input, j, j - i);
    if (closeEnd >= 0) {
      out += " ";
      i = closeEnd;
    } else {
      out += s.slice(i, j);
      i = j;
    }
  }
  return out;
}

function stripMarkdownCode(outValues: BriefValues): string {
  return stripInlineCodeSpans({
    markdown: stripEditorialCodeBlocks(outValues),
    source: "editorial_body",
  }).replace(/\\([[\]()<>])/g, " ");
}

function collectMarkdownLinks(outValues: BriefValues): MarkdownLinkAudit {
  const body = stripMarkdownCode(outValues);
  const inlineHrefs: string[] = [];
  const allHrefs: string[] = [];
  for (const match of body.matchAll(MD_INLINE_LINK_RE)) {
    const href = (match[1] ?? "").trim();
    if (!href) continue;
    inlineHrefs.push(href);
    allHrefs.push(href);
  }
  for (const re of [MD_REF_DEF_RE, MD_AUTOLINK_RE]) {
    for (const match of body.matchAll(re)) {
      const href = (match[1] ?? "").trim();
      if (href) allHrefs.push(href);
    }
  }
  for (const match of body.matchAll(BARE_GFM_URL_RE)) {
    const href = (match[0] ?? "").replace(/[.,;:!?]+$/, "").trim();
    if (href) allHrefs.push(href);
  }
  for (const match of body.matchAll(BARE_GFM_WWW_RE)) {
    const rawWww = (match[1] ?? "").replace(/[.,;:!?]+$/, "").trim();
    if (rawWww) allHrefs.push(`https://${rawWww}`);
  }
  return { inlineHrefs, allHrefs };
}

function extractLinkedArticleSlug(input: {
  href: string;
  site: ParsedUrlBase;
  prefixes: readonly string[];
}): string | null {
  try {
    const parsed = new URL(input.href);
    if (!matchesUrlBase(parsed, input.site)) return null;
    const relPath = parsed.pathname.slice(input.site.pathPrefix.length);
    for (const prefix of input.prefixes) {
      if (!relPath.startsWith(prefix)) continue;
      const tail = relPath.slice(prefix.length).replace(/\/+$/, "");
      if (!tail || tail.includes("/")) return null;
      return tail.replace(/\.md$/i, "").toLowerCase();
    }
  } catch {
    return null;
  }
  return null;
}

function buildUnpublishedSlugMap(
  inventory: readonly InventoryItem[],
): Map<string, string> {
  const publishedSlugs = new Set<string>();
  const unpublishedBySlug = new Map<string, string>();
  for (const item of inventory) {
    const slug = (item.slug ?? "").trim().toLowerCase();
    if (!slug) continue;
    const status = (item.status ?? "").trim().toLowerCase();
    if (status === "published") publishedSlugs.add(slug);
    else unpublishedBySlug.set(slug, status || "unpublished");
  }
  for (const slug of publishedSlugs) unpublishedBySlug.delete(slug);
  return unpublishedBySlug;
}

function checkPublishedInventoryLinks(input: {
  allHrefs: readonly string[];
  inValues: BriefValues;
  outValues: BriefValues;
  scope: LinkScopeConfig;
  inventory: readonly InventoryItem[];
}): string[] {
  const site = input.scope.site;
  if (!site) return [];
  const unpublishedBySlug = buildUnpublishedSlugMap(input.inventory);
  const pathPrefix = readField(input.inValues, "editorial_path_prefix").replace(
    /\/+$/,
    "",
  );
  const prefixes = [
    "/answers/",
    "/blog/",
    "/compare/",
    ...(pathPrefix.startsWith("/") ? [`${pathPrefix}/`] : []),
  ];
  const ownSlug = readField(input.outValues, "editorial_slug").toLowerCase();
  const isNewDraft =
    readField(input.outValues, "editorial_mode") !== "refresh_existing";
  const errors: string[] = [];
  const seenSlugs = new Set<string>();
  for (const href of input.allHrefs) {
    const slug = extractLinkedArticleSlug({ href, site, prefixes });
    if (!slug || seenSlugs.has(slug)) continue;
    seenSlugs.add(slug);
    if (unpublishedBySlug.has(slug)) {
      errors.push(
        `editorial_body links to unpublished editorial_inventory slug "${slug}" (status: ${unpublishedBySlug.get(slug)})`,
      );
    } else if (isNewDraft && ownSlug && slug === ownSlug) {
      errors.push(
        `editorial_body must not self-link unpublished new_draft slug "${slug}"`,
      );
    }
  }
  return errors;
}

function checkBodyLinks(
  outValues: BriefValues,
  scope: LinkScopeConfig,
  extra?: { inValues: BriefValues; inventory: readonly InventoryItem[] },
): string[] {
  const audit = collectMarkdownLinks(outValues);
  const distinctInline = new Set<string>();
  const outOfScope: string[] = [];
  for (const href of audit.inlineHrefs) {
    distinctInline.add(href.replace(/\/+$/, ""));
  }
  for (const href of audit.allHrefs) {
    if (!isAllowedBodyLink(href, scope)) outOfScope.push(href);
  }
  const errors: string[] = [];
  if (scope.invalidSite || scope.invalidDocs) {
    errors.push("configured site_url/docs_url must be valid http(s) URLs");
  }
  if (!scope.site && !scope.docs) {
    errors.push(
      "site_url or docs_url must be configured to validate editorial links",
    );
  }
  if (distinctInline.size < 2) {
    errors.push(
      `editorial_body must contain >= 2 distinct inline Markdown links (got ${distinctInline.size})`,
    );
  }
  if (outOfScope.length > 0 && (scope.site || scope.docs)) {
    errors.push(
      `editorial_body links must stay within configured site_url/docs_url (rejected ${outOfScope[0]})`,
    );
  }
  if (extra) {
    errors.push(
      ...checkPublishedInventoryLinks({
        allHrefs: audit.allHrefs,
        inValues: extra.inValues,
        outValues,
        scope,
        inventory: extra.inventory,
      }),
    );
  }
  return errors;
}

function compileSingleBannedLine(
  line: string,
  config: ParsedBannedConfig,
): void {
  if (line.length > MAX_BANNED_PATTERN_CHARS) {
    config.errors.push(
      `banned_copy_patterns entry exceeds max ${MAX_BANNED_PATTERN_CHARS} chars`,
    );
    return;
  }
  const regexMatch = /^\/(.+)\/([a-zA-Z]*)$/.exec(line);
  if (regexMatch?.[1] !== undefined) {
    const body = regexMatch[1];
    const rawFlags = regexMatch[2] ?? "";
    if (!/^[gimsuy]*$/.test(rawFlags) || NESTED_QUANTIFIER_RE.test(body)) {
      config.errors.push(
        "banned_copy_patterns contains invalid or unsafe regex",
      );
      return;
    }
    try {
      const re = new RegExp(body, rawFlags.replace(/[gy]/g, ""));
      config.matchers.push((text) => re.test(text));
      return;
    } catch {
      config.errors.push(
        "banned_copy_patterns contains invalid or unsafe regex",
      );
      return;
    }
  }
  for (const part of line.split("|")) {
    const needle = part.trim().toLowerCase();
    if (needle) {
      config.matchers.push((text) => text.toLowerCase().includes(needle));
    }
  }
}

function parseExtraBannedMatchers(inValues: BriefValues): ParsedBannedConfig {
  const raw = readField(inValues, "banned_copy_patterns");
  const lines = raw
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
  const config: ParsedBannedConfig = { matchers: [], errors: [] };
  if (lines.length > MAX_BANNED_PATTERN_LINES) {
    config.errors.push(
      `banned_copy_patterns exceeds max ${MAX_BANNED_PATTERN_LINES} lines`,
    );
    return config;
  }
  for (const line of lines) {
    compileSingleBannedLine(line, config);
  }
  return config;
}

function stripCustomerEmphasis(input: CopyCheckInput): string {
  return input.text
    .replace(/[*~`]+/g, "")
    .replace(/(?:^|(?<=\W))_+|_+(?=\W|$)/g, "")
    .replace(/[\s\u00a0]+/g, " ");
}

function hasBareDocsRootLink(input: CopyCheckInput): boolean {
  const docsBase = parseUrlBase({ docs_url: input.docsUrl }, "docs_url");
  if (!docsBase) return false;
  const sourceText = input.docsRootText ?? input.text;
  const plainText = stripCustomerEmphasis({ ...input, text: sourceText });
  for (const candidate of [sourceText, plainText]) {
    for (const match of candidate.matchAll(BARE_GFM_URL_RE)) {
      const cleaned = (match[0] ?? "").replace(/[.,;:!?'"\u201d\u2019]+$/, "");
      try {
        const parsed = new URL(cleaned);
        if (
          matchesUrlBase(parsed, docsBase) &&
          parsed.pathname.replace(/\/+$/, "").length <=
            docsBase.pathPrefix.length
        ) {
          return true;
        }
      } catch {
        // Ignore unparseable URL fragments.
      }
    }
  }
  return false;
}

function checkCustomerCopy(input: CopyCheckInput): string[] {
  const { label, text, extraMatchers } = input;
  const plainText = stripCustomerEmphasis(input);
  const matchesAny = (re: RegExp) => re.test(text) || re.test(plainText);
  const errors: string[] = [];
  if (matchesAny(INTERNAL_PATH_RE)) errors.push(`${label}: internal repo path`);
  if (matchesAny(INTERNAL_YAML_RE)) {
    errors.push(`${label}: internal YAML token`);
  }
  if (matchesAny(MULTI_CAMEL_RE)) {
    errors.push(`${label}: internal camelCase symbol`);
  }
  if (matchesAny(SCREAMING_CONST_RE)) {
    errors.push(`${label}: internal constant name`);
  }
  if (matchesAny(RETIRED_SEAT_CAP_RE)) {
    errors.push(`${label}: retired seat-cap copy`);
  }
  if (hasBareDocsRootLink(input)) {
    errors.push(`${label}: bare docs root link`);
  }
  if (extraMatchers.some((fn) => fn(text) || fn(plainText))) {
    errors.push(`${label}: matched banned_copy_patterns`);
  }
  if (
    input.forbidUnitCosts &&
    (matchesAny(EXACT_UNIT_COST_RE) ||
      matchesAny(FLAT_MONTHLY_PRICE_RE) ||
      matchesAny(ZERO_START_FEE_RE))
  ) {
    errors.push(
      `${label}: exact unit-cost or pricing figure in non-pricing editorial`,
    );
  }
  return errors;
}

function parseInventoryRevision(item: InventoryItem): number | null {
  const value = item.currentRevision;
  if (value === undefined) return null;
  const num = typeof value === "number" ? value : Number(String(value).trim());
  return Number.isInteger(num) && num >= 1 ? num : null;
}

function resolveRefreshTuple(
  outValues: BriefValues,
  inventory: readonly InventoryItem[],
  opts?: { allowMissingSlug?: boolean },
): { matched: boolean; errors: string[] } {
  const existingId = readField(outValues, "editorial_existing_id");
  const slug = readField(outValues, "editorial_slug");
  const match = existingId
    ? inventory.find((item) => item.id === existingId)
    : undefined;
  if (!match) {
    outValues.editorial_mode = "new_draft";
    outValues.editorial_existing_id = "";
    outValues.editorial_expected_revision = "";
    return { matched: false, errors: [] };
  }
  if (match.status !== "published") {
    return {
      matched: true,
      errors: [
        "refresh_existing target must have published status in editorial_inventory",
      ],
    };
  }
  const matchSlug = typeof match.slug === "string" ? match.slug.trim() : "";
  if (!matchSlug || (slug ? matchSlug !== slug : !opts?.allowMissingSlug)) {
    return {
      matched: true,
      errors: ["editorial_slug does not match refresh_existing inventory slug"],
    };
  }
  const rev = parseInventoryRevision(match);
  if (rev === null) {
    return {
      matched: true,
      errors: [
        "refresh_existing target missing valid currentRevision in editorial_inventory",
      ],
    };
  }
  const suppliedRev = readField(outValues, "editorial_expected_revision");
  if (!/^[1-9]\d*$/.test(suppliedRev) || Number(suppliedRev) !== rev) {
    return {
      matched: true,
      errors: [
        "editorial_expected_revision does not match refresh_existing inventory currentRevision",
      ],
    };
  }
  outValues.editorial_mode = "refresh_existing";
  outValues.editorial_existing_id = match.id ?? existingId;
  outValues.editorial_expected_revision = String(rev);
  if (opts?.allowMissingSlug) outValues.editorial_slug = matchSlug;
  return { matched: true, errors: [] };
}

function checkEditorialInventory(
  outValues: BriefValues,
  parsed: ParsedInventoryResult,
): string[] {
  if (parsed.malformed) {
    return [parsed.reason ?? "editorial_inventory must be a valid JSON array"];
  }
  const inventory = parsed.items;
  const requestedMode = readField(outValues, "editorial_mode");
  if (requestedMode === "refresh_existing") {
    const refresh = resolveRefreshTuple(outValues, inventory);
    if (refresh.matched) return refresh.errors;
  } else {
    outValues.editorial_mode = "new_draft";
    outValues.editorial_existing_id = "";
    outValues.editorial_expected_revision = "";
  }
  const lowerSlug = readField(outValues, "editorial_slug").toLowerCase();
  const lowerTitle = readField(outValues, "editorial_title").toLowerCase();
  const dup = inventory.find(
    (item) =>
      (item.slug ?? "").toLowerCase() === lowerSlug ||
      (item.title ?? "").trim().toLowerCase() === lowerTitle,
  );
  return dup
    ? ["editorial draft duplicates existing editorial_inventory item"]
    : [];
}

function checkEditorialTriplet(outValues: BriefValues): string[] {
  const before = readField(outValues, "editorial_before");
  const after = readField(outValues, "editorial_after");
  const rule = readField(outValues, "editorial_rule");
  const errors: string[] = [];
  if (!before || !after || !rule) {
    errors.push(
      "editorial before/after/rule example triplet must be non-empty",
    );
  }
  if (
    ANGLE_BRACKET_RE.test(before) ||
    ANGLE_BRACKET_RE.test(after) ||
    ANGLE_BRACKET_RE.test(rule)
  ) {
    errors.push(
      "editorial before/after/rule example triplet must not contain angle brackets",
    );
  }
  return errors;
}

function checkEditorialStructure(outValues: BriefValues): string[] {
  const errors: string[] = [];
  const title = readField(outValues, "editorial_title");
  const slug = readField(outValues, "editorial_slug");
  const summary = readField(outValues, "editorial_summary");
  const body = readField(outValues, "editorial_body");
  if (!title || !title.endsWith("?") || title.length > 160) {
    errors.push("editorial_title must end with '?' and be <= 160 chars");
  }
  if (!slug || !SLUG_RE.test(slug) || slug.length > 100) {
    errors.push("editorial_slug must match kebab-case and be <= 100 chars");
  }
  const summaryWords = summary.split(/\s+/).filter(Boolean).length;
  if (summaryWords < 40 || summaryWords > 80) {
    errors.push(`editorial_summary must be 40-80 words (got ${summaryWords})`);
  }
  if (body.length < MIN_EDITORIAL_BODY_CHARS) {
    errors.push(
      `editorial_body must be >= ${MIN_EDITORIAL_BODY_CHARS} chars (got ${body.length})`,
    );
  }
  const bodyOutsideFences = stripEditorialCodeBlocks(outValues);
  const h2Count = (bodyOutsideFences.match(H2_HEADING_RE) ?? []).length;
  if (h2Count < 2) errors.push("editorial_body must contain >= 2 ## headings");
  if (
    H1_HEADING_RE.test(bodyOutsideFences) ||
    SETEXT_H1_RE.test(bodyOutsideFences)
  ) {
    errors.push("editorial_body must not contain H1");
  }
  const bodyNoCode = stripInlineCodeSpans({
    markdown: bodyOutsideFences,
    source: "editorial_body",
  });
  if (RAW_HTML_RE.test(bodyNoCode)) {
    errors.push("editorial_body must not contain raw HTML");
  }
  return [...errors, ...checkEditorialTriplet(outValues)];
}

function isPricingEditorialTopic(input: {
  inValues: BriefValues;
  outValues: BriefValues;
  stage: GuardStage;
}): boolean {
  if (readField(input.inValues, "editorial_is_pricing_topic") === "true") {
    return true;
  }
  if (
    input.stage === "all" &&
    readField(input.outValues, "editorial_is_pricing_topic") === "true"
  ) {
    return true;
  }
  const title = readField(input.outValues, "editorial_title");
  const slug = readField(input.outValues, "editorial_slug").replace(/-/g, " ");
  return PRICING_TOPIC_RE.test(title) || PRICING_TOPIC_RE.test(slug);
}

function validateEditorialFields(
  ctx: SocialGuardContext & { stage?: GuardStage },
): string[] {
  const { inValues, outValues, extraMatchers, stage = "all" } = ctx;
  const docsUrl = readField(inValues, "docs_url");
  const inventory = parseInventory(inValues);
  const scope = resolveLinkScope(inValues);
  const errors = [
    ...checkEditorialStructure(outValues),
    ...checkBodyLinks(outValues, scope, {
      inValues,
      inventory: inventory.items,
    }),
    ...checkEditorialInventory(outValues, inventory),
  ];
  const slug = readField(outValues, "editorial_slug");
  const pricingTopic = isPricingEditorialTopic({ inValues, outValues, stage });
  const proseLabels = new Set([
    "editorial_summary",
    "editorial_body",
    "editorial_before",
    "editorial_after",
    "editorial_rule",
  ]);
  const fields: ReadonlyArray<readonly [string, string]> = [
    ["editorial_title", readField(outValues, "editorial_title")],
    ["editorial_slug", slug ? `${slug} ${slug.replace(/-/g, " ")}` : ""],
    ["editorial_summary", readField(outValues, "editorial_summary")],
    ["editorial_body", readField(outValues, "editorial_body")],
    ["editorial_before", readField(outValues, "editorial_before")],
    ["editorial_after", readField(outValues, "editorial_after")],
    ["editorial_rule", readField(outValues, "editorial_rule")],
  ];
  const bodyVisible = stripMarkdownCode(outValues);
  for (const [label, text] of fields) {
    if (!text) continue;
    errors.push(
      ...checkCustomerCopy({
        label,
        text,
        docsUrl,
        extraMatchers,
        forbidUnitCosts: !pricingTopic && proseLabels.has(label),
        ...(label === "editorial_body" ? { docsRootText: bodyVisible } : {}),
      }),
    );
  }
  return errors;
}

function isAffirmativeReleaseString(
  probe: ReleaseProbe,
  ctx: ReleaseEvalContext,
): boolean {
  if (typeof probe.value !== "string") return false;
  const trimmed = probe.value.trim();
  if (!trimmed) return false;
  if (PLACEHOLDER_RELEASE_RE.test(trimmed)) return false;
  if (NEGATIVE_RELEASE_RE.test(trimmed)) return false;
  if (PLANNED_RELEASE_RE.test(trimmed)) return false;
  if (PRERELEASE_TEXT_RE.test(trimmed)) return false;
  const urls = trimmed.match(BARE_GFM_URL_RE) ?? [];
  for (const rawUrl of urls) {
    const cleaned = rawUrl.replace(/[.,;:!?'"\u201d\u2019]+$/, "");
    if (/\/(?:releases\/tag|pull)\//i.test(cleaned)) {
      if (!classifyReleaseUrl({ value: cleaned }, { allowPull: true, ctx })) {
        return false;
      }
    }
  }
  return AFFIRMATIVE_RELEASE_TEXT_RE.test(trimmed);
}

function isAllowedReleaseStatusField(
  probe: ReleaseProbe,
  key: "state" | "status",
): boolean {
  const obj = probe.value as Record<string, unknown>;
  if (!(key in obj) || obj[key] === undefined) return true;
  if (typeof obj[key] !== "string") return false;
  const val = obj[key].trim().toLowerCase();
  if (!val || PLACEHOLDER_RELEASE_RE.test(val)) return false;
  if (val === "closed") {
    return (
      obj.merged === true ||
      isValidIsoTimestamp({ value: obj.merged_at }) ||
      isValidIsoTimestamp({ value: obj.mergedAt })
    );
  }
  return SHIPPED_STATES.has(val);
}

function isNegativeOrErrorRelease(probe: ReleaseProbe): boolean {
  const item = probe.value;
  if (!item || typeof item !== "object" || Array.isArray(item)) return false;
  const obj = item as Record<string, unknown>;
  if ("error" in obj && obj.error) return true;
  if (obj.ok === false || obj.draft === true || obj.prerelease === true) {
    return true;
  }
  if (obj.merged === false) return true;
  if ("merged_at" in obj && !obj.merged_at) return true;
  if ("mergedAt" in obj && !obj.mergedAt) return true;
  if (!isAllowedReleaseStatusField(probe, "state")) return true;
  if (!isAllowedReleaseStatusField(probe, "status")) return true;
  for (const key of ["title", "summary", "name", "description"] as const) {
    const val = obj[key];
    if (
      typeof val === "string" &&
      (NEGATIVE_RELEASE_RE.test(val.trim()) ||
        PLANNED_RELEASE_RE.test(val.trim()) ||
        PRERELEASE_TEXT_RE.test(val.trim()))
    ) {
      return true;
    }
  }
  return false;
}

function resolveReleaseContext(inValues: BriefValues): ReleaseEvalContext {
  const weekDate = readField(inValues, "week_date");
  const parsedWeek = /^\d{4}-\d{2}-\d{2}$/.test(weekDate)
    ? Date.parse(`${weekDate}T23:59:59.999Z`)
    : Number.NaN;
  const hasWeekDate = Number.isFinite(parsedWeek);
  const refMs = hasWeekDate ? parsedWeek : Date.now();
  const explicitRepo =
    readField(inValues, "github_repo") || readField(inValues, "repo");
  let expectedRepo = REPO_SLUG_RE.test(explicitRepo)
    ? explicitRepo.toLowerCase()
    : null;
  if (!expectedRepo) {
    const pulse = parseBriefJson(inValues, "pulse_snapshot") as {
      repo?: unknown;
      sources?: { github?: { repo?: unknown } };
    } | null;
    const candidate =
      typeof pulse?.sources?.github?.repo === "string"
        ? pulse.sources.github.repo.trim()
        : typeof pulse?.repo === "string"
          ? pulse.repo.trim()
          : "";
    if (REPO_SLUG_RE.test(candidate)) expectedRepo = candidate.toLowerCase();
  }
  return {
    expectedRepo,
    windowMinMs: refMs - RELEASE_WINDOW_LOOKBACK_MS,
    windowMaxMs: hasWeekDate ? refMs : refMs + RELEASE_WINDOW_SKEW_MS,
  };
}

function classifyReleaseUrl(
  probe: ReleaseProbe,
  opts: { allowPull: boolean; ctx: ReleaseEvalContext },
): {
  kind: "release" | "pull";
  tag: string | null;
  repo: string | null;
} | null {
  if (typeof probe.value !== "string") return null;
  const trimmed = probe.value.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return null;
    }
    const host = parsed.hostname.toLowerCase();
    if (host !== "github.com" && host !== "www.github.com") return null;
    const relMatch = RELEASE_TAG_URL_RE.exec(parsed.pathname);
    if (relMatch?.[2]) {
      const repo = relMatch[1]?.toLowerCase() ?? null;
      if (opts.ctx.expectedRepo && repo !== opts.ctx.expectedRepo) return null;
      if (PRERELEASE_TAG_SUFFIX_RE.test(relMatch[2])) return null;
      return { kind: "release", tag: relMatch[2], repo };
    }
    const prMatch = opts.allowPull ? PR_URL_RE.exec(parsed.pathname) : null;
    if (prMatch) {
      const repo = prMatch[1]?.toLowerCase() ?? null;
      if (opts.ctx.expectedRepo && repo !== opts.ctx.expectedRepo) return null;
      return { kind: "pull", tag: null, repo };
    }
    return null;
  } catch {
    return null;
  }
}

function isValidIsoTimestamp(probe: ReleaseProbe): boolean {
  if (typeof probe.value !== "string") return false;
  const trimmed = probe.value.trim();
  return ISO_TS_RE.test(trimmed) && Number.isFinite(Date.parse(trimmed));
}

function isTimestampInReleaseWindow(
  probe: ReleaseProbe,
  ctx: ReleaseEvalContext,
): boolean {
  if (!isValidIsoTimestamp(probe)) return false;
  const ms = Date.parse(String(probe.value).trim());
  return ms >= ctx.windowMinMs && ms <= ctx.windowMaxMs;
}

function isStableReleaseTag(probe: ReleaseProbe): boolean {
  if (typeof probe.value !== "string") return false;
  const trimmed = probe.value.trim();
  return SEMVER_TAG_RE.test(trimmed) && !PRERELEASE_TAG_SUFFIX_RE.test(trimmed);
}

function collectReleaseRepos(
  probe: ReleaseProbe,
  ctx: ReleaseEvalContext,
): Set<string> | null {
  const obj = probe.value as Record<string, unknown>;
  const seenRepos = new Set<string>();
  for (const key of ["repo", "repository"] as const) {
    const raw = obj[key];
    if (raw === undefined) continue;
    if (typeof raw !== "string" || !REPO_SLUG_RE.test(raw.trim())) return null;
    const repo = raw.trim().toLowerCase();
    if (ctx.expectedRepo && repo !== ctx.expectedRepo) return null;
    seenRepos.add(repo);
  }
  return seenRepos;
}

function validateSuppliedReleaseFields(
  probe: ReleaseProbe,
  ctx: ReleaseEvalContext,
): { ok: true; hasSignal: boolean } | { ok: false } {
  const obj = probe.value as Record<string, unknown>;
  const seenRepos = collectReleaseRepos(probe, ctx);
  if (!seenRepos) return { ok: false };
  let hasSignal =
    obj.merged === true ||
    (typeof obj.state === "string" &&
      SHIPPED_STATES.has(obj.state.trim().toLowerCase()));
  const normalizedTags = new Set<string>();
  for (const key of RELEASE_TAG_KEYS) {
    if (!(key in obj) || obj[key] === undefined) continue;
    if (!isStableReleaseTag({ value: obj[key] })) return { ok: false };
    normalizedTags.add(String(obj[key]).trim().replace(/^v/i, ""));
    hasSignal = true;
  }
  for (const key of RELEASE_TS_KEYS) {
    if (!(key in obj) || obj[key] === undefined) continue;
    if (!isTimestampInReleaseWindow({ value: obj[key] }, ctx)) {
      return { ok: false };
    }
    hasSignal = true;
  }
  for (const key of RELEASE_URL_KEYS) {
    if (!(key in obj) || obj[key] === undefined) continue;
    const classified = classifyReleaseUrl(
      { value: obj[key] },
      { allowPull: key !== "releaseUrl", ctx },
    );
    if (!classified) return { ok: false };
    if (classified.tag) {
      normalizedTags.add(classified.tag.trim().replace(/^v/i, ""));
    }
    if (classified.repo) seenRepos.add(classified.repo);
    if (classified.kind === "release") hasSignal = true;
  }
  if (normalizedTags.size > 1 || seenRepos.size > 1) return { ok: false };
  return { ok: true, hasSignal };
}

function isValidReleaseEntry(
  probe: ReleaseProbe,
  ctx: ReleaseEvalContext,
): boolean {
  const item = probe.value;
  if (typeof item === "string") return isAffirmativeReleaseString(probe, ctx);
  if (!item || typeof item !== "object" || Array.isArray(item)) return false;
  if (isNegativeOrErrorRelease(probe)) return false;
  const checked = validateSuppliedReleaseFields(probe, ctx);
  return checked.ok && checked.hasSignal;
}

function hasValidReleaseList(
  probe: ReleaseProbe,
  ctx: ReleaseEvalContext,
): boolean {
  return (
    Array.isArray(probe.value) &&
    probe.value.some((entry) => isValidReleaseEntry({ value: entry }, ctx))
  );
}

function hasReleasePayload(
  probe: ReleaseProbe,
  ctx: ReleaseEvalContext,
): boolean {
  const parsed = probe.value;
  if (Array.isArray(parsed)) return hasValidReleaseList({ value: parsed }, ctx);
  if (!parsed || typeof parsed !== "object") return false;
  const obj = parsed as Record<string, unknown>;
  if (isNegativeOrErrorRelease(probe)) return false;
  const nestedLists = [
    obj.releases,
    obj.recentReleases,
    obj.shippedReleases,
    obj.mergedPrs,
    obj.merged_prs,
    obj.changelog,
    obj.items,
  ];
  if (nestedLists.some((list) => hasValidReleaseList({ value: list }, ctx))) {
    return true;
  }
  return isValidReleaseEntry({ value: obj }, ctx);
}

function hasPulseSnapshotReleases(
  inValues: BriefValues,
  ctx: ReleaseEvalContext,
): boolean {
  const pulse = parseBriefJson(inValues, "pulse_snapshot") as {
    releases?: unknown;
    shippedReleases?: unknown;
    mergedPrs?: unknown;
    merged_prs?: unknown;
    changelog?: unknown;
    sources?: {
      github?: {
        releases?: unknown;
        recentReleases?: unknown;
        mergedPrs?: unknown;
        merged_prs?: unknown;
        changelog?: unknown;
      };
    };
  } | null;
  if (!pulse || typeof pulse !== "object") return false;
  if (isNegativeOrErrorRelease({ value: pulse })) return false;
  const gh = pulse.sources?.github;
  const ghSafe = gh && !isNegativeOrErrorRelease({ value: gh }) ? gh : null;
  const lists = [
    pulse.releases,
    pulse.shippedReleases,
    pulse.mergedPrs,
    pulse.merged_prs,
    pulse.changelog,
    ghSafe?.releases,
    ghSafe?.recentReleases,
    ghSafe?.mergedPrs,
    ghSafe?.merged_prs,
    ghSafe?.changelog,
  ];
  return lists.some((list) => hasValidReleaseList({ value: list }, ctx));
}

export function hasRealReleases(inValues: BriefValues): boolean {
  const ctx = resolveReleaseContext(inValues);
  const rawReleases = readField(inValues, "week_releases");
  if (rawReleases && !PLACEHOLDER_RELEASE_RE.test(rawReleases)) {
    const parsed = parseBriefJson(inValues, "week_releases");
    if (parsed !== null) {
      if (hasReleasePayload({ value: parsed }, ctx)) return true;
    } else if (isAffirmativeReleaseString({ value: rawReleases }, ctx)) {
      return true;
    }
  }
  return hasPulseSnapshotReleases(inValues, ctx);
}

function validateSocialDraft(
  input: CopyCheckInput & { allowLaunchClaims: boolean },
): string[] {
  if (!input.text) return [];
  const errors = checkCustomerCopy(input);
  const plainText = stripCustomerEmphasis(input);
  if (
    !input.allowLaunchClaims &&
    LAUNCH_CLAIM_PATTERNS.some(
      (pattern) => pattern.test(input.text) || pattern.test(plainText),
    )
  ) {
    errors.push(
      `${input.label}: ungrounded launch claim without shipped release`,
    );
  }
  return errors;
}

function verifyCoverPngBytes(rendered: CoverRenderResult): Buffer | null {
  const clean = rendered.cover.trim();
  if (!clean || !BASE64_STRICT_RE.test(clean) || clean.length % 4 !== 0) {
    return null;
  }
  const raw = Buffer.from(clean, "base64");
  if (raw.toString("base64") !== clean || raw.byteLength < MIN_COVER_BYTES) {
    return null;
  }
  const parsed = parsePngStructure(raw, {
    width: EXPECTED_COVER_W,
    height: EXPECTED_COVER_H,
  });
  if (!parsed) return null;
  try {
    const inflated = inflateSync(
      Buffer.concat(parsed.idats, parsed.idatBytes),
      {
        maxOutputLength: parsed.expectedScanlines + 1,
      },
    );
    const scanlines = pngScanlines(parsed);
    return scanlines.accept(inflated) && scanlines.complete() ? raw : null;
  } catch {
    return null;
  }
}

function attachVerifiedCover(
  outValues: BriefValues,
  renderCoverFn: (motif: CoverMotif) => CoverRenderResult,
): string[] {
  const slug = readField(outValues, "editorial_slug");
  const motif = selectCoverMotif(
    slug,
    readField(outValues, "editorial_cover_motif"),
  );
  const rendered = renderCoverFn(motif);
  const raw = verifyCoverPngBytes(rendered);
  if (!raw || !rendered.alt.trim()) {
    return [
      "cover renderer produced invalid, truncated, or wrong-dimension PNG or empty alt text",
    ];
  }
  const sha256 = createHash("sha256").update(raw).digest("hex");
  outValues.editorial_cover_b64 = rendered.cover;
  outValues.editorial_cover_alt = rendered.alt.trim();
  outValues.editorial_cover_motif = rendered.motif;
  outValues.editorial_cover_sha256 = sha256;
  outValues.editorial_cover_key = `covers/${slug}-${sha256.slice(0, 8)}.png`;
  return [];
}

function clearCoverValues(outValues: BriefValues): void {
  outValues.editorial_cover_b64 = "";
  outValues.editorial_cover_alt = "";
  outValues.editorial_cover_motif = "";
  outValues.editorial_cover_sha256 = "";
  outValues.editorial_cover_key = "";
}

function clearEditorialDecision(outValues: BriefValues): void {
  outValues.editorial_validated = "false";
  outValues.editorial_mode = "skip";
  outValues.editorial_existing_id = "";
  outValues.editorial_expected_revision = "";
  clearCoverValues(outValues);
}

const EDITORIAL_CANDIDATE_KEYS = [
  "editorial_title",
  "editorial_slug",
  "editorial_summary",
  "editorial_body",
  "editorial_before",
  "editorial_after",
  "editorial_rule",
  "editorial_existing_id",
] as const;

function hasEditorialCandidate(outValues: BriefValues): boolean {
  return EDITORIAL_CANDIDATE_KEYS.some(
    (key) => readField(outValues, key).length > 0,
  );
}

function applyEditorialGuard(ctx: EditorialGuardContext): void {
  const {
    inValues,
    outValues,
    extraMatchers,
    bannedConfigErrors,
    renderCoverFn,
  } = ctx;
  const requestedMode = readField(outValues, "editorial_mode");
  if (
    bannedConfigErrors.length === 0 &&
    !hasEditorialCandidate(outValues) &&
    (requestedMode === "" || requestedMode === "skip") &&
    readField(outValues, "editorial_validated") !== "true"
  ) {
    clearEditorialDecision(outValues);
    outValues.editorial_validation_errors = "";
    return;
  }
  const errors = [
    ...bannedConfigErrors,
    ...validateEditorialFields({ inValues, outValues, extraMatchers }),
  ];
  if (errors.length === 0) {
    errors.push(...attachVerifiedCover(outValues, renderCoverFn));
  }
  if (errors.length > 0) {
    clearEditorialDecision(outValues);
    outValues.editorial_validation_errors = errors.join("; ").slice(0, 500);
    return;
  }
  outValues.editorial_validated = "true";
  outValues.editorial_validation_errors = "";
}

const MAX_SOCIAL_PREVIEW_CHARS = 600;

function formatSocialPreview(outValues: BriefValues, key: string): string {
  const chars = Array.from(readField(outValues, key));
  if (chars.length <= MAX_SOCIAL_PREVIEW_CHARS) return chars.join("");
  return `${chars
    .slice(0, MAX_SOCIAL_PREVIEW_CHARS - 1)
    .join("")
    .trimEnd()}…`;
}

function resolveAuthoritativeDemoUrl(inValues: BriefValues): string {
  const configured = readField(inValues, "demo_artifact_url");
  if (!configured) return "";
  try {
    const parsed = new URL(configured);
    return parsed.protocol === "https:" || parsed.protocol === "http:"
      ? configured
      : "";
  } catch {
    return "";
  }
}

function applySocialGuard(ctx: SocialGuardContext): void {
  const { inValues, outValues, extraMatchers, bannedConfigErrors = [] } = ctx;
  const docsUrl = readField(inValues, "docs_url");
  const allowLaunchClaims = hasRealReleases(inValues);
  outValues.demo_artifact_url = resolveAuthoritativeDemoUrl(inValues);
  const errors: string[] = [...bannedConfigErrors];
  for (const key of ["social_brand_draft", "social_founder_draft"] as const) {
    const text = readField(outValues, key);
    outValues[key] = text;
    if (bannedConfigErrors.length > 0) {
      outValues[key] = "";
      continue;
    }
    const draftErrors = validateSocialDraft({
      label: key,
      text,
      allowLaunchClaims,
      docsUrl,
      extraMatchers,
    });
    if (draftErrors.length > 0) {
      outValues[key] = "";
      errors.push(...draftErrors);
    }
  }
  outValues.social_brand_preview = formatSocialPreview(
    outValues,
    "social_brand_draft",
  );
  outValues.social_founder_preview = formatSocialPreview(
    outValues,
    "social_founder_draft",
  );
  outValues.social_validation_errors = errors.join("; ").slice(0, 500);
}

function clearSocialValues(outValues: BriefValues): void {
  outValues.social_brand_draft = "";
  outValues.social_founder_draft = "";
  outValues.social_brand_preview = "";
  outValues.social_founder_preview = "";
}

function preserveRefreshTarget(
  inValues: BriefValues,
  outValues: BriefValues,
): void {
  const mode = readField(inValues, "editorial_mode");
  if (mode === "refresh_existing") {
    outValues.editorial_mode = "refresh_existing";
    outValues.editorial_existing_id = readField(
      inValues,
      "editorial_existing_id",
    );
    outValues.editorial_expected_revision = readField(
      inValues,
      "editorial_expected_revision",
    );
    return;
  }
  outValues.editorial_mode = mode === "skip" ? "skip" : "new_draft";
  outValues.editorial_existing_id = "";
  outValues.editorial_expected_revision = "";
}

function normalizeBriefEditorialMode(input: {
  inValues: BriefValues;
  outValues: BriefValues;
  errors: string[];
}): void {
  const { inValues, outValues, errors } = input;
  const requested = readField(outValues, "editorial_mode");
  if (requested === "skip") {
    Object.assign(outValues, {
      editorial_mode: "skip",
      editorial_existing_id: "",
      editorial_expected_revision: "",
      editorial_slug: "",
      editorial_topic_brief: "",
    });
    return;
  }
  if (requested === "refresh_existing") {
    const parsed = parseInventory(inValues);
    if (parsed.malformed) {
      errors.push(
        parsed.reason ?? "editorial_inventory must be a valid JSON array",
      );
    } else {
      errors.push(
        ...resolveRefreshTuple(outValues, parsed.items, {
          allowMissingSlug: true,
        }).errors,
      );
    }
  } else {
    Object.assign(outValues, {
      editorial_mode: "new_draft",
      editorial_existing_id: "",
      editorial_expected_revision: "",
    });
  }
  if (
    outValues.editorial_mode !== "skip" &&
    !readField(outValues, "editorial_topic_brief")
  ) {
    errors.push(
      "editorial_topic_brief is required when editorial_mode is not skip",
    );
  }
}

function applyBriefStageGuard(input: {
  inValues: BriefValues;
  rawOutValues: BriefValues;
  bannedConfig: ParsedBannedConfig;
}): BriefValues {
  const outValues = filterAllowedOutputs(input.rawOutValues, BRIEF_STAGE_KEYS);
  normalizeOutFields(outValues);
  outValues.editorial_validated = "false";
  clearCoverValues(outValues);
  const errors: string[] = [...input.bannedConfig.errors];
  normalizeBriefEditorialMode({ inValues: input.inValues, outValues, errors });
  if (errors.length > 0) {
    Object.assign(outValues, {
      editorial_mode: "skip",
      editorial_existing_id: "",
      editorial_expected_revision: "",
      editorial_topic_brief: "",
      editorial_validation_errors: errors.join("; ").slice(0, 500),
    });
  } else {
    outValues.editorial_validation_errors = "";
  }
  if (outValues.editorial_mode === "skip") {
    applySocialGuard({
      inValues: input.inValues,
      outValues,
      extraMatchers: input.bannedConfig.matchers,
      bannedConfigErrors: input.bannedConfig.errors,
    });
  } else {
    clearSocialValues(outValues);
    outValues.social_validation_errors = "";
  }
  return outValues;
}

function applyDraftReviewStageGuard(input: {
  inValues: BriefValues;
  rawOutValues: BriefValues;
}): BriefValues {
  const rawVerdict = readField(
    input.rawOutValues,
    "draft_review_verdict",
  ).toLowerCase();
  const verdict =
    rawVerdict === "approved" &&
    readField(input.inValues, "editorial_validated") === "true"
      ? "approved"
      : "changes_requested";
  return {
    draft_review_verdict: verdict,
    draft_review_notes: readField(
      input.rawOutValues,
      "draft_review_notes",
    ).slice(0, 4000),
  };
}

function applyEditorialStageGuard(input: {
  inValues: BriefValues;
  rawOutValues: BriefValues;
  bannedConfig: ParsedBannedConfig;
  renderCoverFn: (motif: CoverMotif) => CoverRenderResult;
}): BriefValues {
  const outValues = filterAllowedOutputs(
    input.rawOutValues,
    EDITORIAL_STAGE_KEYS,
  );
  normalizeOutFields(outValues);
  const errors = [
    ...input.bannedConfig.errors,
    ...validateEditorialFields({
      inValues: input.inValues,
      outValues,
      extraMatchers: input.bannedConfig.matchers,
      stage: "editorial",
    }),
  ];
  if (errors.length === 0) {
    errors.push(...attachVerifiedCover(outValues, input.renderCoverFn));
  }
  if (errors.length > 0) {
    outValues.editorial_validated = "false";
    outValues.editorial_validation_errors = errors.join("; ").slice(0, 500);
    clearCoverValues(outValues);
    clearSocialValues(outValues);
    outValues.social_validation_errors = "";
    preserveRefreshTarget(input.inValues, outValues);
    return outValues;
  }
  outValues.editorial_validated = "true";
  outValues.editorial_validation_errors = "";
  applySocialGuard({
    inValues: input.inValues,
    outValues,
    extraMatchers: input.bannedConfig.matchers,
    bannedConfigErrors: input.bannedConfig.errors,
  });
  return outValues;
}

export function validateAndEnrichBrief(input: GuardInput): BriefValues {
  const stage = resolveGuardStage(input.inValues);
  if (stage === "draft_review") {
    return applyDraftReviewStageGuard({
      inValues: input.inValues,
      rawOutValues: input.outValues,
    });
  }
  const bannedConfig = parseExtraBannedMatchers(input.inValues);
  const renderCoverFn = input.renderCoverFn ?? renderCover;
  if (stage === "brief") {
    return applyBriefStageGuard({
      inValues: input.inValues,
      rawOutValues: input.outValues,
      bannedConfig,
    });
  }
  if (stage === "editorial") {
    return applyEditorialStageGuard({
      inValues: input.inValues,
      rawOutValues: input.outValues,
      bannedConfig,
      renderCoverFn,
    });
  }
  const outValues = filterAllowedOutputs(input.outValues);
  normalizeOutFields(outValues);
  applyEditorialGuard({
    inValues: input.inValues,
    outValues,
    extraMatchers: bannedConfig.matchers,
    bannedConfigErrors: bannedConfig.errors,
    renderCoverFn,
  });
  applySocialGuard({
    inValues: input.inValues,
    outValues,
    extraMatchers: bannedConfig.matchers,
    bannedConfigErrors: bannedConfig.errors,
  });
  return outValues;
}

export function parseStrictValuesJson(raw: string, label: string): BriefValues {
  return parseStrictOutputValuesJson(raw, label, { allowNonString: true });
}

export function parseStrictOutputValuesJson(
  raw: string,
  label: string,
  opts?: { allowNonString?: boolean },
): BriefValues {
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
  const out: BriefValues = {};
  for (const [key, value] of Object.entries(parsed)) {
    if (typeof value === "string") {
      out[key] = value;
      continue;
    }
    if (
      typeof value === "number" &&
      Number.isFinite(value) &&
      (opts?.allowNonString || NUMERIC_OUTPUT_KEYS.has(key))
    ) {
      out[key] = String(value);
      continue;
    }
    if (opts?.allowNonString) {
      out[key] = JSON.stringify(value);
      continue;
    }
    throw new Error(
      `${label}.${key} must be a string (got ${value === null ? "null" : Array.isArray(value) ? "array" : typeof value})`,
    );
  }
  return out;
}

async function readStrictValuesFile(
  input: StrictFileReadInput & { allowNonString?: boolean },
): Promise<BriefValues> {
  if (!input.filePath) {
    throw new Error(`${input.label} path is required`);
  }
  const file = Bun.file(input.filePath);
  if (!(await file.exists())) {
    throw new Error(`${input.label} file does not exist: ${input.filePath}`);
  }
  return parseStrictOutputValuesJson(await file.text(), input.label, {
    allowNonString: input.allowNonString,
  });
}

async function main(): Promise<void> {
  const inValues = await readStrictValuesFile({
    filePath: process.env.NOSTA_VALUES_IN_FILE,
    label: "NOSTA_VALUES_IN_FILE",
    allowNonString: true,
  });
  const outPath = process.env.NOSTA_VALUES_FILE;
  const outValues = await readStrictValuesFile({
    filePath: outPath,
    label: "NOSTA_VALUES_FILE",
    allowNonString: false,
  });
  const updated = validateAndEnrichBrief({ inValues, outValues });
  const serialized = `${JSON.stringify(updated, null, 2)}\n`;
  const tmpPath = `${outPath!}.tmp.${process.pid}`;
  await Bun.write(tmpPath, serialized);
  const moved = Bun.spawnSync(["mv", "-f", tmpPath, outPath!]);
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
