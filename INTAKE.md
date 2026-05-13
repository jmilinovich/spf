# INTAKE.md — schema

> The structured input SPF consumes to produce a `GOAL.md`. An intake captures what a problem-scoping conversation surfaced — verbatim where possible, inferred when justified, GAP'd when missing.
>
> One intake per case, written to `intake/<slug>.md`. The slug is short, lowercase, kebab-cased — *"tax-threshold-anticipation,"* *"agent-trust-controls,"* *"weekly-coach."*

## Why this file exists

The factory's promise is *press release first, page second*. The press release has to come from somewhere — a Part-A conversation, a customer interview, a colleague's verbal pitch, a Slack thread, a recorded transcript. Those raw inputs aren't structured; an agent reading them has to know what to extract.

`INTAKE.md` is that contract. It tells a future agent (parsing the conversation) exactly which fields the factory needs, what confidence to attach, and how to surface gaps.

The intake is upstream of the press release. Don't write `GOAL.md` from imagination; write it from `intake/<case>.md`.

## Confidence tags

Every extracted field carries one tag:

- **VERIFIED** — the operator (or a participant in the conversation) said this verbatim. The intake quotes them. The exact words land in `intake/<case>.md` as `> "…"` blockquotes.
- **INFERRED** — the field follows from what was said via a one-sentence reasoning chain. The chain is stated explicitly in the intake.
- **GAP** — the field wasn't covered. The intake says so, names what's missing, and waits for the operator to fill it before the factory kicks off.

GAP fields block `GOAL.md` from being written. If you find yourself wanting to fabricate, mark it GAP and ask.

## Required fields (must have to kick off)

### 1. The problem statement (verbatim from the case-giver)

The literal sentence(s) the person who named the problem said. If the operator paraphrased Crawford's prompt, capture both — Crawford's verbatim and the operator's paraphrase.

Tagged `VERIFIED`. No paraphrase-as-VERIFIED.

### 2. Audience type

Who is the surface FOR?

One of: `operator` (the person running a business, store, team) · `buyer` (the customer of the operator) · `partner` (developer, agency, vendor in the ecosystem) · `internal` (someone on the operator's own team) · `other` (name it).

Tagged `VERIFIED` if stated, `INFERRED` if reasoned from the problem statement (with chain), `GAP` otherwise.

### 3. The named user — who specifically

A specific named persona, not a category. First + last name, role, scope, geography, tier-or-equivalent.

If the conversation only named a category ("a merchant," "a developer"), tag the type-level fact as `VERIFIED` but mark the specific persona as `GAP` and offer 1–2 plausible draws from `templates/_personas.ts` as candidates.

### 4. Pain in user voice (quantified)

What hurts, in the user's own words, with a quantified detail. The format:
> *"I lose [N hours/days/dollars/decisions] every [cadence] doing [thing]."*

If the operator didn't quantify, tag as `INFERRED` (reasoned from scale and behavior) or `GAP`.

### 5. Six-month outcome (the press release sentence)

What the user would say in six months if it worked. This is the **press release seed** — the rest of `GOAL.md` flows from it.

Format:
> *"I used to [pain]. Now [system] does [thing]. I got [value-axis quantum] back."*

Always at least `INFERRED` — the conversation rarely produces a press release verbatim. The inference chain is: pain → solution shape → outcome.

### 6. Value axis

The unit the user measures success in. **Time** (hours/days/weeks returned). **Money** (dollars saved / unblocked / earned). **Errors** (mistakes caught / avoided). **Decisions** (calls deferred or made faster). **Trust** (audit-readiness, compliance posture). **Reach** (eyeballs, orders, GMV). Or name a new one.

The fitness function will be expressed in this axis. Don't pick "time" if the conversation never talked about time. Don't pick "money" if the user's value isn't denominated in dollars.

### 7. Domain context

What kind of system / product / surface this lives inside. The Shopify admin? An IDE? A field-engineer mobile app? An internal company tool? A consumer app? One sentence.

Tagged `VERIFIED` if stated, `INFERRED` otherwise. `GAP` is rare here — usually contextually obvious.

## Useful fields (improve quality but not blocking)

### 8. Numbers — load-bearing facts

Specific quantities mentioned in the conversation. Threshold dollar amounts, error rates, headcounts, time-to-event, anything the user said with a number attached. Each tagged `VERIFIED` with the verbatim quote.

The fitness function uses these to score "real numbers, not round numbers."

### 9. Stage / scale / tier

Is this an early-stage / scaling / mature operation? What plan tier or equivalent? Headcount or volume range?

### 10. Existing tools — what they reach for today

The current patchwork the user works around. Spreadsheets, point solutions, manual processes, third-party services. Each named tool with one phrase of context.

### 11. Geography / regulatory / compliance edges

Where they operate. What rules apply. What audits they fear. What jurisdictions matter.

### 12. Named stakeholders

People in the user's orbit named in the conversation. Their CPA, their wholesale rep, their compliance officer, the partner team they integrate with. With relationship.

### 13. Failure modes the case-giver expects

What Crawford (or whoever set the problem) named as the hard parts. *"Most candidates skip the compliance edge."* *"Watch out for the multi-currency case."* Verbatim if quoted, inferred if implied.

### 14. Constraints — what's explicitly out of scope

Things the case-giver said to NOT solve. *"Don't try to solve onboarding here — just the threshold piece."* Verbatim is required for these; don't infer constraints.

## Anti-fields — do not extract

These belong elsewhere:

- The operator's own verbatim responses (those are Claude-of-the-moment thinking; not durable to a future build).
- Filler / rapport / small talk.
- The case-giver's biographical details (those live in the forensic dossier, not the intake).
- Speculation about what the case-giver might have meant. Mark `GAP` instead.
- Anything not grounded in the conversation. *Imagination is not intake.*

## The intake template

When writing `intake/<slug>.md`, use this skeleton:

```markdown
# Intake — <case slug>

> Source: <transcript path / conversation date / "live operator dump">
> Captured by: <name or "self"> on <date>

## 1. Problem statement
**Case-giver:** <name or role>
> "<verbatim sentence>"
[VERIFIED — <source>]

## 2. Audience type
`operator | buyer | partner | internal | other`
[VERIFIED | INFERRED — <reason> | GAP — <what's missing>]

## 3. The named user
- Name: <First Last>
- Role: <e.g., "owner, Connect Roasters">
- Scope: <city, ST · scale · tier>
- Reaches for today: <one line>
[VERIFIED | INFERRED | GAP]

## 4. Pain in user voice
> "<verbatim quote or close paraphrase>"
Quantum: <N hours/dollars/etc per cadence>
[VERIFIED | INFERRED | GAP]

## 5. Six-month outcome
> "<the press release seed sentence>"
[INFERRED — reasoning chain: pain → solution shape → outcome | VERIFIED if quoted | GAP]

## 6. Value axis
<time | money | errors | decisions | trust | reach | other:____>
[VERIFIED | INFERRED — reason | GAP]

## 7. Domain context
<one sentence: what kind of system this lives inside>
[VERIFIED | INFERRED]

## 8. Numbers (load-bearing)
- <fact 1> — [VERIFIED — verbatim quote]
- <fact 2> — [INFERRED — chain]

## 9. Stage / scale
<one line>
[VERIFIED | INFERRED | GAP]

## 10. Existing tools
- <tool> — <context>

## 11. Geography / regulatory edges
<one line or GAP>

## 12. Named stakeholders
- <name> — <relationship>

## 13. Failure modes the case-giver named
- <verbatim or inferred>

## 14. Constraints (explicit cuts)
- <verbatim only>

## Open GAPs (block GOAL.md write)
- <field>: <what's missing, and the question to ask>
- <field>: <…>
```

## How SPF consumes the intake

1. **Read `INTAKE.md`** (this file — the schema).
2. **Read `intake/<case>.md`** (the actual extracted input).
3. **Audit the GAPs.** If any required field is GAP, surface it to the operator with the specific question. **Do not proceed until required fields are filled.**
4. **Translate intake → `GOAL.md`:**
   - Press release block ← fields 1, 3, 4, 5
   - State shape ← inferred from the shape of field 5 ("I open this every Monday" → Dashboard, "I set it up once" → Sequential, etc.)
   - Fitness checks (6–10) ← grounded in field 6 (value axis) and field 8 (numbers)
   - "Who the user is" section ← fields 3, 9, 10
   - Action catalog ← inferred from fields 13–14
5. **Kick off the runtime loop** (P1 → P_final in `PLAN.md`).

## Example — a Shopify Tax case

A worked example lives at `intake/example-tax-threshold.md` (ships with the repo). It corresponds to the example press release currently in `GOAL.md`. Compare them side-by-side to see the intake → press-release translation in action.

(The example is illustrative. Real intakes go in `intake/<your-case-slug>.md`.)
