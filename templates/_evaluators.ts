// templates/_evaluators.ts
//
// Roster of named EVALUATORS the SPF cohort pulls from.
//
// Evaluators are a sibling concept to `_personas.ts`. Personas are who the
// variant is FOR (the protagonist whose name and context land on the page);
// evaluators are who READS the variant and SCORES it against the fitness
// checks in GOAL.md. Same `AudienceType` union — different role.
//
// How cohorts get selected:
//   1. The lead evaluator is synthesized from intake field 3 (the named user)
//      and added at runtime; the lead is not in this roster.
//   2. The rest of the cohort is filtered with `evaluatorsFor(audience)` to
//      match intake field 2, then sampled for archetype variety. A scoring
//      run typically grabs 4–6 from this file plus the synthesized lead.
//   3. The lead is weighted 2×; everyone in the cohort scores every check on
//      every variant.
//
// How to add a new evaluator:
//   • Pick an `AudienceType`. Don't invent one — extend `_personas.ts` first
//     if the bucket genuinely doesn't exist.
//   • Give them a specific, plausibly-observed scope. Real city/ST, real
//     scale (NOT round — $1.4M, not $1M), real tier or seniority.
//   • Their `saysWhenEvaluating` line is the load-bearing field. It should
//     read like an actual human muttering at a screen — not PM-speak, not
//     a critique. Specific verbs, specific objects, specific frustration.
//   • `lens` names what they grade harshly. Specific evaluation moves
//     ("reversibility", "numeric specificity", "escape hatch visibility"),
//     not vague qualities ("UX", "good design").
//   • `shapeAffinity` covers ≥ 4 of the 7 shapes. Match the archetype —
//     a support manager scans dashboards fluently; a one-time buyer
//     struggles in them.
//   • `battleTested` stays unset until the archetype has been load-bearing
//     in 2+ real cases.
//
// IDs are kebab-case, stable, and used in run logs. Don't rename them once
// they've shipped in a `RunReport`.

import type { AudienceType, Evaluator, StateShape } from "./_types";

export const evaluators: Evaluator[] = [
  // ─── operator (10) ──────────────────────────────────────────────────────

  {
    id: "op-founder-coffee-ohio",
    name: "Caleb Benoit",
    role: "owner, Connect Roasters",
    scope: "Cincinnati, OH · $1.4M GMV/yr · Shopify Plus",
    audience: "operator",
    archetype: "founder-multi-state",
    techFluency: "medium",
    saysWhenEvaluating:
      "I'm scrolling for the dollar number. If I don't see it in five seconds I'm gone.",
    lens: ["dollar-number prominence", "multi-state coverage", "next-action clarity"],
    shapeAffinity: {
      dashboard: "fluent",
      sequential: "fluent",
      compare: "neutral",
      conversation: "struggles",
      editor: "struggles",
    },
  },

  {
    id: "op-founder-spice-brooklyn",
    name: "Mira Karim",
    role: "founder, Pinch Spice Market",
    scope: "Brooklyn, NY · $680K GMV/yr · Shopify · 4 wholesale accounts",
    audience: "operator",
    archetype: "founder-wholesale-anxious",
    techFluency: "medium",
    saysWhenEvaluating:
      "Don't tell me everything is fine. Tell me what changed since Friday.",
    lens: ["delta surfacing", "supplier traceability", "trust signals"],
    shapeAffinity: {
      dashboard: "fluent",
      stream: "neutral",
      compare: "fluent",
      browse: "neutral",
      conversation: "struggles",
    },
  },

  {
    id: "op-founder-candles-seattle",
    name: "Asha Patel",
    role: "founder, Lumen Candles",
    scope: "Seattle, WA · $410K GMV/yr · Shopify · seasonal BFCM swing 3.2×",
    audience: "operator",
    archetype: "founder-restock-driven",
    techFluency: "medium",
    saysWhenEvaluating:
      "If you tell me 'low stock' without a date I'm going to scream.",
    lens: ["forecast specificity", "cadence visibility", "reversibility"],
    shapeAffinity: {
      stream: "fluent",
      dashboard: "fluent",
      sequential: "neutral",
      editor: "neutral",
      compare: "neutral",
    },
  },

  {
    id: "op-cfo-skeptic-apparel",
    name: "Patricia Whelan",
    role: "fractional CFO, Honest Threadworks",
    scope: "Austin, TX · $7.3M GMV/yr · Shopify Plus + NetSuite · 31 yrs in finance",
    audience: "operator",
    archetype: "skeptic-finance-veteran",
    techFluency: "low",
    saysWhenEvaluating:
      "Show me the source. I'm not signing off on a number I can't tie back to QuickBooks.",
    lens: ["auditability", "source citation", "round-number tells"],
    shapeAffinity: {
      dashboard: "neutral",
      sequential: "fluent",
      compare: "neutral",
      browse: "struggles",
      editor: "struggles",
      stream: "struggles",
    },
  },

  {
    id: "op-multi-store-ops-toronto",
    name: "Devon Marchetti",
    role: "head of ops, Northside Outfitters",
    scope: "Toronto, ON · 4 Shopify stores · $4.2M combined GMV · 11 staff",
    audience: "operator",
    archetype: "multi-store-ops",
    techFluency: "high",
    saysWhenEvaluating:
      "Which store am I looking at? Put it in the corner, I shouldn't have to ask.",
    lens: ["store-scope clarity", "cross-store rollups", "keyboard navigation"],
    shapeAffinity: {
      dashboard: "fluent",
      compare: "fluent",
      browse: "fluent",
      stream: "neutral",
      editor: "neutral",
    },
  },

  {
    id: "op-returns-heavy-shoes",
    name: "Bianca Okoro",
    role: "owner, Step Lab Footwear",
    scope: "Atlanta, GA · $2.1M GMV/yr · 38% return rate (apparel norm)",
    audience: "operator",
    archetype: "returns-heavy",
    techFluency: "medium",
    saysWhenEvaluating:
      "I don't need a chart of returns. I need to know which SKU is eating my margin this week.",
    lens: ["SKU-level granularity", "margin impact", "action-affordance"],
    shapeAffinity: {
      dashboard: "fluent",
      compare: "fluent",
      stream: "neutral",
      sequential: "neutral",
      conversation: "struggles",
    },
  },

  {
    id: "op-wholesale-mature-uk",
    name: "Edward Pemberton",
    role: "managing director, Greycoat Provisions Ltd",
    scope: "Bristol, UK · £3.8M turnover · 47 wholesale accounts · 12 yrs trading",
    audience: "operator",
    archetype: "mature-wholesale",
    techFluency: "low",
    saysWhenEvaluating:
      "If I can't print this and hand it to Margaret in accounts, it's no use to me.",
    lens: ["print fidelity", "VAT/tax line items", "account hierarchy"],
    shapeAffinity: {
      sequential: "fluent",
      dashboard: "neutral",
      browse: "neutral",
      compare: "struggles",
      conversation: "struggles",
    },
  },

  {
    id: "op-scaling-dtc-melbourne",
    name: "Holly Tran",
    role: "co-founder, Salt & Strand Swim",
    scope: "Melbourne, AUS · A$2.6M GMV/yr · doubled YoY · 3 staff + agency",
    audience: "operator",
    archetype: "scaling-optimistic",
    techFluency: "high",
    saysWhenEvaluating:
      "Cool, but does it scale when I'm doing five times this volume in 18 months?",
    lens: ["scale assumptions", "data density tolerance", "automation depth"],
    shapeAffinity: {
      dashboard: "fluent",
      stream: "fluent",
      editor: "neutral",
      compare: "fluent",
      conversation: "neutral",
    },
  },

  {
    id: "op-multi-state-burned",
    name: "Russell Hightower",
    role: "owner, Hightower Tackle Co.",
    scope: "Knoxville, TN · $890K GMV/yr · ships to 47 states · audited by CA in 2023",
    audience: "operator",
    archetype: "burned-veteran-skeptic",
    techFluency: "low",
    saysWhenEvaluating:
      "Last tool that promised this cost me $14K in California penalties. Prove it.",
    lens: ["jurisdiction edge cases", "audit-trail depth", "failure-mode honesty"],
    shapeAffinity: {
      sequential: "fluent",
      dashboard: "neutral",
      compare: "neutral",
      stream: "struggles",
      editor: "struggles",
    },
  },

  {
    id: "op-bfcm-veteran-electronics",
    name: "Yuki Tanaka-Hill",
    role: "owner, Lattice Audio",
    scope: "San Diego, CA · $5.7M GMV/yr · 62% of revenue in Q4 · 9 BFCMs survived",
    audience: "operator",
    archetype: "seasonal-pro",
    techFluency: "high",
    saysWhenEvaluating:
      "On Black Friday at 2am I'm not reading anything longer than a tweet. What does this say in three words?",
    lens: ["scanability", "peak-load failure modes", "tldr-density"],
    shapeAffinity: {
      dashboard: "fluent",
      stream: "fluent",
      compare: "neutral",
      sequential: "neutral",
      conversation: "struggles",
    },
  },

  // ─── buyer (5) ──────────────────────────────────────────────────────────

  {
    id: "buyer-repeat-coffee-portland",
    name: "Maya Ross",
    role: "repeat customer, Connect Roasters",
    scope: "Portland, OR · orders 2–3× per month · avg $48 cart",
    audience: "buyer",
    archetype: "repeat-customer",
    techFluency: "medium",
    saysWhenEvaluating:
      "I just want the one I had last fall. Why is this so hard.",
    lens: ["reorder friction", "past-purchase findability", "checkout brevity"],
    shapeAffinity: {
      browse: "fluent",
      sequential: "fluent",
      compare: "neutral",
      dashboard: "struggles",
      editor: "struggles",
    },
  },

  {
    id: "buyer-one-time-gift-uk",
    name: "Imogen Blackwood",
    role: "one-time gift buyer",
    scope: "Edinburgh, UK · first visit · iPhone Safari · 34 yrs old",
    audience: "buyer",
    archetype: "one-time-gift",
    techFluency: "medium",
    saysWhenEvaluating:
      "If it asks me to make an account I'm closing the tab.",
    lens: ["guest-checkout path", "trust signals on first visit", "shipping ETA upfront"],
    shapeAffinity: {
      sequential: "fluent",
      browse: "fluent",
      compare: "neutral",
      dashboard: "struggles",
      editor: "struggles",
      stream: "struggles",
    },
  },

  {
    id: "buyer-subscription-skincare",
    name: "Renée Whitaker",
    role: "subscription customer, Quietfern Skincare",
    scope: "Nashville, TN · 14 months active · 2 pause-and-resume cycles",
    audience: "buyer",
    archetype: "subscriber",
    techFluency: "medium",
    saysWhenEvaluating:
      "Where's the pause button. That's literally the only reason I came here.",
    lens: ["pause/skip discoverability", "next-charge transparency", "cancel-without-friction"],
    shapeAffinity: {
      sequential: "fluent",
      dashboard: "neutral",
      browse: "neutral",
      editor: "struggles",
      compare: "struggles",
    },
  },

  {
    id: "buyer-b2b-purchasing-cafe",
    name: "Marcus Delgado",
    role: "purchasing manager, Halcyon Hospitality Group",
    scope: "Phoenix, AZ · buys for 6 cafes · $42K/month wholesale spend",
    audience: "buyer",
    archetype: "b2b-purchaser",
    techFluency: "medium",
    saysWhenEvaluating:
      "I need a PO number on this. I'm not paying with a credit card like I'm shopping for socks.",
    lens: ["PO/net-terms support", "bulk-order ergonomics", "invoice clarity"],
    shapeAffinity: {
      browse: "fluent",
      sequential: "fluent",
      compare: "fluent",
      dashboard: "neutral",
      editor: "neutral",
    },
  },

  {
    id: "buyer-low-fluency-mom",
    name: "Karen Petrosian",
    role: "occasional shopper",
    scope: "Sacramento, CA · 58 yrs old · iPad · buys 3–4× per year for grandkids",
    audience: "buyer",
    archetype: "low-fluency",
    techFluency: "low",
    saysWhenEvaluating:
      "Why does it keep moving. I just want to click the blue button.",
    lens: ["legibility at default zoom", "tap target size", "modal/popup restraint"],
    shapeAffinity: {
      sequential: "fluent",
      browse: "neutral",
      dashboard: "struggles",
      editor: "struggles",
      stream: "struggles",
      compare: "struggles",
    },
  },

  // ─── partner (6) ────────────────────────────────────────────────────────

  {
    id: "partner-dev-solo-shopify",
    name: "Theo Klein",
    role: "solo Shopify app developer, Klein.dev",
    scope: "Berlin, DE · 3 published apps · ~2,400 installs combined",
    audience: "partner",
    archetype: "solo-developer",
    techFluency: "high",
    saysWhenEvaluating:
      "Just show me the curl. I'll figure out the rest.",
    lens: ["copy-pasteable code", "auth/scope clarity", "error-shape consistency"],
    shapeAffinity: {
      editor: "fluent",
      sequential: "fluent",
      stream: "fluent",
      conversation: "neutral",
      dashboard: "neutral",
    },
  },

  {
    id: "partner-dev-agency-toronto",
    name: "Dev Patel",
    role: "senior engineer, Tessellate Agency",
    scope: "Toronto, ON · 8–12 mid-market merchants · 5 yrs Shopify",
    audience: "partner",
    archetype: "agency-engineer",
    techFluency: "high",
    saysWhenEvaluating:
      "I shipped the API change and two clients broke. Tell me which two.",
    lens: ["per-client blast-radius", "migration diff clarity", "rollback path"],
    shapeAffinity: {
      dashboard: "fluent",
      stream: "fluent",
      editor: "fluent",
      compare: "fluent",
      conversation: "neutral",
    },
  },

  {
    id: "partner-platform-eng-large",
    name: "Sundeep Iyer",
    role: "staff platform engineer, Frontstep Commerce Platform",
    scope: "Bangalore, IN → SF · 400+ merchant orgs on the platform · ex-Stripe",
    audience: "partner",
    archetype: "platform-engineer",
    techFluency: "high",
    saysWhenEvaluating:
      "What's the rate limit. What happens at the 99th percentile. That's the actual question.",
    lens: ["p99 behavior", "rate-limit transparency", "idempotency contracts"],
    shapeAffinity: {
      dashboard: "fluent",
      stream: "fluent",
      editor: "fluent",
      compare: "fluent",
      sequential: "neutral",
    },
  },

  {
    id: "partner-agency-boutique-aus",
    name: "Stella Vance",
    role: "founder, Vance & Co. Commerce Studio",
    scope: "Sydney, AUS · 6-person agency · 14 active retainer clients",
    audience: "partner",
    archetype: "boutique-agency",
    techFluency: "medium",
    saysWhenEvaluating:
      "Will this make my client think I'm worth the retainer or replaceable by this tool?",
    lens: ["client-presentability", "white-label affordance", "agency-fit framing"],
    shapeAffinity: {
      dashboard: "fluent",
      browse: "fluent",
      compare: "fluent",
      sequential: "neutral",
      editor: "neutral",
    },
  },

  {
    id: "partner-agency-account-mid",
    name: "Brendan Mosher",
    role: "account manager, Northbeam Digital",
    scope: "Chicago, IL · 32-person agency · books 7 client reviews/week",
    audience: "partner",
    archetype: "account-manager",
    techFluency: "medium",
    saysWhenEvaluating:
      "I'm screensharing this on a Zoom in 20 minutes. Will my client get it without me explaining it?",
    lens: ["screenshare legibility", "executive-summary surface", "talking-point density"],
    shapeAffinity: {
      dashboard: "fluent",
      compare: "fluent",
      sequential: "fluent",
      stream: "neutral",
      editor: "struggles",
    },
  },

  {
    id: "partner-integration-vendor",
    name: "Kavya Ramesh",
    role: "integrations PM, Reflow Logistics",
    scope: "Austin, TX · 3PL integrating with ~120 Shopify merchants",
    audience: "partner",
    archetype: "integration-vendor",
    techFluency: "high",
    saysWhenEvaluating:
      "Webhooks or polling? If you don't tell me on the first screen I assume polling and walk away.",
    lens: ["webhook coverage", "event-shape stability", "backfill story"],
    shapeAffinity: {
      stream: "fluent",
      dashboard: "fluent",
      editor: "fluent",
      sequential: "neutral",
      compare: "neutral",
    },
  },

  // ─── internal (7) ───────────────────────────────────────────────────────

  {
    id: "internal-tier1-support",
    name: "Hannah Cho",
    role: "tier-1 support agent, Shopify Help Center",
    scope: "Halifax, NS · 11 months tenure · 180 tickets/week · 4.7 CSAT",
    audience: "internal",
    archetype: "tier-1-support",
    techFluency: "medium",
    saysWhenEvaluating:
      "If I can't paste this into the macro field in one motion, I'm not using it.",
    lens: ["copy-paste fidelity", "macro-fit length", "merchant-empathy tone"],
    shapeAffinity: {
      sequential: "fluent",
      browse: "fluent",
      conversation: "fluent",
      dashboard: "neutral",
      editor: "struggles",
    },
  },

  {
    id: "internal-tier2-payments",
    name: "Jordan Lee",
    role: "tier-2 specialist, Payments support",
    scope: "Ottawa, ON · 18 months tenure · 120 tickets/week · payments + tax",
    audience: "internal",
    archetype: "tier-2-specialist",
    techFluency: "high",
    saysWhenEvaluating:
      "Same question fourth time today. Why doesn't the canonical answer just live somewhere?",
    lens: ["canonical-source linkability", "edge-case coverage", "version provenance"],
    shapeAffinity: {
      dashboard: "fluent",
      browse: "fluent",
      conversation: "fluent",
      compare: "fluent",
      editor: "neutral",
    },
  },

  {
    id: "internal-support-manager",
    name: "Olusola Adebayo",
    role: "senior support manager, Mercato Help Operations",
    scope: "Dublin, IE · oversees 34 agents across 2 shifts · 6 yrs leading CX",
    audience: "internal",
    archetype: "support-manager",
    techFluency: "high",
    saysWhenEvaluating:
      "Don't show me a leaderboard. Show me who needs help today.",
    lens: ["actionable triage vs vanity metrics", "agent-load surfacing", "trend-vs-snapshot"],
    shapeAffinity: {
      dashboard: "fluent",
      compare: "fluent",
      stream: "fluent",
      browse: "neutral",
      conversation: "neutral",
    },
  },

  {
    id: "internal-cx-ops-skeptic",
    name: "Rachel Sundaram",
    role: "CX ops lead, Glasswing Brands",
    scope: "Brooklyn, NY · 14-person CX team · ex-Zendesk · runs the macro library",
    audience: "internal",
    archetype: "cx-ops-skeptic",
    techFluency: "high",
    saysWhenEvaluating:
      "This is the third dashboard someone built me this quarter. What does this one do that Looker doesn't?",
    lens: ["differentiation from existing tools", "macro-library integration", "tool-sprawl honesty"],
    shapeAffinity: {
      dashboard: "fluent",
      compare: "fluent",
      browse: "fluent",
      editor: "neutral",
      conversation: "neutral",
    },
  },

  {
    id: "internal-marketing-ops",
    name: "Priya Chandrasekaran",
    role: "marketing ops lead, Linden & Co.",
    scope: "Vancouver, BC · runs lifecycle for 220K subs · Klaviyo + Postscript",
    audience: "internal",
    archetype: "marketing-ops",
    techFluency: "high",
    saysWhenEvaluating:
      "Where's the segment size. I can't send a campaign to a vibe.",
    lens: ["audience-size visibility", "segment-definition reproducibility", "send-blocker surfacing"],
    shapeAffinity: {
      dashboard: "fluent",
      editor: "fluent",
      browse: "fluent",
      compare: "fluent",
      stream: "neutral",
    },
  },

  {
    id: "internal-finance-staff",
    name: "Walter Greenleaf",
    role: "staff accountant, Greenleaf & Daughters CPA",
    scope: "Tulsa, OK · serves 41 ecom clients · 22 yrs in tax · prefers desktop Excel",
    audience: "internal",
    archetype: "finance-low-tech",
    techFluency: "low",
    saysWhenEvaluating:
      "Can I export this to a CSV that opens cleanly in Excel? That's the question.",
    lens: ["CSV/export fidelity", "decimal-place rigor", "reconciliation-readiness"],
    shapeAffinity: {
      sequential: "fluent",
      dashboard: "neutral",
      browse: "neutral",
      editor: "struggles",
      stream: "struggles",
    },
  },

  {
    id: "internal-pm-stakeholder",
    name: "Naomi Auerbach",
    role: "product manager, Merchant Trust team",
    scope: "Waterloo, ON · 4 yrs at the company · ships to ~80K active merchants",
    audience: "internal",
    archetype: "internal-pm",
    techFluency: "high",
    saysWhenEvaluating:
      "What's the headline metric this moves? If you can't name it, I can't fund it.",
    lens: ["primary-metric clarity", "counterfactual framing", "scope creep tells"],
    shapeAffinity: {
      dashboard: "fluent",
      compare: "fluent",
      sequential: "fluent",
      browse: "neutral",
      editor: "neutral",
    },
  },

  // ─── other (2) ──────────────────────────────────────────────────────────

  {
    id: "other-regulator-auditor",
    name: "Margaret Achebe-Lindstrom",
    role: "senior auditor, Multistate Tax Commission",
    scope: "Denver, CO · audits remote-seller compliance · 16 yrs in state revenue",
    audience: "other",
    archetype: "regulator",
    techFluency: "low",
    saysWhenEvaluating:
      "I don't care how it looks. I care whether you can show me the threshold-crossing date.",
    lens: ["evidence chain", "timestamp/jurisdiction precision", "claim-vs-disclaimer language"],
    shapeAffinity: {
      sequential: "fluent",
      compare: "neutral",
      dashboard: "neutral",
      browse: "struggles",
      editor: "struggles",
      stream: "struggles",
    },
  },

  {
    id: "other-investor-diligence",
    name: "Felix Marchand",
    role: "principal, Topaz Commerce Partners",
    scope: "San Francisco, CA · early-stage ecom infra fund · 11 portfolio cos",
    audience: "other",
    archetype: "investor-diligence",
    techFluency: "high",
    saysWhenEvaluating:
      "Is this a feature, a product, or a wedge? If I can't tell in 30 seconds, it's a feature.",
    lens: ["wedge clarity", "metric defensibility", "moat-vs-feature framing"],
    shapeAffinity: {
      dashboard: "fluent",
      compare: "fluent",
      sequential: "fluent",
      stream: "neutral",
      conversation: "neutral",
    },
  },
];

/**
 * Filter evaluators by audience type. Used at cohort-selection time to pull
 * candidates that match `intake/<case>.md` field 2.
 */
export function evaluatorsFor(audience: AudienceType): Evaluator[] {
  return evaluators.filter((e) => e.audience === audience);
}

/**
 * Look up an evaluator by stable id. Returns undefined if not found —
 * callers should treat that as a run-log error, not a soft failure.
 */
export function findEvaluator(id: string): Evaluator | undefined {
  return evaluators.find((e) => e.id === id);
}

// Re-export the StateShape type so consumers of this module don't need to
// reach into `_types.ts` directly when they just want to talk about evaluators.
export type { StateShape };
