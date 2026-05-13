// templates/_types.ts
//
// Shared types for the SPF evaluator cohort.
//
// The evaluator side of the factory is a sibling of `_personas.ts`. Where
// personas are who the variant is FOR (protagonists in the rendered surface),
// evaluators are who READS the variant and scores it against fitness checks.
// The two share `AudienceType` because intake/<case>.md's audience-type
// field drives both protagonist selection AND cohort selection.

import type { AudienceType } from "./_personas";

export type { AudienceType };

export type StateShape =
  | "sequential"
  | "dashboard"
  | "stream"
  | "conversation"
  | "browse"
  | "compare"
  | "editor";

export type TechFluency = "low" | "medium" | "high";

export type CheckStatus = "pass" | "fail" | "unclear";

export interface Evaluator {
  /** Stable kebab-case ID. Used in run logs and cross-references. */
  id: string;

  /** First Last. Slots into prompts and reports. */
  name: string;

  /** Role + organization, e.g., "owner, Connect Roasters". */
  role: string;

  /** "City, ST · scale · tier" — concrete, plausibly observed. */
  scope: string;

  /** Mapped from INTAKE.md field 2. */
  audience: AudienceType;

  /** Sub-label inside audience — e.g., "founder" / "multi-store" / "skeptic". */
  archetype?: string;

  /** Low → drowns in dashboards; high → scans them at a glance. */
  techFluency: TechFluency;

  /** The under-breath line they mutter when reading a UI. Vivid, specific, judgmental. */
  saysWhenEvaluating: string;

  /** 2–3 dimensions they grade harshly. e.g., ["trust signals","reversibility"]. */
  lens: string[];

  /** Which state shapes they read fluently vs struggle with. */
  shapeAffinity: Partial<Record<StateShape, "fluent" | "neutral" | "struggles">>;

  /** Earned after this archetype has been load-bearing in 2+ real cases. */
  battleTested?: boolean;
}

export interface CheckTemplate {
  /** Stable kebab-case ID. */
  id: string;

  /** Which shape this check applies to, or 'any' if universal. */
  shape: StateShape | "any";

  /** Binary question evaluated as pass | fail | unclear at runtime. */
  question: string;

  /** What the evaluator should look for on the page to call this pass. */
  passCriterion: string;
}

export interface CheckJudgment {
  checkId: string;
  status: CheckStatus;
  /** Short quote from the variant source supporting the status. */
  evidence: string;
}

export interface EvaluatorJudgment {
  evaluatorId: string;
  variantSlug: string;
  checks: CheckJudgment[];
  /** 1–3 concerns the persona would raise out loud, in their voice. */
  concerns: string[];
}

export interface VariantScore {
  slug: string;
  /** Mean pass-rate across all evaluators (lead included, equal weight). [0,1]. */
  equalWeighted: number;
  /** (lead × 2 + sum(others)) / (n + 1). [0,1]. */
  leadWeighted: number;
  /** |equalWeighted − leadWeighted|. Flag in reports when > 0.15. */
  divergence: number;
  /** Top clustered concerns across the cohort, with raw count. */
  clusteredConcerns: { phrase: string; count: number }[];
}

export interface RunReport {
  /** ISO-8601 UTC timestamp the run started. */
  ts: string;
  shape: StateShape;
  /** Absolute path to intake/<case>.md used for this run. */
  casePath: string;
  /** Absolute path to GOAL.md used for this run. */
  goalPath: string;
  /** IDs of all evaluators in the cohort (lead first). */
  cohortIds: string[];
  /** Name of the lead evaluator (synthesized from intake's named user). */
  leadName: string;
  /** Per-variant rank/scores, ordered by leadWeighted desc. */
  variants: VariantScore[];
  /** Raw judgments — every (evaluator × variant) call result. */
  judgments: EvaluatorJudgment[];
}
