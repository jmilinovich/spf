// templates/_eval_checks.ts
//
// Reusable fitness check templates SPF's evaluator cohort scores variants
// against. Two halves, kept apart on purpose:
//
//   1. REUSABLE_CHECKS — universal semantic checks that apply to every variant
//      regardless of state shape (named-persona consistency, value-axis honored,
//      tone, plausibility of numbers, escape-hatch visibility).
//   2. <SHAPE>_DEFAULTS — shape-specific failure modes a reader would catch
//      (e.g., Sequential's anchor-in-5-seconds, Dashboard's panel hierarchy).
//
// The evaluator runtime merges (REUSABLE_CHECKS ∪ shape defaults ∪ the
// case-specific checks in GOAL.md) before handing the list to each persona.
//
// Relationship to scripts/score.sh: that script owns the cheap, mechanizable
// half of the fitness function (regex for "lorem", route count, `pnpm check`,
// `app/api/` existence, round-thousand grep, empty className). THIS module
// owns the expensive half — semantic checks that need a human-grade reader
// to look at the rendered surface (or the TSX source) and decide. Do not
// duplicate mechanizable checks here; if a check can be a grep, it lives in
// score.sh.
//
// Each CheckTemplate must be:
//   - binary       (pass | fail | unclear, no degrees)
//   - observable   (visible on screen or in source TSX)
//   - specific     (not generic "is the UX good")
//   - independent  (failing one does not auto-fail another)
//   - semantic     (requires a reader, not a regex)
//
// IDs are stable kebab-case and unique across the whole file. They show up
// in run logs and cross-references — don't rename without a migration.

import type { CheckTemplate, StateShape } from "./_types";

export const REUSABLE_CHECKS: CheckTemplate[] = [
  {
    id: "named-persona-consistent",
    shape: "any",
    question:
      "Is the named user's first+last name (and their role/scope) consistent across every view, panel, or step of the surface?",
    passCriterion:
      "The same first+last name appears wherever the user is referenced, with the same role and scope (city, tier, scale). No drift between views — no 'Caleb' in one place and 'the merchant' in another, no role swap mid-flow.",
  },
  {
    id: "numeric-specificity",
    shape: "any",
    question:
      "Are all numeric values on the surface plausibly observed rather than rounded placeholders?",
    passCriterion:
      "Dollars, counts, percentages, and dates look measured: $1,427,840 not $1.4M-rounded; 43,210 not 'about 40K'; 5.4 hours not 'around 5'. Variance is visible across categories; nothing is suspiciously even.",
  },
  {
    id: "value-axis-honored",
    shape: "any",
    question:
      "Is every value claim expressed in the user's stated value-axis units (hours, dollars, errors, decisions, minutes) rather than arbitrary percentages or generic deltas?",
    passCriterion:
      "Headline numbers and savings statements use the units the press release named. No '↑ 12%' or '+24% MoM' where the user actually cares about 'hours back' or 'dollars unblocked'.",
  },
  {
    id: "plain-english-no-pm-throat-clearing",
    shape: "any",
    question:
      "Is the copy in the voice of a smart friend who happens to know — not in PM jargon (leverage, streamline, unlock, surface, empower, robust)?",
    passCriterion:
      "Sentences are concrete and direct. No 'leverage', 'streamline', 'unlock', 'empower', 'robust', 'seamless', 'best-in-class', 'at scale', 'going forward'. The page reads aloud without an apologetic shrug.",
  },
  {
    id: "tone-matches-design-md",
    shape: "any",
    question:
      "Does the typographic, color, and density tone of the rendered surface match what DESIGN.md describes?",
    passCriterion:
      "Type sizes, weights, color choices, spacing, and density on screen are recognizably the aesthetic DESIGN.md names. No off-brand drift (e.g., DESIGN.md calls for restrained zinc grays and the surface uses saturated blues).",
  },
  {
    id: "no-placeholder-content",
    shape: "any",
    question:
      "Reading every visible string, is anything obviously a placeholder a real user wouldn't see — 'lorem ipsum', 'TODO', 'Sample Name', 'Foo Co', '[merchant]', 'XXX'?",
    passCriterion:
      "Every label, headline, body string, and table cell could plausibly ship to the named user. No editorial placeholders, no bracket-tokens, no generic 'Acme Corp' / 'Jane Doe' / 'sample@example.com'.",
  },
  {
    id: "geography-internally-consistent",
    shape: "any",
    question:
      "Are geographic references (city/state, tax jurisdiction, currency, postal format, time zone) internally consistent for the named user?",
    passCriterion:
      "If the user is in Cincinnati, OH, the tax jurisdiction reads OH/PA/etc. (US states), the currency is USD, postal codes are 5-digit, dates read in a US-consistent format. No mid-page jump to GBP, EU VAT, or AU postcodes.",
  },
  {
    id: "escape-hatch-visible-in-multistep",
    shape: "any",
    question:
      "If the surface has more than one view, step, or state, is a 'go back to the old way' or 'cancel / leave' affordance visible without hunting?",
    passCriterion:
      "On any non-initial view, a plain link or button to exit / revert / 'do this the old way' is visible in the layout — not hidden in a menu, not requiring scroll. Single-view surfaces are exempt.",
  },
  {
    id: "no-fabricated-data",
    shape: "any",
    question:
      "Does every concrete data point on screen plausibly exist for the named user, or are some clearly invented to fill space?",
    passCriterion:
      "Counts, line items, dates, and entity names cohere with the user's stage and scale named in intake/<case>.md. Nothing reads as 'we needed a number here so we typed one'.",
  },
  {
    id: "load-bearing-sentence-readable",
    shape: "any",
    question:
      "Can a first-time reader name the single load-bearing fact of the surface without re-reading or scrolling?",
    passCriterion:
      "The press-release sentence (or its load-bearing clause) is recognizably present and visually dominant in the first viewport. No 'where do I look' confusion on first scan.",
  },
];

export const SEQUENTIAL_DEFAULTS: CheckTemplate[] = [
  {
    id: "seq-anchor-under-5-seconds",
    shape: "sequential",
    question:
      "On the default view, can a reader name the load-bearing fact (which thing, how soon, why now) within 5 seconds of landing?",
    passCriterion:
      "One sentence or one numeric chip carries the anchor and sits at the top of the visual hierarchy. No competing headline, no decorative hero swallowing the answer.",
  },
  {
    id: "seq-no-info-asked-twice",
    shape: "sequential",
    question:
      "Across the mid-flow view, does the surface ever ask the user for context the system already showed it knew on the default view?",
    passCriterion:
      "Inputs and confirmations in mid-flow do not re-request the user's name, store, threshold state, or any value already rendered in the default view. Pre-fills are visible.",
  },
  {
    id: "seq-ordered-actions-visible",
    shape: "sequential",
    question:
      "In the mid-flow view, are the ordered actions (the steps the user is about to take) visible with an explicit time-to-complete?",
    passCriterion:
      "Steps render as an ordered list or numbered sequence with a concrete duration estimate ('about 15 minutes' / '3 steps'). Not 'just a few more things'.",
  },
  {
    id: "seq-done-view-earns-the-sentence",
    shape: "sequential",
    question:
      "Does the done view render the press-release sentence literally — i.e., the words a reader of GOAL.md would expect to see after success?",
    passCriterion:
      "The done state shows a concrete result tied 1:1 to the press release ('You got your weekends back — Shopify filed in OH and PA on your behalf'), not a generic 'Success!' / 'You're all set!'.",
  },
  {
    id: "seq-progress-legibility",
    shape: "sequential",
    question:
      "From any non-initial step, can the user tell which step they're on and how many remain without inferring?",
    passCriterion:
      "Step number / total, or a labeled progress indicator, is visible. 'Step 2 of 4' or equivalent. No reliance on the user remembering where they started.",
  },
];

export const DASHBOARD_DEFAULTS: CheckTemplate[] = [
  {
    id: "dash-panel-hierarchy-clear",
    shape: "dashboard",
    question:
      "Is there one load-bearing panel that visibly dominates the others — i.e., the thing the user opens this dashboard FOR?",
    passCriterion:
      "One panel is larger / higher-contrast / earlier in reading order, carrying the answer to 'why did I open this'. Not a uniform grid where every tile competes equally.",
  },
  {
    id: "dash-freshness-visible",
    shape: "dashboard",
    question:
      "For every panel showing live or recent data, is the freshness signal (timestamp, 'updated 2 minutes ago', or stale-warning) visible?",
    passCriterion:
      "Each data-bearing panel carries an unambiguous recency indicator. The user never has to wonder 'is this from today or last week'.",
  },
  {
    id: "dash-what-to-act-on",
    shape: "dashboard",
    question:
      "Within ~10 seconds of landing, can a reader identify what — if anything — needs action right now?",
    passCriterion:
      "Items requiring attention are visually distinct (badge, color, dedicated 'needs action' region). A reader doesn't have to scan every panel to triage.",
  },
  {
    id: "dash-density-appropriate",
    shape: "dashboard",
    question:
      "Is information density appropriate for the user's tech fluency — not so dense it drowns a low-fluency reader, not so sparse it insults a high-fluency one?",
    passCriterion:
      "Density matches the audience named in intake/<case>.md. An operator-of-one isn't shown ops-dashboard density; a power user isn't shown three numbers and a chart.",
  },
  {
    id: "dash-no-sequential-creep",
    shape: "dashboard",
    question:
      "Has the dashboard avoided sliding into a sequential flow — i.e., no multi-step wizard, no required next action that takes over the view?",
    passCriterion:
      "The surface remains a single rich view the user could re-open any Monday and read at a glance. No modal flow, no 'click here to continue' that swallows the screen.",
  },
];

export const STREAM_DEFAULTS: CheckTemplate[] = [
  {
    id: "stream-current-state-legible",
    shape: "stream",
    question:
      "Can a reader, at any moment during the run, name what the system is doing right now?",
    passCriterion:
      "A current-phase label or status line names the active operation in user-meaningful terms ('Verifying PA filings…'), not just a spinner or 'Working…'.",
  },
  {
    id: "stream-completion-estimate-visible",
    shape: "stream",
    question:
      "Is there a visible estimate of how long the run will take or how much remains?",
    passCriterion:
      "A duration estimate, progress fraction (3 of 7), or ETA is shown. Not 'this may take a while' alone.",
  },
  {
    id: "stream-failure-mode-visible",
    shape: "stream",
    question:
      "If a step fails, does the surface render the failure in a way the user can act on — not a swallowed exception or a generic 'error'?",
    passCriterion:
      "Failure states (or a plausible failure shown in fixtures) name what failed, why, and what to try. Recoverable failures show a 'retry' affordance.",
  },
  {
    id: "stream-narrative-density-fits-audience",
    shape: "stream",
    question:
      "Does the log / narrative density match the user — terse for an operator who knows the system, more explanatory for a first-time user?",
    passCriterion:
      "Per-step descriptions match the audience's tech fluency. No raw stack traces for a low-fluency user; no chatty marketing copy for an operator who wants the bare facts.",
  },
  {
    id: "stream-done-state-distinguished",
    shape: "stream",
    question:
      "When the run completes, does the surface visibly mark the difference between 'still running' and 'done', so the user knows it's safe to walk away?",
    passCriterion:
      "The terminal state is visually distinct from the active state (color change, completion icon, summary block) and names the outcome — not just the absence of a spinner.",
  },
];

export const CONVERSATION_DEFAULTS: CheckTemplate[] = [
  {
    id: "conv-first-affordance-discoverable",
    shape: "conversation",
    question:
      "On first arrival, is it obvious what the user can ask or do — without staring at an empty composer?",
    passCriterion:
      "Suggested first prompts, an example query, or a labeled starter is visible in the initial state. The composer is not the only affordance offered.",
  },
  {
    id: "conv-recoverability-after-misstep",
    shape: "conversation",
    question:
      "If the user sends something the system can't handle (or sends the wrong thing), can they recover without restarting the conversation?",
    passCriterion:
      "Edit-last-message, retry, or a graceful 'try rephrasing' path is visible after a failed or off-target turn. No reset-required dead-ends.",
  },
  {
    id: "conv-persona-voice-consistent",
    shape: "conversation",
    question:
      "Across multiple system turns, is the assistant's voice consistent — same register, same hedging level, same vocabulary?",
    passCriterion:
      "Sample assistant turns read as one voice. No drift from terse-and-confident to chatty-and-hedging mid-conversation. No persona swap.",
  },
  {
    id: "conv-followups-visible",
    shape: "conversation",
    question:
      "After an assistant turn, are suggested follow-ups or next moves visible, so the user isn't staring at an empty composer trying to invent one?",
    passCriterion:
      "At least one suggested follow-up (chip, link, or button) is rendered after substantive assistant turns. Generic 'anything else?' doesn't count.",
  },
  {
    id: "conv-history-scannable",
    shape: "conversation",
    question:
      "Is the conversation history visually scannable — can a returning reader trace what was asked and answered without re-reading every turn?",
    passCriterion:
      "User turns and assistant turns are visually distinct (alignment, color, avatar). Long answers have visible structure (headings, lists) rather than walls of prose.",
  },
];

export const BROWSE_DEFAULTS: CheckTemplate[] = [
  {
    id: "browse-filter-axes-meaningful",
    shape: "browse",
    question:
      "Are the filter axes the dimensions a real user of this entity would think along — not arbitrary metadata picked because it was available?",
    passCriterion:
      "Filters map to decisions the named user actually makes (e.g., 'free / paid', 'works with my plan', 'rating') rather than columnar dumps ('created_at', 'author_id').",
  },
  {
    id: "browse-result-card-surfaces-decision",
    shape: "browse",
    question:
      "Does each result card surface the one or two fields the user would use to decide — not a uniform metadata block on every tile?",
    passCriterion:
      "Cards prioritize the decision dimension (price, rating, fit-to-need) in the visual hierarchy. Secondary fields are subordinated. No identical metadata blob repeated on every card.",
  },
  {
    id: "browse-empty-state-real",
    shape: "browse",
    question:
      "If a filter combination yields zero results, does the empty state offer a real next move — not just 'no results found'?",
    passCriterion:
      "Empty states suggest a filter to relax, an adjacent category to try, or a way to be notified. They name what was searched, not just that nothing matched.",
  },
  {
    id: "browse-sort-default-sensible",
    shape: "browse",
    question:
      "Is the default sort order the one a first-time user would expect — relevance, rating, recency — rather than an arbitrary database order?",
    passCriterion:
      "The default ordering is labeled (e.g., 'Sorted by: most relevant') and matches what the audience would expect for this entity type.",
  },
  {
    id: "browse-current-filters-visible",
    shape: "browse",
    question:
      "Can the user see at a glance which filters are currently active, and remove any one of them in one click?",
    passCriterion:
      "Active filters render as chips or labeled tokens with a clear remove affordance. The user is never uncertain what is filtering the current result set.",
  },
];

export const COMPARE_DEFAULTS: CheckTemplate[] = [
  {
    id: "compare-differences-visible-at-a-glance",
    shape: "compare",
    question:
      "When the surface renders N options side by side, can a reader see at a glance where the options actually differ?",
    passCriterion:
      "Differences are visually emphasized (bold, color, dedicated 'difference' column or row). Rows that are identical across options are de-emphasized or collapsed. No needle-in-a-haystack scanning of identical cells.",
  },
  {
    id: "compare-recommendation-earned",
    shape: "compare",
    question:
      "If the surface recommends one option, does the recommendation read as earned — backed by criteria visible on the comparison itself — rather than asserted?",
    passCriterion:
      "A recommended option is marked, and the criteria that earned the mark are visible on the surface (e.g., 'best for your scale because X, Y, Z'). Not a star on a tile with no rationale.",
  },
  {
    id: "compare-value-axis-consistent",
    shape: "compare",
    question:
      "Across all N options, is each comparison row expressed in the same unit / scale, so values are actually comparable?",
    passCriterion:
      "Prices share a currency and period; durations share a unit; ratings share a scale. No '$50/mo' next to '$600/yr', no '4.5 stars' next to '92%'.",
  },
  {
    id: "compare-cons-visible",
    shape: "compare",
    question:
      "For each option, are downsides / limitations / trade-offs visible — not just the upsides?",
    passCriterion:
      "Each option carries at least one con, limitation, or explicit trade-off in the same visual register as its pros. No marketing-deck symmetry where every option only has wins.",
  },
  {
    id: "compare-row-count-bounded",
    shape: "compare",
    question:
      "Is the number of comparison rows bounded to dimensions that would actually move the user's decision?",
    passCriterion:
      "Rows reflect decision-driving dimensions, not exhaustive feature dumps. No 40-row checklist where 35 rows are 'yes' across every option.",
  },
];

export const EDITOR_DEFAULTS: CheckTemplate[] = [
  {
    id: "editor-save-state-legible",
    shape: "editor",
    question:
      "At any moment, can the user tell whether their changes are saved, pending, or unsaved?",
    passCriterion:
      "A save indicator (timestamp, 'saved', 'saving…', or 'unsaved changes') is visible near the edited surface. No silent ambiguity about whether the work persists.",
  },
  {
    id: "editor-undo-discoverable",
    shape: "editor",
    question:
      "Is an undo / revert affordance discoverable without keyboard shortcut knowledge?",
    passCriterion:
      "An undo, revert, or 'restore previous' control is visible in the editor chrome or as a recent-change toast. The user doesn't have to know Cmd-Z to take back a misstep.",
  },
  {
    id: "editor-preview-or-live-effect-visible",
    shape: "editor",
    question:
      "When the user changes something, is the effect of the change visible — either inline (live) or via a clearly labeled preview?",
    passCriterion:
      "Edits update the visible surface or a labeled preview pane in a way the user can directly observe. No 'click save and reload to see your change'.",
  },
  {
    id: "editor-revert-to-safe-baseline",
    shape: "editor",
    question:
      "Can the user return to a known-good baseline (the original, the last published version, the default) in one obvious move?",
    passCriterion:
      "A 'revert to default', 'discard changes', or 'restore last published' control is visible. Recovery from a bad edit doesn't require manual undo step-by-step.",
  },
  {
    id: "editor-destructive-actions-guarded",
    shape: "editor",
    question:
      "Are destructive actions (delete, reset, publish-over) visibly differentiated from routine edits — color, confirmation, or position?",
    passCriterion:
      "Destructive controls are not adjacent to and visually indistinguishable from routine save / edit controls. They carry a color, label, or confirmation that signals the weight of the action.",
  },
];

/** Returns REUSABLE_CHECKS concatenated with the shape's defaults. */
export function defaultChecksForShape(shape: StateShape): CheckTemplate[] {
  switch (shape) {
    case "sequential":
      return [...REUSABLE_CHECKS, ...SEQUENTIAL_DEFAULTS];
    case "dashboard":
      return [...REUSABLE_CHECKS, ...DASHBOARD_DEFAULTS];
    case "stream":
      return [...REUSABLE_CHECKS, ...STREAM_DEFAULTS];
    case "conversation":
      return [...REUSABLE_CHECKS, ...CONVERSATION_DEFAULTS];
    case "browse":
      return [...REUSABLE_CHECKS, ...BROWSE_DEFAULTS];
    case "compare":
      return [...REUSABLE_CHECKS, ...COMPARE_DEFAULTS];
    case "editor":
      return [...REUSABLE_CHECKS, ...EDITOR_DEFAULTS];
  }
}
