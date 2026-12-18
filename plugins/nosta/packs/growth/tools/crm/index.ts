// Canonical zero-dependency 16-state CRM Lead State Machine & lead identity
// helpers for Nosta's Growth Engine pack. Runs identically in monorepo tests
// and isolated `--no-install` cloud VMs.
import { createHash } from "node:crypto";

export const CRM_LEAD_STATES = [
  // Stage 1 — Sourcing & Intel
  "signal",
  "researched",
  "qualified",
  "disqualified",
  // Stage 2 — Per-Lead Pitch Artifact
  "pitch_drafted",
  "pitch_rejected",
  // Stage 3 — Initial Contact & Continued Tracking
  "outreach_drafted",
  "dispatching",
  "dispatch_ambiguous",
  "contacted",
  "replied",
  "demo_booked",
  // Stage 4 — Reserved Closing Extension Points
  "trial_active",
  "paid",
  "lost",
  // Terminal Compliance State
  "suppressed",
] as const;

export type CrmLeadState = (typeof CRM_LEAD_STATES)[number];

export const CRM_LEAD_EVENTS = [
  "INGEST_SIGNAL",
  "COMPLETE_RESEARCH",
  "QUALIFY",
  "DISQUALIFY",
  "REQUALIFY",
  "COMPLETE_PITCH",
  "REJECT_PITCH",
  "DRAFT_OUTREACH",
  "DRAFT_OUTREACH_PLAIN",
  "DRAFT_FOLLOWUP",
  "REJECT_DRAFT",
  "REJECT_FOLLOWUP",
  "DISPATCH_START",
  "DISPATCH_CONFIRMED",
  "DISPATCH_AMBIGUOUS",
  "RECONCILE_SENT",
  "RECONCILE_NOT_SENT",
  "RECONCILE_FOLLOWUP_NOT_SENT",
  "LOG_MANUAL_TOUCH",
  "LOG_REPLY",
  "BOOK_DEMO",
  "START_TRIAL",
  "CONVERT_PAID",
  "MARK_LOST",
  "SUPPRESS",
] as const;

export type CrmLeadEvent = (typeof CRM_LEAD_EVENTS)[number];

export const ICP_LANES = ["primary_dev", "secondary_ops", "other"] as const;
export type IcpLane = (typeof ICP_LANES)[number];

export const LEAD_SOURCES = ["exa", "inbound", "pql", "manual"] as const;
export type LeadSource = (typeof LEAD_SOURCES)[number];

export const CONTACT_PROVENANCES = [
  "inbound_form",
  "pql_org_owner",
  "public_page_literal",
  "operator_verified",
  "unresolved",
] as const;
export type ContactProvenance = (typeof CONTACT_PROVENANCES)[number];

export const MAX_FOLLOWUPS = 2;
export const FIRST_FOLLOWUP_MINUTES = 7_200; // +5 days
export const SECOND_FOLLOWUP_MINUTES = 10_080; // +7 days

export const CRM_AUTO_STOP_STATES: ReadonlySet<CrmLeadState> = new Set([
  "replied",
  "demo_booked",
  "trial_active",
  "paid",
  "lost",
  "disqualified",
  "dispatch_ambiguous",
  "suppressed",
]);

export const CRM_PROGRESSED_STATES: ReadonlySet<CrmLeadState> = new Set([
  "pitch_drafted",
  "outreach_drafted",
  "dispatching",
  "dispatch_ambiguous",
  "contacted",
  "replied",
  "demo_booked",
  "trial_active",
  "paid",
  "lost",
  "suppressed",
]);

export const CRM_LOST_ELIGIBLE_STATES: ReadonlySet<CrmLeadState> = new Set([
  "qualified",
  "pitch_drafted",
  "pitch_rejected",
  "outreach_drafted",
  "contacted",
  "replied",
  "demo_booked",
  "trial_active",
]);

const FREE_WEBMAIL_DOMAINS = new Set([
  "gmail.com",
  "googlemail.com",
  "yahoo.com",
  "ymail.com",
  "outlook.com",
  "hotmail.com",
  "live.com",
  "icloud.com",
  "me.com",
  "mac.com",
  "proton.me",
  "protonmail.com",
  "fastmail.com",
  "hey.com",
  "aol.com",
]);

export const LEAD_ID_RE = /^[a-z0-9][a-z0-9_-]{2,63}$/;
const STATE_SET = new Set<string>(CRM_LEAD_STATES);
const LANE_SET = new Set<string>(ICP_LANES);
const SOURCE_SET = new Set<string>(LEAD_SOURCES);
const PROVENANCE_SET = new Set<string>(CONTACT_PROVENANCES);

export type LeadTransitionContext = {
  score?: number;
  suppressed?: boolean;
  consent?: boolean;
  cooldownActive?: boolean;
  recipient?: string;
  followupCount?: number;
  hasInitialSent?: boolean;
  hasPitchArtifact?: boolean;
  pitchApproved?: boolean;
};

export type LeadTransitionResult =
  | {
      ok: true;
      from: CrmLeadState;
      to: CrmLeadState;
      clearNextAction: boolean;
      forceSuppress?: boolean;
    }
  | {
      ok: false;
      from: CrmLeadState;
      event: CrmLeadEvent;
      reason: string;
    };

export function isCrmLeadState(value: string): value is CrmLeadState {
  return STATE_SET.has(value);
}

export function isIcpLane(value: string): value is IcpLane {
  return LANE_SET.has(value);
}

export function isLeadSource(value: string): value is LeadSource {
  return SOURCE_SET.has(value);
}

export function isContactProvenance(value: string): value is ContactProvenance {
  return PROVENANCE_SET.has(value);
}

export function isFreeWebmailDomain(domain: string): boolean {
  return FREE_WEBMAIL_DOMAINS.has(domain.trim().toLowerCase());
}

const TWO_PART_SUFFIXES = new Set([
  "co.uk",
  "org.uk",
  "ac.uk",
  "com.au",
  "net.au",
  "org.au",
  "co.jp",
  "ne.jp",
  "com.br",
  "co.nz",
  "co.in",
  "com.sg",
]);

export function normalizeApexDomain(raw: string): string {
  const trimmed = raw.trim().toLowerCase();
  if (!trimmed) return "";
  let host = trimmed;
  if (host.includes("://")) {
    try {
      host = new URL(host).hostname.toLowerCase();
    } catch {
      return "";
    }
  } else if (host.includes("@")) {
    host = host.split("@").pop() ?? "";
  } else {
    host = host.split("/")[0] ?? "";
  }
  host = host
    .replace(/:\d+$/, "")
    .replace(/^www\./, "")
    .replace(/\.+$/, "");
  if (!host || !host.includes(".") || !/^[a-z0-9.-]+$/.test(host)) return "";
  const parts = host.split(".").filter(Boolean);
  if (parts.length <= 2) return parts.join(".");
  const lastTwo = parts.slice(-2).join(".");
  return TWO_PART_SUFFIXES.has(lastTwo) ? parts.slice(-3).join(".") : lastTwo;
}

export function sha256HexSync(value: string): string {
  return createHash("sha256").update(value, "utf8").digest("hex");
}

/**
 * Deterministic positive 31-bit integer key matching backend `core.values_set` `intHashes`.
 */
export function computeIntHashKey(leadId: string): number {
  const hex = sha256HexSync(leadId);
  const u32 = Number.parseInt(hex.slice(0, 8), 16);
  return u32 >>> 1 || 1;
}

/**
 * Produces a canonical lowercase lead_id (`<= 64` chars, matching `LEAD_ID_RE`
 * and guaranteeing `pitch-${leadId}` satisfies `ARTIFACT_SLUG_RE`).
 */
export function canonicalLeadId(
  source: LeadSource,
  identifier: string,
): string {
  const normalized = identifier.trim().toLowerCase();
  if (source === "inbound") {
    return `in_${sha256HexSync(normalized).slice(0, 12)}`;
  }
  const prefix = source === "pql" ? "pql_" : source === "exa" ? "exa_" : "man_";
  const cleaned = normalized
    .replace(/^www\./, "")
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
  if (!cleaned) {
    return `${prefix}${sha256HexSync(normalized || source).slice(0, 12)}`;
  }
  const maxSlugLen = source === "exa" ? 48 : 64 - prefix.length;
  if (cleaned.length <= maxSlugLen && prefix.length + cleaned.length <= 64) {
    return `${prefix}${cleaned}`;
  }
  const hash = sha256HexSync(normalized).slice(0, 8);
  const headLen = Math.max(4, Math.min(maxSlugLen, 64 - prefix.length) - 9);
  const head = cleaned.slice(0, headLen).replace(/_+$/, "");
  return `${prefix}${head}_${hash}`;
}

export function canScheduleFollowup(input: {
  state: CrmLeadState;
  followupCount: number;
  suppressed: boolean;
  consent: boolean;
  cooldownActive: boolean;
  recipient: string;
}): boolean {
  if (input.state !== "contacted") return false;
  if (input.suppressed || !input.consent || input.cooldownActive) return false;
  if (!input.recipient.trim()) return false;
  return (
    Number.isInteger(input.followupCount) &&
    input.followupCount >= 0 &&
    input.followupCount < MAX_FOLLOWUPS
  );
}

export function resolveReconcileNotSentState(input: {
  hasInitialSent: boolean;
  hasPitchArtifact: boolean;
}): CrmLeadState {
  if (input.hasInitialSent) return "contacted";
  return input.hasPitchArtifact ? "pitch_drafted" : "qualified";
}

function fail(
  from: CrmLeadState,
  event: CrmLeadEvent,
  reason: string,
): LeadTransitionResult {
  return { ok: false, from, event, reason };
}

function ok(
  from: CrmLeadState,
  to: CrmLeadState,
  extra?: { forceSuppress?: boolean },
): LeadTransitionResult {
  return {
    ok: true,
    from,
    to,
    clearNextAction: CRM_AUTO_STOP_STATES.has(to),
    ...(extra?.forceSuppress ? { forceSuppress: true } : {}),
  };
}

interface TransitionRule {
  readonly from: readonly CrmLeadState[];
  readonly to: (ctx: LeadTransitionContext) => CrmLeadState;
  readonly guard?: (
    from: CrmLeadState,
    ctx: LeadTransitionContext,
  ) => string | null;
}

function hasOutreachPreconditions(ctx: LeadTransitionContext): boolean {
  return (
    Boolean(ctx.recipient?.trim()) &&
    Boolean(ctx.consent) &&
    !ctx.cooldownActive
  );
}

const TRANSITION_RULES: Record<
  Exclude<CrmLeadEvent, "SUPPRESS">,
  TransitionRule
> = {
  INGEST_SIGNAL: { from: ["signal"], to: () => "signal" },
  COMPLETE_RESEARCH: { from: ["signal"], to: () => "researched" },
  QUALIFY: {
    from: ["signal", "researched"],
    to: () => "qualified",
    guard: (_f, ctx) =>
      (ctx.score ?? 0) < 70 ? "QUALIFY requires score >= 70" : null,
  },
  DISQUALIFY: { from: ["signal", "researched"], to: () => "disqualified" },
  REQUALIFY: {
    from: ["disqualified", "researched", "pitch_rejected"],
    to: () => "qualified",
    guard: (_f, ctx) =>
      (ctx.score ?? 0) < 70 ? "REQUALIFY requires score >= 70" : null,
  },
  COMPLETE_PITCH: {
    from: ["qualified", "pitch_rejected", "pitch_drafted"],
    to: () => "pitch_drafted",
    guard: (_f, ctx) =>
      !ctx.hasPitchArtifact || !ctx.pitchApproved
        ? "COMPLETE_PITCH requires approved private pitch artifact"
        : null,
  },
  REJECT_PITCH: {
    from: ["qualified", "pitch_drafted"],
    to: () => "pitch_rejected",
  },
  DRAFT_OUTREACH: {
    from: ["pitch_drafted"],
    to: () => "outreach_drafted",
    guard: (_f, ctx) =>
      hasOutreachPreconditions(ctx)
        ? null
        : "DRAFT_OUTREACH requires verified recipient, consent, and clear cooldown",
  },
  DRAFT_OUTREACH_PLAIN: {
    from: ["qualified"],
    to: () => "outreach_drafted",
    guard: (_f, ctx) =>
      hasOutreachPreconditions(ctx)
        ? null
        : "DRAFT_OUTREACH_PLAIN requires verified recipient, consent, and clear cooldown",
  },
  DRAFT_FOLLOWUP: {
    from: ["contacted"],
    to: () => "outreach_drafted",
    guard: (from, ctx) =>
      canScheduleFollowup({
        state: from,
        followupCount: ctx.followupCount ?? 0,
        suppressed: Boolean(ctx.suppressed),
        consent: Boolean(ctx.consent),
        cooldownActive: Boolean(ctx.cooldownActive),
        recipient: ctx.recipient ?? "",
      })
        ? null
        : "Follow-up blocked by cap, consent, recipient, or cooldown",
  },
  REJECT_DRAFT: {
    from: ["outreach_drafted"],
    to: (ctx) =>
      ctx.hasInitialSent
        ? "contacted"
        : ctx.hasPitchArtifact
          ? "pitch_drafted"
          : "qualified",
  },
  REJECT_FOLLOWUP: { from: ["outreach_drafted"], to: () => "contacted" },
  DISPATCH_START: {
    from: ["outreach_drafted"],
    to: () => "dispatching",
    guard: (_f, ctx) =>
      hasOutreachPreconditions(ctx)
        ? null
        : "DISPATCH_START requires active consent, recipient, and clear cooldown",
  },
  DISPATCH_CONFIRMED: { from: ["dispatching"], to: () => "contacted" },
  DISPATCH_AMBIGUOUS: { from: ["dispatching"], to: () => "dispatch_ambiguous" },
  RECONCILE_SENT: { from: ["dispatch_ambiguous"], to: () => "contacted" },
  RECONCILE_FOLLOWUP_NOT_SENT: {
    from: ["dispatch_ambiguous"],
    to: () => "contacted",
  },
  RECONCILE_NOT_SENT: {
    from: ["dispatch_ambiguous"],
    to: (ctx) =>
      resolveReconcileNotSentState({
        hasInitialSent: Boolean(ctx.hasInitialSent),
        hasPitchArtifact: Boolean(ctx.hasPitchArtifact),
      }),
  },
  LOG_MANUAL_TOUCH: {
    from: ["qualified", "pitch_drafted", "outreach_drafted", "contacted"],
    to: () => "contacted",
  },
  LOG_REPLY: {
    from: ["qualified", "pitch_drafted", "outreach_drafted", "contacted"],
    to: () => "replied",
  },
  BOOK_DEMO: {
    from: ["qualified", "pitch_drafted", "contacted", "replied"],
    to: () => "demo_booked",
  },
  START_TRIAL: {
    from: ["replied", "demo_booked"],
    to: () => "trial_active",
  },
  CONVERT_PAID: {
    from: ["replied", "demo_booked", "trial_active"],
    to: () => "paid",
  },
  MARK_LOST: {
    from: [...CRM_LOST_ELIGIBLE_STATES],
    to: () => "lost",
  },
};

export function transitionLeadState(
  from: CrmLeadState,
  event: CrmLeadEvent,
  ctx: LeadTransitionContext = {},
): LeadTransitionResult {
  if (event === "SUPPRESS") {
    return from === "suppressed"
      ? fail(from, event, "Lead is already suppressed")
      : ok(from, "suppressed", { forceSuppress: true });
  }
  if (from === "suppressed" || ctx.suppressed) {
    return fail(from, event, "Suppressed leads cannot transition");
  }
  const rule = TRANSITION_RULES[event];
  if (!rule.from.includes(from)) {
    return fail(from, event, `${event} not allowed from ${from}`);
  }
  const guardErr = rule.guard?.(from, ctx);
  if (guardErr) return fail(from, event, guardErr);
  return ok(from, rule.to(ctx));
}
