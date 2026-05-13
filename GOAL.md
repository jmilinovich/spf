# GOAL.md — merchant-prototype

> Give it a number. Render the surface. The press release is the number, made literal.

The agent that opens this file should know two things by the time they finish reading it:

1. **What sentence the merchant would say in six months if we got this right.** That sentence is the spec.
2. **Whether the page on screen is closer to that sentence than yesterday.** That's the fitness function.

Working-backwards. The press release writes the prototype, not the other way around.

---

## The press release

**Write this section before touching `app/page.tsx`.** Replace the example below with the actual problem and merchant voice. The example is here to show the shape, not the substance.

---

> *"Last year, every time I crossed a new tax threshold in a new state, I lost an entire weekend reading state-by-state PDFs and second-guessing my own filings. This year, Shopify caught the threshold a month before I hit it, walked me through registration in 15 minutes, and now files for me automatically. I got my weekends back. I shipped two new SKUs in October instead of researching Pennsylvania sales tax."*
>
> — Caleb Benoit, owner, Connect Roasters (Cincinnati, OH)
> — Speaking about Shopify Tax · Threshold Anticipation

---

## Fitness function

A press release that no one can score against is decoration. The page is closer to the sentence above when *more of these checks pass*. Score is a count of `[x]` over `[ ]`.

```bash
# Run this to read the score (manual; no auto-checker):
#   1. pnpm dev
#   2. open localhost:3000
#   3. read this list aloud against the screen — count the green checks
```

- [ ] **Anchor moment under 5 seconds.** A merchant lands on the default state and within 5 seconds can name *which* state is the immediate concern and *how soon* they'll hit it. No reading required, just looking.
- [ ] **Plain-English paragraph.** The explanation of the merchant's pain is one paragraph. No bullets. No statute citations. Written like a smart friend who happens to know.
- [ ] **No info Shopify already has is asked twice.** The mid-flow state never re-asks the merchant for their store name, address, tier, jurisdiction, or anything Shopify has on file.
- [ ] **Time, not deltas.** Every value-claim on screen is in hours / days / minutes returned. No "↑ 12%" arrows. No abstract "efficiency."
- [ ] **Escape hatch is visible.** The mid-flow state shows a "go back to the old way" link without making the merchant hunt for it.
- [ ] **Continuity.** The merchant's name, store, and numbers are the same across default → mid-flow → done.
- [ ] **The done state makes you feel something.** Read DESIGN.md's smell test. Would a coffee roaster at 11pm trust this screen?
- [ ] **No lorem ipsum, no `__PLACEHOLDER__`, no round numbers.** Every string on screen is plausibly observed.

Score: `__ / 8`. **Press release ships when `>= 7/8`. Anything below 7 means the page isn't earning the sentence yet.**

### Metric mutability

- [ ] **Locked** — fitness function is the spec; do not modify
- [x] **Split** — page can change freely; the fitness function changes only when the press release changes
- [ ] **Open** — fitness function is itself negotiable mid-build

If you find yourself wanting to relax a check to ship, that's a signal — either the press release was wrong, or the check was. Surface it. Don't quietly drop the check.

---

## Operating mode

- [ ] **Converge** — agent stops when score hits target
- [ ] **Continuous** — agent keeps iterating until human interrupts
- [x] **Supervised** — agent proposes, operator pulls the trigger on every commit

The operator drives commit cadence. The agent does not auto-iterate.

### Stopping conditions

Stop and report when ANY of:

- Fitness score `>= 7/8` AND the operator says ship
- The press release in this file has been re-written mid-build (the target moved — re-anchor before more work)
- The operator says "stop"

---

## What the prototype renders

The page renders the moment the press release is about. Three states, modeled in-component in `app/page.tsx`:

1. **Default state.** The merchant lands. The surface tells them, plainly, the load-bearing fact (days until threshold, hours lost last month, whatever the press release named) with one paragraph in plain English.
2. **Mid-flow state.** The merchant clicked through. The surface shows the ordered steps Shopify will take, what the merchant has to do, the expected time. Escape hatch is visible.
3. **Done state.** The action is complete. The surface confirms it and shows the *hours returned* — the press-release sentence made literal. A small inline visual of the last 4 weeks, plausibly varied.

## Who the merchant is

Be specific. Generic merchants don't read; named merchants do.

- **Who:** Independent coffee roaster running an established Shopify store, growing into new states.
- **Stage:** Plus or Advanced tier; in business 3+ years; doing $500K–$3M GMV/yr.
- **Geography:** US-based, multi-state. Pennsylvania threshold is the *immediate* trigger; he has 4–6 other states approaching.
- **What he reaches for today:** A patchwork of state Department of Revenue websites, a CPA he can't afford to call for every threshold, and a spreadsheet that's two months out of date.
- **What he says at 11pm on a Sunday:** *"I'll figure it out next weekend. I have to."* That phrase is the seam the product is trying to remove from his vocabulary.

## Action catalog

Concrete moves the agent can take to push score up. One row per move, ordered by leverage.

| Action | Lifts | How |
|---|---|---|
| Rewrite this file's press release | 4 checks | The fitness function only earns the right to exist when the press release is real. Generic → specific is the highest-impact change. |
| Replace round numbers with observed ones | 2 checks | "$100K" → "$97,840 in PA so far this year." Vary across states; small variance week-to-week. |
| Add the visible escape link to mid-flow | 1 check | `<a>` styled as `EscapeLink` per DESIGN.md. *"Go back to the manual process →"*. |
| Move from generic merchant name to a real persona | 1 check | "Connect Roasters · Caleb Benoit · Cincinnati, OH" appears in all three states. Continuity is the realism check. |
| Replace any "↑ N%" with hours-returned framing | 1 check | "5.4 hours back this month." No arrows. No percentages. |
| Strip every paragraph to its load-bearing sentence | 1 check | The default state should land in ≤ 5 seconds. Cut adjectives, cut throat-clearing, cut PM voice. |

## Constraints

Hard rules. Not suggestions.

1. **No backend.** No `app/api/`, no server actions, no DB. Data is in-component fixtures.
2. **One route.** `app/page.tsx`. States in-component via `useState`. Don't add `/registration` or `/done` routes.
3. **No npm Polaris.** Mimic Polaris-flavored typography and spacing in Tailwind utilities. See `DESIGN.md`.
4. **No component libraries.** Tailwind only. No shadcn/ui, no radix, no headless-ui, no daisy.
5. **No lorem ipsum.** Ever. See fitness check #8.
6. **No animations.** State transitions are immediate. The surface is a working bench, not a marketing site.
7. **No theatre.** No "interview" framing in code, no Crawford references, no "case study" — the repo reads as a real working project.

## File map

| File | Role | Editable by agent? |
|---|---|---|
| `GOAL.md` | This file. Press release + fitness function. | Only when the press release changes. Don't game the score by editing checks. |
| `CLAUDE.md` | Covenant. House rules. | No. |
| `DESIGN.md` | Voice + aesthetic. | No, unless the operator says so. |
| `PLAN.md` | Live working log. | Yes — append steps as work progresses; mark completion. |
| `app/page.tsx` | The merchant-facing surface. | Yes. Default editing target. |
| `app/layout.tsx` | Root layout. Fonts, chrome. | Rarely. Only if a layout change is the change. |
| `app/globals.css` | Tailwind import + tokens. | Rarely. DESIGN.md governs. |
| `components/` | Local components. | Only when `page.tsx` exceeds ~250 lines. |
| `package.json` | Deps + scripts. | Only when the operator names a new dep. |

## When to stop — the report

When a stopping condition fires, write this report in PLAN.md's "Completed" section:

```
Starting score: __ / 8
Ending score:   __ / 8
Press release:  <one line — what the merchant says now>
Changes made:   (commits, in order)
Remaining gaps: (checks still red, with one line each)
Next move:      (what you'd do with another 10 minutes — one item)
```

The report is the artifact. The page is the receipt.

---

## Stop conditions — when the press release is wrong

If rendering the three states reveals that:

- The merchant's stated pain isn't load-bearing, OR
- The proposed solution doesn't actually let them say the sentence, OR
- A claim in the press release ("15 minutes," "automatic filing") feels unsupportable given what the surface has to do

…then update this file *first* with a revised press release, then update the page to match. The disagreement is the feedback loop — surface it out loud, don't quietly bend the page toward what the operator might have meant.
