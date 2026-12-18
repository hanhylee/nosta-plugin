// Deterministic `isolation: values` post-hook for `source_leads.yaml`.
// Normalizes up to 5 sourced lead slots, enforces 0-100 rubric bounds,
// strips any Exa email not verbatim-present in raw Exa input (zero hallucination),
// deduplicates by normalized email and canonical apex domain against existing
// CRM leads and within the current batch, enforces automatic discard rules,
// and protects existing suppressed/cooldown/progressed CRM leads from regression.
import {
  type ContactProvenance,
  CRM_PROGRESSED_STATES,
  type CrmLeadState,
  canonicalLeadId,
  type IcpLane,
  isCrmLeadState,
  isFreeWebmailDomain,
  isIcpLane,
  isLeadSource,
  LEAD_ID_RE,
  type LeadSource,
  normalizeApexDomain,
} from "./crm/index.ts";

export type ValuesMap = Record<string, string>;

const MAX_SLOTS = 5;
const EMAIL_RE = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/;

// Automatic discard rules from `.nosta/brand/signal-analysis-lens.md`.
const DISCARD_HIRING_RE =
  /\b(?:who'?s\s+hiring|ask\s+hn:\s*who\s+is\s+hiring|we\s+are\s+hiring|job\s+posting|open\s+role|careers?\s+page|apply\s+now)\b/i;
const DISCARD_SPAM_RE =
  /\b(?:airdrop|memecoin|crypto\s+presale|pump\.fun|free\s+tokens?|rage[- ]bait|follow\s+for\s+follow)\b/i;
const BARE_GITHUB_ISSUE_RE =
  /^https?:\/\/github\.com\/[^/\s]+\/[^/\s]+\/issues\/\d+(?:[/?#].*)?$/i;

type ExistingLead = {
  leadId: string;
  recipient: string;
  domain: string;
  state: CrmLeadState;
  suppressed: boolean;
  consent: boolean;
  cooldownActive: boolean;
  followupCount: number;
};

type ScoreBreakdown = {
  painEvidence: number;
  icpFit: number;
  expressedIntent: number;
  recency: number;
  warmRelationship: number;
};

type EvidenceItem = {
  url: string;
  title: string;
  publishedDate: string;
  excerpt: string;
};

const SLOT_SUFFIXES = [
  "id",
  "source",
  "icp_lane",
  "company",
  "domain",
  "url",
  "contact_name",
  "contact_role",
  "recipient",
  "contact_provenance",
  "state",
  "score",
  "score_breakdown",
  "pain_themes",
  "pain_evidence",
  "public_facts",
  "evidence",
  "suppressed",
  "consent",
  "cooldown_active",
  "week_date",
  "discard_reason",
] as const;

function readStr(map: ValuesMap, key: string): string {
  return (map[key] ?? "").trim();
}

const LeadParse = {
  clampInt(raw: string | number | undefined, min: number, max: number): number {
    const n = typeof raw === "number" ? raw : Number(String(raw ?? "").trim());
    if (!Number.isFinite(n)) return min;
    return Math.max(min, Math.min(max, Math.round(n)));
  },
  safeJson(raw: string): unknown {
    const trimmed = raw.trim();
    if (!trimmed) return null;
    try {
      return JSON.parse(trimmed);
    } catch {
      return null;
    }
  },
};

function parseExistingLeads(raw: string): {
  byId: Map<string, ExistingLead>;
  byEmail: Map<string, ExistingLead>;
  byDomain: Map<string, ExistingLead>;
} {
  const byId = new Map<string, ExistingLead>();
  const byEmail = new Map<string, ExistingLead>();
  const byDomain = new Map<string, ExistingLead>();
  const parsed = LeadParse.safeJson(raw);
  const items: unknown[] = Array.isArray(parsed)
    ? parsed
    : parsed &&
        typeof parsed === "object" &&
        Array.isArray((parsed as Record<string, unknown>).records)
      ? ((parsed as Record<string, unknown>).records as unknown[])
      : parsed &&
          typeof parsed === "object" &&
          Array.isArray((parsed as Record<string, unknown>).items)
        ? ((parsed as Record<string, unknown>).items as unknown[])
        : [];
  for (const item of items) {
    if (!item || typeof item !== "object") continue;
    const obj = item as Record<string, unknown>;
    const doc =
      obj.data && typeof obj.data === "object"
        ? (obj.data as Record<string, unknown>)
        : obj;
    const leadId = String(doc.leadId ?? doc.lead_id ?? "")
      .trim()
      .toLowerCase();
    if (!leadId || !LEAD_ID_RE.test(leadId)) continue;
    const rawState = String(doc.state ?? "signal").trim();
    const state: CrmLeadState = isCrmLeadState(rawState) ? rawState : "signal";
    const recipient = String(doc.recipient ?? "")
      .trim()
      .toLowerCase();
    const domain = normalizeApexDomain(String(doc.domain ?? ""));
    const entry: ExistingLead = {
      leadId,
      recipient,
      domain,
      state,
      suppressed: doc.suppressed === true || doc.suppressed === "true",
      consent: doc.consent === true || doc.consent === "true",
      cooldownActive:
        doc.cooldownActive === true ||
        doc.cooldownActive === "true" ||
        doc.cooldown_active === true,
      followupCount: LeadParse.clampInt(
        doc.followupCount as number | string | undefined,
        0,
        2,
      ),
    };
    byId.set(leadId, entry);
    if (recipient && EMAIL_RE.test(recipient)) byEmail.set(recipient, entry);
    if (domain && !isFreeWebmailDomain(domain)) byDomain.set(domain, entry);
  }
  return { byId, byEmail, byDomain };
}

function parseScoreBreakdown(raw: string): ScoreBreakdown | null {
  const parsed = LeadParse.safeJson(raw);
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed))
    return null;
  const obj = parsed as Record<string, unknown>;
  return {
    painEvidence: LeadParse.clampInt(
      obj.painEvidence as number | string | undefined,
      0,
      30,
    ),
    icpFit: LeadParse.clampInt(
      obj.icpFit as number | string | undefined,
      0,
      25,
    ),
    expressedIntent: LeadParse.clampInt(
      obj.expressedIntent as number | string | undefined,
      0,
      25,
    ),
    recency: LeadParse.clampInt(
      obj.recency as number | string | undefined,
      0,
      10,
    ),
    warmRelationship: LeadParse.clampInt(
      obj.warmRelationship as number | string | undefined,
      0,
      10,
    ),
  };
}

function parseEvidence(raw: string, fallbackUrl: string): EvidenceItem[] {
  const parsed = LeadParse.safeJson(raw);
  const list = Array.isArray(parsed) ? parsed : [];
  const out: EvidenceItem[] = [];
  for (const item of list) {
    if (!item || typeof item !== "object") continue;
    const rec = item as Record<string, unknown>;
    const url = String(rec.url ?? "").trim();
    if (url && !/^https?:\/\//i.test(url)) continue;
    out.push({
      url: url.slice(0, 500),
      title: String(rec.title ?? "")
        .trim()
        .slice(0, 240),
      publishedDate: String(rec.publishedDate ?? "")
        .trim()
        .slice(0, 40),
      excerpt: String(rec.excerpt ?? "")
        .trim()
        .slice(0, 400),
    });
    if (out.length >= 5) break;
  }
  if (out.length === 0 && /^https?:\/\//i.test(fallbackUrl)) {
    out.push({
      url: fallbackUrl.slice(0, 500),
      title: "",
      publishedDate: "",
      excerpt: "",
    });
  }
  return out;
}

function parseStringArray(raw: string, maxItems = 8, maxLen = 200): string[] {
  const parsed = LeadParse.safeJson(raw);
  if (!Array.isArray(parsed)) return [];
  const out: string[] = [];
  for (const item of parsed) {
    if (typeof item !== "string") continue;
    const trimmed = item.trim();
    if (!trimmed) continue;
    out.push(trimmed.slice(0, maxLen));
    if (out.length >= maxItems) break;
  }
  return out;
}

const AGGREGATOR_DOMAINS = new Set([
  "apollo.io",
  "capterra.com",
  "clutch.co",
  "crunchbase.com",
  "g2.com",
  "glassdoor.com",
  "linkedin.com",
  "trustpilot.com",
  "yelp.com",
  "zoominfo.com",
]);

function detectAutomaticDiscard(input: {
  source: LeadSource;
  url: string;
  painEvidence: string;
  evidence: EvidenceItem[];
  expressedIntent: number;
}): string {
  const combined = [
    input.painEvidence,
    ...input.evidence.map((e) => `${e.title} ${e.excerpt}`),
  ].join(" ");
  if (DISCARD_HIRING_RE.test(combined)) {
    return "automatic_discard:generic_hiring_post";
  }
  if (DISCARD_SPAM_RE.test(combined)) {
    return "automatic_discard:spam_or_bait";
  }
  const allUrls = [input.url, ...input.evidence.map((e) => e.url)].filter(
    Boolean,
  );
  if (
    input.source === "exa" &&
    allUrls.length > 0 &&
    allUrls.every((u) => AGGREGATOR_DOMAINS.has(normalizeApexDomain(u)))
  ) {
    return "automatic_discard:aggregator_or_directory_url";
  }
  if (
    input.source === "exa" &&
    allUrls.length > 0 &&
    allUrls.every((u) => BARE_GITHUB_ISSUE_RE.test(u)) &&
    input.expressedIntent < 20
  ) {
    return "automatic_discard:bare_github_issue";
  }
  return "";
}

function clearSlot(out: ValuesMap, idx: number): void {
  for (const suffix of SLOT_SUFFIXES) {
    out[`lead_${idx}_${suffix}`] = "";
  }
}

interface ResolvedContact {
  recipient: string;
  provenance: ContactProvenance;
  consent: boolean;
}

interface SlotContext {
  readonly outValues: ValuesMap;
  readonly existing: ReturnType<typeof parseExistingLeads>;
  readonly rawExaCorpus: string;
  readonly rawInboundCorpus: string;
  readonly seenIds: Set<string>;
  readonly seenEmails: Set<string>;
  readonly seenDomains: Set<string>;
  readonly errors: string[];
  readonly weekDate: string;
  readonly result: ValuesMap;
}

interface EmittedSlot {
  leadId: string;
  source: LeadSource;
  icpLane: IcpLane;
  company: string;
  domain: string;
  url: string;
  contactName: string;
  contactRole: string;
  recipient: string;
  provenance: ContactProvenance;
  state: CrmLeadState;
  score: number;
  breakdown: ScoreBreakdown;
  painThemes: string[];
  painEvidence: string;
  publicFacts: string[];
  evidence: ReturnType<typeof parseEvidence>;
  consent: boolean;
  weekDate: string;
  discardReason: string;
}

function resolveContact(args: {
  slot: number;
  source: LeadSource;
  rawRecipient: string;
  ctx: SlotContext;
}): ResolvedContact {
  const { slot, source, rawRecipient, ctx } = args;
  const validEmail = EMAIL_RE.test(rawRecipient) ? rawRecipient : "";
  if (source === "exa") {
    if (validEmail && ctx.rawExaCorpus.includes(validEmail)) {
      return {
        recipient: validEmail,
        provenance: "public_page_literal",
        consent: false,
      };
    }
    if (rawRecipient) {
      ctx.errors.push(`slot_${slot}: stripped non-verbatim Exa email`);
    }
    return { recipient: "", provenance: "unresolved", consent: false };
  }
  if (source === "inbound" || source === "pql") {
    if (
      validEmail &&
      Boolean(ctx.rawInboundCorpus) &&
      ctx.rawInboundCorpus.includes(validEmail)
    ) {
      return {
        recipient: validEmail,
        provenance: source === "pql" ? "pql_org_owner" : "inbound_form",
        consent: true,
      };
    }
    if (rawRecipient) {
      ctx.errors.push(`slot_${slot}: stripped unverified ${source} email`);
    }
    return { recipient: "", provenance: "unresolved", consent: false };
  }
  if (
    rawRecipient ||
    readStr(ctx.outValues, `lead_${slot}_consent`) === "true"
  ) {
    ctx.errors.push(
      `slot_${slot}: untrusted VM cannot self-declare manual contact or consent`,
    );
  }
  return { recipient: "", provenance: "unresolved", consent: false };
}

function writeSlot(result: ValuesMap, idx: number, item: EmittedSlot): void {
  const fields: Record<string, string> = {
    id: item.leadId,
    source: item.source,
    icp_lane: item.icpLane,
    company: item.company || item.domain || item.leadId,
    domain: item.domain,
    url: /^https?:\/\//i.test(item.url)
      ? item.url
      : (item.evidence[0]?.url ?? ""),
    contact_name: item.contactName,
    contact_role: item.contactRole,
    recipient: item.recipient,
    contact_provenance: item.provenance,
    state: item.state,
    score: String(item.score),
    score_breakdown: JSON.stringify(item.breakdown),
    pain_themes: JSON.stringify(item.painThemes),
    pain_evidence: item.painEvidence,
    public_facts: JSON.stringify(item.publicFacts),
    evidence: JSON.stringify(item.evidence),
    suppressed: "false",
    consent: item.consent ? "true" : "false",
    cooldown_active: "false",
    week_date: item.weekDate,
    discard_reason: item.discardReason,
  };
  for (const [key, val] of Object.entries(fields)) {
    result[`lead_${idx}_${key}`] = val;
  }
}

function classifySlot(args: {
  slot: number;
  source: LeadSource;
  url: string;
  matchedExisting: ExistingLead | undefined;
  contact: ResolvedContact;
  outValues: ValuesMap;
}) {
  const { slot, source, url, matchedExisting, contact, outValues } = args;
  const breakdown = parseScoreBreakdown(
    readStr(outValues, `lead_${slot}_score_breakdown`),
  ) ?? {
    painEvidence: 0,
    icpFit: 0,
    expressedIntent: 0,
    recency: 3,
    warmRelationship: 0,
  };
  const score = LeadParse.clampInt(
    breakdown.painEvidence +
      breakdown.icpFit +
      breakdown.expressedIntent +
      breakdown.recency +
      breakdown.warmRelationship,
    0,
    100,
  );
  const painEvidence = readStr(outValues, `lead_${slot}_pain_evidence`).slice(
    0,
    1200,
  );
  const evidence = parseEvidence(
    readStr(outValues, `lead_${slot}_evidence`),
    url,
  );
  const discardReason = detectAutomaticDiscard({
    source,
    url,
    painEvidence,
    evidence,
    expressedIntent: breakdown.expressedIntent,
  });
  let state: CrmLeadState =
    discardReason || score < 45
      ? "disqualified"
      : score >= 70
        ? "qualified"
        : "researched";
  let consent = contact.consent;
  if (matchedExisting) {
    if (
      matchedExisting.consent &&
      contact.recipient === matchedExisting.recipient
    )
      consent = true;
    if (matchedExisting.state === "qualified" && state === "researched")
      state = "qualified";
  }
  return {
    breakdown,
    score,
    painEvidence,
    evidence,
    discardReason,
    state,
    consent,
  };
}

function matchExistingLead(args: {
  rawId: string;
  recipient: string;
  domain: string;
  existing: ReturnType<typeof parseExistingLeads>;
}): ExistingLead | undefined {
  const { rawId, recipient, domain, existing } = args;
  return (
    (rawId && existing.byId.get(rawId)) ||
    (recipient && existing.byEmail.get(recipient)) ||
    (domain && !isFreeWebmailDomain(domain) && existing.byDomain.get(domain)) ||
    undefined
  );
}

function processSlot(slot: number, ctx: SlotContext): EmittedSlot | null {
  const rawId = readStr(ctx.outValues, `lead_${slot}_id`).toLowerCase();
  const company = readStr(ctx.outValues, `lead_${slot}_company`).slice(0, 140);
  const url = readStr(ctx.outValues, `lead_${slot}_url`).slice(0, 500);
  const rawDomain = readStr(ctx.outValues, `lead_${slot}_domain`);
  const rawRecipient = readStr(
    ctx.outValues,
    `lead_${slot}_recipient`,
  ).toLowerCase();
  if (!rawId && !company && !rawDomain && !rawRecipient) return null;

  const rawSource = readStr(ctx.outValues, `lead_${slot}_source`).toLowerCase();
  const source: LeadSource = isLeadSource(rawSource) ? rawSource : "exa";
  const rawLane = readStr(ctx.outValues, `lead_${slot}_icp_lane`).toLowerCase();
  const icpLane: IcpLane = isIcpLane(rawLane) ? rawLane : "other";
  const contact = resolveContact({ slot, source, rawRecipient, ctx });
  const domain =
    normalizeApexDomain(rawDomain) ||
    normalizeApexDomain(url) ||
    (contact.recipient &&
    !isFreeWebmailDomain(normalizeApexDomain(contact.recipient))
      ? normalizeApexDomain(contact.recipient)
      : "");
  if (!company && !domain && !contact.recipient) {
    ctx.errors.push(`slot_${slot}: missing company, domain, and recipient`);
    return null;
  }
  return finalizeSlot({
    slot,
    rawId,
    company,
    url,
    source,
    icpLane,
    domain,
    contact,
    ctx,
  });
}

function finalizeSlot(args: {
  slot: number;
  rawId: string;
  company: string;
  url: string;
  source: LeadSource;
  icpLane: IcpLane;
  domain: string;
  contact: ResolvedContact;
  ctx: SlotContext;
}): EmittedSlot | null {
  const { slot, rawId, company, url, source, icpLane, domain, contact, ctx } =
    args;
  const matched = matchExistingLead({
    rawId,
    recipient: contact.recipient,
    domain,
    existing: ctx.existing,
  });
  if (
    matched &&
    (matched.suppressed ||
      matched.cooldownActive ||
      CRM_PROGRESSED_STATES.has(matched.state))
  ) {
    ctx.errors.push(
      `slot_${slot}: skipped existing protected lead ${matched.leadId} (${matched.state})`,
    );
    return null;
  }
  const leadId = matched
    ? matched.leadId
    : LEAD_ID_RE.test(rawId)
      ? rawId
      : canonicalLeadId(
          source,
          source === "inbound"
            ? contact.recipient || company
            : domain || contact.recipient || company,
        );
  if (
    ctx.seenIds.has(leadId) ||
    (contact.recipient && ctx.seenEmails.has(contact.recipient)) ||
    (domain && !isFreeWebmailDomain(domain) && ctx.seenDomains.has(domain))
  ) {
    ctx.errors.push(`slot_${slot}: deduplicated duplicate lead ${leadId}`);
    return null;
  }
  const scored = classifySlot({
    slot,
    source,
    url,
    matchedExisting: matched,
    contact,
    outValues: ctx.outValues,
  });
  return {
    leadId,
    source,
    icpLane,
    company,
    domain,
    url,
    contactName: readStr(ctx.outValues, `lead_${slot}_contact_name`).slice(
      0,
      120,
    ),
    contactRole: readStr(ctx.outValues, `lead_${slot}_contact_role`).slice(
      0,
      120,
    ),
    recipient: contact.recipient,
    provenance: contact.provenance,
    state: scored.state,
    score: scored.score,
    breakdown: scored.breakdown,
    painThemes: parseStringArray(
      readStr(ctx.outValues, `lead_${slot}_pain_themes`),
      6,
      80,
    ),
    painEvidence: scored.painEvidence,
    publicFacts: parseStringArray(
      readStr(ctx.outValues, `lead_${slot}_public_facts`),
      8,
      220,
    ),
    evidence: scored.evidence,
    consent: scored.consent,
    weekDate: ctx.weekDate,
    discardReason: scored.discardReason,
  };
}

export function validateSourcedLeads(input: {
  inValues: ValuesMap;
  outValues: ValuesMap;
}): ValuesMap {
  const { inValues, outValues } = input;
  const weekDate =
    readStr(outValues, "week_date") ||
    readStr(inValues, "week_date") ||
    new Date().toISOString().slice(0, 10);
  const result: ValuesMap = {
    week_date: weekDate,
    lead_count: "0",
    sourcing_validated: "true",
    sourcing_validation_errors: "",
    sourcing_summary: readStr(outValues, "sourcing_summary").slice(0, 600),
  };
  const ctx: SlotContext = {
    outValues,
    existing: parseExistingLeads(readStr(inValues, "crm_existing_leads")),
    rawExaCorpus: [
      readStr(inValues, "exa_results_1"),
      readStr(inValues, "exa_results_2"),
    ]
      .join("\n")
      .toLowerCase(),
    rawInboundCorpus: readStr(inValues, "inbound_feed_raw").toLowerCase(),
    seenIds: new Set<string>(),
    seenEmails: new Set<string>(),
    seenDomains: new Set<string>(),
    errors: [],
    weekDate,
    result,
  };
  let emitted = 0;
  for (let slot = 1; slot <= MAX_SLOTS; slot += 1) {
    const item = processSlot(slot, ctx);
    if (!item) continue;
    emitted += 1;
    ctx.seenIds.add(item.leadId);
    if (item.recipient) ctx.seenEmails.add(item.recipient);
    if (item.domain && !isFreeWebmailDomain(item.domain))
      ctx.seenDomains.add(item.domain);
    writeSlot(result, emitted, item);
  }
  for (let idx = emitted + 1; idx <= MAX_SLOTS; idx += 1)
    clearSlot(result, idx);
  result.lead_count = String(emitted);
  result.sourcing_validation_errors = ctx.errors.join("; ").slice(0, 1000);
  return result;
}

function parseStrictJsonObject(
  raw: string,
  label: string,
  allowNonString: boolean,
): ValuesMap {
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
  const out: ValuesMap = {};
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
  const inValues = parseStrictJsonObject(
    await Bun.file(inPath).text(),
    "NOSTA_VALUES_IN_FILE",
    true,
  );
  const outValues = parseStrictJsonObject(
    await Bun.file(outPath).text(),
    "NOSTA_VALUES_FILE",
    false,
  );
  const validated = validateSourcedLeads({ inValues, outValues });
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
