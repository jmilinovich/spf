# GOAL.md — spf

> Give it a number. Render the surface. The press release is the number, made literal.

An agent that opens this file should know three things by the time they finish reading it:

1. **What sentence the user would say in six months if we got this right.** That sentence is the spec.
2. **What state shape the page takes.** Sequential, dashboard, conversation, browse, compare, edit, stream — picked from the menu in `CLAUDE.md`.
3. **Whether the page on screen is closer to that sentence than yesterday.** That's the fitness function.

Working-backwards. The press release writes the prototype, not the other way around. And the press release itself comes from `intake/<case>.md` — don't invent it; extract it.

---

## The press release

**Write this section from `intake/<case>.md`.** Replace the example below with the actual problem and user voice. The example happens to be a Shopify-Tax / merchant-facing case to show the shape — the framework supports any audience.

---

> *"Last year, every time I crossed a new tax threshold in a new state, I lost an entire weekend reading state-by-state PDFs and second-guessing my own filings. This year, Shopify caught the threshold a month before I hit it, walked me through registration in 15 minutes, and now files for me automatically. I got my weekends back."*
>
> — Caleb Benoit, owner, Connect Roasters (Cincinnati, OH)
> — Speaking about Shopify Tax · Threshold Anticipation

---

## State shape

Pick one from the menu in `CLAUDE.md`. Name the choice and a one-sentence justification grounded in the press release. **If unset, stop and pick before any UI work.**

- **Chosen shape:** `Sequential` *(default → midflow → done)*
- **Why this shape:** The example press release describes a one-shot win — the user sets it up once and gets time back. A sequential state machine fits because the user moves from "I don't know" → "I'm doing it" → "it's done." A dashboard would be wrong (no continuous truth to monitor). A conversation would be wrong (no refinement needed).

When to revisit the shape: if rendering surfaces that the press release implies ongoing assistance (dashboard), a back-and-forth (conversation), a long-running operation (stream), or a comparison among options, change the shape *first*, then start `page.tsx` from a clean baseline.

## Fitness function

A press release that no one can score against is decoration. Write **6–10 checks** as binary, observable tests of whether the page earns the press-release sentence. Run them by reading them aloud against `localhost:3000`.

```bash
# How to read the score:
#   1. pnpm dev
#   2. open localhost:3000
#   3. for each check, ask "true or false on the screen?"
#   4. score = (checks passing) / (checks total)
```

**Checks for the example press release above:**

- [ ] **Anchor in under 5 seconds.** A user landing on the first view can name the load-bearing fact (which state, how soon) without reading.
- [ ] **Plain-English paragraph.** The explanation of the user's pain is one paragraph. No bullets. No jargon citations. Written like a smart friend who happens to know.
- [ ] **No info already known is asked twice.** The mid-flow never re-asks for context the system already has.
- [ ] **The user's chosen value-axis is honored.** Every value-claim on screen is in the units the user cares about (in this case, hours / days returned — but for other cases it could be dollars unblocked, errors caught, decisions deferred).
- [ ] **Escape hatch visible.** The mid-flow shows a "go back to the old way" link without making the user hunt for it.
- [ ] **Continuity.** User name, context, and numbers are identical across all states / sections.
- [ ] **The done view earns the sentence.** Read DESIGN.md's smell test against the screen.
- [ ] **No lorem ipsum, no `__PLACEHOLDER__`, no round numbers.** Every string is plausibly observed.

Score: `__ / 8`. **Ship when ≥ 7/8 AND the operator says ship.**

### Writing fitness checks for a *new* press release

Each check should be:

- **Binary** — passes or fails, no degrees
- **Observable** — visible on `localhost:3000`, not measured offline
- **Specific to the press release** — generic UX checks ("the page loads") don't count
- **Independent** — one check failing doesn't auto-fail another
- **About the user's experience**, not about the implementation

Aim for 6–10. Fewer is gaming; more is checklist theater.

### Metric mutability

- [ ] **Locked** — fitness function is the spec; do not modify
- [x] **Split** — page can change freely; the fitness function changes only when the press release changes
- [ ] **Open** — fitness function is itself negotiable mid-build

If you find yourself wanting to relax a check to ship — that's a signal. Either the press release was wrong, or the check was. Surface it. Don't quietly drop the check.

---

## Operating mode

- [ ] **Converge** — agent stops when score hits target
- [ ] **Continuous** — agent keeps iterating until human interrupts
- [x] **Supervised** — agent proposes, operator pulls the trigger on every commit

### Stopping conditions

Stop and report when ANY of:

- Fitness score ≥ 7/8 AND the operator says ship
- The press release has been re-written mid-build (the target moved — re-anchor before more work)
- The state shape has changed mid-build (re-baseline before more work)
- The intake's GAP fields have been filled in (re-extract before more work)
- The operator says "stop"

---

## What the prototype renders

The structure of what's on screen — driven by the chosen state shape.

**For Sequential (this example):**

1. **Default view.** The user lands. The surface tells them, plainly, the load-bearing fact with one paragraph of context.
2. **Mid-flow view.** The user clicked through. The surface shows the ordered actions, the time expected, and the escape hatch.
3. **Done view.** The action is complete. The surface confirms it and shows the press-release sentence made literal.

**If shape were different, this section names the views/sections/sources instead. Examples:**

- **Dashboard:** one rich view — name the 3–5 panels and their hierarchy.
- **Stream:** the progress phases — name the checkpoints and what each shows.
- **Conversation:** the affordances (composer, history, suggested follow-ups, persona) and the initial state.
- **Browse:** the entity (apps, themes, records, people), the filter axes, the result-card schema, the empty state.
- **Compare:** the N options and the comparison rows.
- **Editor:** the things being edited, the silent-save behavior, the surface that confirms the edit landed.

## Who the user is

Be specific. Generic users don't read; named users do.

- **Who:** Independent coffee roaster running an established Shopify store.
- **Stage / scale:** Plus or Advanced tier; in business 3+ years; doing $500K–$3M GMV/yr.
- **Geography:** US-based, multi-state.
- **What they reach for today:** A patchwork of state Department of Revenue websites, a CPA they can't afford to call every threshold, and a spreadsheet that's two months out of date.
- **What they say at 11pm on a Sunday:** *"I'll figure it out next weekend. I have to."* That phrase is the seam the product is trying to remove from their vocabulary.

The shape of this section stays the same for any audience: who, scale, geography, what they reach for today, what they say to themselves.

## Action catalog

Concrete moves to push score up, ordered by leverage.

| Action | Lifts | How |
|---|---|---|
| Rewrite the press release with real specifics from intake | several checks | Generic → specific is the highest-impact change. Pull from `intake/<case>.md`, not imagination. |
| Replace round numbers with observed ones | 2 checks | "$100K" → "$97,840 in PA so far this year." Vary across categories; small variance week-to-week. |
| Add the visible escape link (Sequential / Conversation / Editor) | 1 check | Plain underlined link, `text-zinc-500`. Always lower-left. |
| Move from generic user to a named persona | 1 check | First + last name, scope, geography, tier. Same name across all views. |
| Strip every paragraph to its load-bearing sentence | 1 check | The first view should land in ≤ 5 seconds. Cut adjectives, cut throat-clearing, cut PM voice. |
| Replace any percentage delta with the user's value-axis | 1 check | "5.4 hours back this month" / "$2,475 saved" / "3 errors caught." No arrows. No %s. |

## Constraints

Hard rules. Not suggestions.

1. **No backend.** No `app/api/`, no server actions, no DB. In-component fixtures.
2. **One route.** `app/page.tsx`. Sections, views, panels via in-component state. Never a sibling route.
3. **No design-system npm package** (Polaris, Material, Ant). Mimic the language in Tailwind utilities. See `DESIGN.md`.
4. **No component libraries.** Tailwind only.
5. **No lorem ipsum.** Ever.
6. **No animations.** State transitions are immediate. The surface is a working bench.
7. **No theatre.** No "interview" framing in code, no "case study" framing — the repo reads as a real working project.
8. **No fabricated intake.** Don't invent user details the conversation didn't say. GAP it; ask.

## File map

| File | Role | Editable by agent? |
|---|---|---|
| `INTAKE.md` | Schema for intake | No. Schema-level. |
| `intake/<case>.md` | The actual structured input | Yes — fill GAPs from the operator's words. |
| `GOAL.md` | Press release + state shape + fitness function | Only when the press release or state shape changes. Don't game checks. |
| `CLAUDE.md` | Covenant | No. |
| `DESIGN.md` | Voice + aesthetic + layouts | No, unless the operator says so. |
| `PLAN.md` | Live working log | Yes — append phases, mark completions. |
| `app/page.tsx` | The user-facing surface | Yes. Default editing target. |
| `app/layout.tsx` | Root layout, fonts | Rarely. Only if a layout change is the change. |
| `app/globals.css` | Tailwind import + tokens | Rarely. DESIGN.md governs. |
| `components/` | Local components | Only when `page.tsx` exceeds ~250 lines. |
| `package.json` | Deps + scripts | Only when the operator names a new dep. |

## When to stop — the report

When a stopping condition fires, write this in `PLAN.md` § Completed:

```
Starting score: __ / __
Ending score:   __ / __
State shape:    __
Press release:  <one line — what the user says now>
Changes made:   (commits, in order)
Remaining gaps: (checks still red, one line each)
Next move:      (the one thing a fresh agent should do next)
```

## Stop conditions — when the press release is wrong

If rendering the page reveals that:

- The user's stated pain isn't load-bearing, OR
- The chosen state shape doesn't fit the moment, OR
- A claim in the press release feels unsupportable given what the surface has to do, OR
- The intake is too thin and the press release was reaching

…then update *this file first* with a revised press release and / or state shape (or go back to `intake/<case>.md` and ask the operator to fill a GAP), then update the page to match. The disagreement is the feedback loop — surface it out loud.
