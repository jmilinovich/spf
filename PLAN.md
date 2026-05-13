# PLAN.md — merchant-prototype

> An executable specification, not a document. If you have to ask *"where does this go?"*, the plan failed.
>
> Completed work is noise. Keep this file forward-looking. History belongs in `git log` and the collapsed "What was built" summary at the bottom.

## Current state

**Repo state:** Spec quartet in place. `app/page.tsx` is a holding page that points at `GOAL.md`. `pnpm dev` boots in ~250ms; HTTP 200 on `/`. TypeScript clean (`pnpm check`).

**Fitness score:** `0 / 8` (no real press release yet).

**Module inventory:**
- `app/page.tsx` — single-page surface, currently a holding page. *Editable.*
- `app/layout.tsx` — root layout, Inter font, light theme. *Stable.*
- `app/globals.css` — Tailwind v4 import + minimal tokens. *Stable.*
- `GOAL.md` — press release + fitness function. **Has placeholder example — replace before any UI work.**
- `DESIGN.md` — voice + aesthetic. *Stable.*

**Next move:** Phase 1 — Rewrite the press release.

---

## Dependency DAG

```
[P1: Rewrite press release in GOAL.md]
            ↓
[P2: Default state]
            ↓
[P3: Mid-flow state]
            ↓
[P4: Done state with hours-returned visual]
            ↓
[P5: Run fitness function aloud, report]
```

Nothing parallel — the prototype is small enough that sequencing is the right shape. If the page exceeds ~250 lines and `components/` opens up, parallelization becomes available; until then, single-track.

---

## Phases

### [ ] P1 — Rewrite press release in `GOAL.md`

The placeholder example in `GOAL.md` describes a Tax / threshold scenario. Replace it with the actual problem the operator names.

**Files:** `GOAL.md`

**Acceptance criteria:**
- The press-release block names a specific merchant: real-feeling first + last name, real-feeling store name, geography.
- The pain is in *merchant voice* — first-person, with hours / days quantified.
- The six-month outcome is a single sentence the merchant would say aloud.
- The "Who the merchant is" section names tier, GMV range, and what they reach for today.
- The "What the prototype renders" section names default / mid-flow / done specifically.

**Check:** Read the press release aloud. If it could be cut-and-pasted as a real Shopify launch quote, it's done. If it sounds like a PM wrote it, rewrite.

**Error cases:**
- Operator hasn't given enough Part A context yet → stop and ask for the merchant, the pain, the outcome. Don't fabricate.
- Press release describes a feature, not a moment → rewrite from the merchant's lived experience, not from the product surface.

---

### [ ] P2 — Render the default state

The merchant lands on the surface. The first 5 seconds have to land the load-bearing fact.

**Blocked by:** P1.

**Files:** `app/page.tsx` (single edit; no new files yet).

**Interface contract:**
```tsx
type FlowState = "default" | "midflow" | "done";
const [state, setState] = useState<FlowState>("default");
// Conditional render in-component. No routing.
```

**Acceptance criteria:**
- Hero number is the load-bearing fact from the press release (days until threshold, hours lost last month, etc.). `text-5xl font-semibold tracking-tight`. No decoration.
- Plain-English paragraph is *one* paragraph, no bullets, no statute citations. Reads like a smart friend wrote it.
- Primary CTA (`PrimaryButton` per DESIGN.md) is visible and named for the merchant's intent — not "Continue," but "Set this up — 15 minutes" or similar.
- Merchant context (store name, location, tier) appears as an eyebrow line or chip — visible but not dominant.
- No lorem ipsum. No `__PLACEHOLDER__`. No round numbers.

**Check:** `pnpm dev` → `localhost:3000` → page renders default state. Fitness checks #1, #2, #4 fire green. `pnpm check` exits 0.

**Error cases:**
- DESIGN.md typography rule conflicts with what the page wants → surface to operator, don't quietly diverge.
- Hero number is "0" or feels arbitrary → revisit P1; the press release didn't pick a load-bearing fact.

---

### [ ] P3 — Render the mid-flow state

The merchant clicked through. This is where they decide whether to trust the surface enough to keep going.

**Blocked by:** P2.

**Files:** `app/page.tsx`.

**Interface contract:** `setState("midflow")` on default-state CTA click. The mid-flow render is a sibling JSX block inside the same component.

**Acceptance criteria:**
- An ordered list of `Step` components (per DESIGN.md vocabulary): label + sublabel + status.
- For each step, name what *Shopify* will do vs. what the *merchant* has to do. The split is the trust signal.
- Expected total time visible at the top of the flow. Quote it in plain English: *"This usually takes 15 minutes. Most of it is waiting for confirmations."*
- `EscapeLink` ("Go back to the old way") is visible in the lower-left of the flow. Plain underlined link, `text-zinc-500`.
- Merchant context (name, store) is continuous from the default state — same string.

**Check:** Clicking the default-state primary CTA renders mid-flow. Refreshing the page returns to default. Fitness checks #3, #5, #6 fire green.

**Error cases:**
- Mid-flow asks the merchant for something Shopify already has → fitness #3 fails; cut the field, set it from the fixture.
- Steps feel generic ("Step 1," "Step 2") → rename to the merchant's words: *"Confirm your store address," "Pick a filing cadence."*

---

### [ ] P4 — Render the done state with hours-returned visual

The press release made literal. If this state doesn't make the merchant feel something, the press release was wrong.

**Blocked by:** P3.

**Files:** `app/page.tsx`.

**Interface contract:** `setState("done")` on a confirmation action inside mid-flow. The done render is a third JSX block inside the same component. Visual is rendered inline — no chart library.

**Acceptance criteria:**
- The "hours returned this month" number is the hero. `text-5xl font-semibold`, paired with a small caption underneath.
- Small inline bar visual showing 4 weeks of hours-returned. Pure Tailwind divs with `bg-emerald-100` and varying `h-` values. No axes. No labels.
- The 4 weeks are *plausibly varied* — not a clean curve. Small dip, small climb, plateau, climb again.
- A one-sentence next-step is visible. Not a CTA. Something like: *"Pennsylvania is on autopilot. The next state you'll cross is Texas, around 92 days out."*
- The full merchant context (name, store, state) is present, identical to default and mid-flow.

**Check:** Advancing from mid-flow renders the done state. Read the DESIGN.md smell test against the rendered screen. Fitness checks #7, #8 fire green.

**Error cases:**
- Numbers look like a clean curve → vary them. `[3.1, 5.4, 4.7, 6.2]` not `[4.0, 5.0, 6.0, 7.0]`.
- The done state feels like a confirmation dialog → it's not a confirmation. It's a *receipt*. Rewrite the copy.

---

### [ ] P5 — Read the fitness function aloud, report

Stopping condition fires. Write the report.

**Blocked by:** P4 (or any other stopping condition firing earlier).

**Files:** `PLAN.md` (this file, "Completed" section).

**Acceptance criteria:**
- The report uses the exact format named in `GOAL.md` § "When to stop — the report."
- Starting score + ending score are both filled.
- "Press release" line is the current first sentence of the press-release block.
- "Changes made" is a list of commit subjects in order — pull from `git log`.
- "Remaining gaps" names every red check with a one-line reason.
- "Next move" is one item — the highest-leverage thing a fresh agent would do next.

**Check:** Report is in `PLAN.md`. The operator can read it without opening the repo and know the state of the prototype.

---

## Design Decisions Log

Non-obvious choices made during the build. Append, don't edit.

- **`useState` over routing** — three states (`default | midflow | done`) live in one component. Routing would split the artifact across files for no gain at this scale. *Date: scaffold.*
- **No Polaris npm install** — we mimic Polaris-flavored typography and spacing in Tailwind utilities. Installing the package would bring weight and brand chrome the prototype doesn't need. *Date: scaffold.*
- **No AI SDK** — the prototype is a UI surface, not a generative-AI demo. The Vercel AI SDK and the Anthropic SDK were in the base template and are stripped here. *Date: scaffold.*
- **Manual fitness function, not bash** — the goal-md template specifies a *runnable* fitness function. This prototype's fitness checks require visual judgment (does the page land in 5 seconds? does it make you feel something?), so the function is a read-aloud checklist, not a scorer script. *Date: scaffold.*

## Completed

(Move phases here when done. Newest at the top. Each entry includes the commit SHA and the ending fitness score.)

- ~~**P0** — Scaffold merchant-prototype, write spec quartet. Stripped `base-template-web` heavy bits (Vercel AI SDK, Vitest, CI, `lib/`, `app/api/`). Initial fitness score: `0/8` (no press release yet).~~ — *initial commit*
