// templates/_personas.ts
//
// Roster of named personas SPF templates pull from. Centralized so that:
//   1. Variants don't re-invent the same persona ten times.
//   2. The factory can compound — usage counts and "what worked for whom"
//      get a single place to live.
//
// Add new personas here when intake/<case>.md needs someone the roster
// doesn't have. Keep the field shape stable; the templates depend on it.

export type AudienceType = "operator" | "buyer" | "partner" | "internal" | "other";

export type Persona = {
  /** Real-feeling first + last name. Not generic ("John Doe"); not random ("X23"). */
  name: string;

  /** What they do, in their own words. e.g., "owner, Connect Roasters". */
  role: string;

  /** Who the surface is for, relative to the operator. */
  audienceType: AudienceType;

  /** Single-line context: "Cincinnati, OH · $1.4M GMV · Shopify Plus". Plausibly observed. */
  context: string;

  /** What they reach for today — the patchwork the surface should replace. */
  reachesFor: string;

  /** The 11pm-on-Sunday quote. The phrase the surface tries to remove. */
  saysToSelf: string;

  /** Unit their value is measured in. Drives the fitness function's framing. */
  valueAxis:
    | "hours returned"
    | "dollars unblocked"
    | "errors avoided"
    | "decisions deferred"
    | "minutes saved per order"
    | "tickets deflected"
    | "trust earned";
};

export const personas: Persona[] = [
  {
    name: "Caleb Benoit",
    role: "owner, Connect Roasters",
    audienceType: "operator",
    context: "Cincinnati, OH · $1.4M GMV/yr · Shopify Plus",
    reachesFor:
      "State Department of Revenue websites, a spreadsheet two months out of date, an occasional CPA call he can't afford to make every threshold",
    saysToSelf: "I'll figure it out next weekend. I have to.",
    valueAxis: "hours returned",
  },
  {
    name: "Mira Karim",
    role: "founder, Pinch Spice Market",
    audienceType: "operator",
    context: "Brooklyn, NY · $680K GMV/yr · Shopify",
    reachesFor:
      "A Whole Foods wholesale spreadsheet, a small-batch QA log, a Notion doc tracking which suppliers she trusts this month",
    saysToSelf: "I just changed a supplier — am I about to lose Whole Foods?",
    valueAxis: "dollars unblocked",
  },
  {
    name: "Asha Patel",
    role: "founder, Lumen Candles",
    audienceType: "operator",
    context: "Seattle, WA · $410K GMV/yr · Shopify",
    reachesFor:
      "A Google Sheet inventory tracker, a Slack thread with Maker Mills (her wax supplier), gut feel for restock cadence",
    saysToSelf: "I'm going to be out of Spruce + Moss again before BFCM.",
    valueAxis: "dollars unblocked",
  },
  {
    name: "Maya Ross",
    role: "repeat customer, Connect Roasters",
    audienceType: "buyer",
    context: "Portland, OR · orders 2-3× per month · spends $40-60 per order",
    reachesFor:
      "Her email inbox for tracking links, screenshots of past orders, a saved Apple Pay shortcut she trusts most",
    saysToSelf: "Where did I see that single-origin from last fall?",
    valueAxis: "minutes saved per order",
  },
  {
    name: "Dev Patel",
    role: "senior engineer, Tessellate Agency",
    audienceType: "partner",
    context: "Toronto, ON · builds Shopify apps for 8-12 mid-market merchants",
    reachesFor:
      "The Shopify Partner Dashboard, three Slack channels with merchant clients, a homegrown CLI for app deploys",
    saysToSelf: "I shipped the API change but I bet two clients break.",
    valueAxis: "errors avoided",
  },
  {
    name: "Jordan Lee",
    role: "tier-2 support agent, Shopify Help Center",
    audienceType: "internal",
    context: "Ottawa, ON · handles ~120 tickets/week · 18 months tenure",
    reachesFor:
      "Three internal wikis, a Slack channel called #payments-help, a saved-replies macro that's been forked five times",
    saysToSelf: "Same question, fourth time today, still no canonical answer.",
    valueAxis: "tickets deflected",
  },
];

export const defaultPersona: Persona = personas[0]!;

/**
 * Look up a persona by name. Returns undefined if not found — callers should
 * fall back to defaultPersona.
 */
export function findPersona(name: string): Persona | undefined {
  return personas.find((p) => p.name === name);
}

/**
 * Filter personas by audience type. Useful when a template wants a specific
 * audience (e.g., a Conversation template defaulting to an operator).
 */
export function personasFor(audience: AudienceType): Persona[] {
  return personas.filter((p) => p.audienceType === audience);
}
