# `_eval_prompts/` — shape-specific evaluation scaffolds

These seven `.txt` files are slot-substitution prompt templates used by the SPF cohort runtime
to evaluate rendered variants. The runtime picks the scaffold matching `GOAL.md`'s state shape,
substitutes persona + press-release + checks + variant source into the slots, and calls Claude.
The model returns strict JSON per the output contract; the runtime parses it into
`EvaluatorJudgment` (see `templates/_types.ts`).

The right way to evaluate a UI differs by state shape. A Sequential variant lives or dies on
its anchor-in-5s and its done-state earning the press release. A Dashboard lives or dies on
panel hierarchy and freshness. A Stream lives or dies on checkpoint legibility. The shape-
guidance section in each scaffold is what makes the evaluator pay attention to the right
dimensions for that shape.

## Slot vocabulary

Every scaffold uses the same slot names, double-brace syntax. The runtime substitutes:

- `{{persona.name}}` — string
- `{{persona.role}}` — string
- `{{persona.scope}}` — string
- `{{persona.archetype}}` — string (may be empty)
- `{{persona.techFluency}}` — "low" | "medium" | "high"
- `{{persona.saysWhenEvaluating}}` — string
- `{{persona.lens}}` — comma-joined string (e.g., "trust signals, reversibility")
- `{{press_release}}` — the verbatim user-voice quote from `GOAL.md` (multi-line)
- `{{checks}}` — preformatted numbered list of the case's checks. Each item formatted as:
  `[checkId] question — pass criterion: passCriterion`
- `{{variant_slug}}` — string
- `{{variant_source}}` — the raw TSX source of `app/<slug>/page.tsx`. The evaluator reads
  source (not rendered HTML) because the copy that matters lives in the source.

## Output contract

The closing block of every scaffold is byte-identical: strict JSON only, no markdown, no
preamble. The schema is `{ checks: [{checkId, status, evidence}], concerns: [string] }`.
Concerns are in the persona's voice — not a generic critique summary.

## Adding a scaffold for a new state shape

If you add a shape to the menu, three other files have to grow with it:

1. Extend the `StateShape` union in `templates/_types.ts`.
2. Add the new shape's row to the state-shape table in `CLAUDE.md`.
3. Add the shape's check templates to `templates/_eval_checks.ts` (forthcoming).
4. Write a new scaffold in this directory. Use any existing `.txt` as a structural template —
   keep the persona block, press-release block, checks block, variant block, and output contract
   identical. Only the shape-specific guidance section (15–25 lines) changes.

## Manually testing a scaffold

Once `scripts/evaluate.ts` exists, the single-evaluator + single-variant invocation will look
roughly like:

```bash
pnpm tsx scripts/evaluate.ts \
  --shape sequential \
  --evaluator caleb-benoit \
  --variant gen0-default \
  --case <case-slug>
```

That prints the rendered prompt (slots substituted) to stdout and the Claude response JSON to
stderr. Inspect both before trusting a full cohort run.
