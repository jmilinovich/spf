# PLAN.md — merchant-prototype

> Live working log. Steps are added during the build; they capture intent, not retrospective narration. Each step has a one-line *why* (what `GOAL.md` line it serves) and a check (the thing on screen or in CI that proves it).

## Current state

Repo is scaffolded. Spec quartet (`CLAUDE.md`, `GOAL.md`, `DESIGN.md`, `PLAN.md`) is in place. `app/page.tsx` is a holding page that points at `GOAL.md`. Press release in `GOAL.md` is a *template* — replace it with the actual problem before building.

**Next:** Rewrite `GOAL.md` with the real press release. Then add Step 1.

## Steps

### [ ] Step 1: Rewrite `GOAL.md` with the actual press release

**Why:** The prototype renders the surface that earns the press-release sentence. Without the sentence, the surface is unanchored.

**Definition of done:**
- `GOAL.md` press-release block names a specific merchant (with name + store + geography), a specific pain (in their voice, with hours/days), and a specific six-month outcome.
- The three states section names what the prototype will render for default / mid-flow / done.
- Success criteria are falsifiable.

**Check:** Read the press release aloud. If it could be cut-and-pasted as a real Shopify launch quote, it's done.

---

### [ ] Step 2: Render the default state

**Why:** The merchant landing on the surface is the first moment the press release becomes real.

**Blocked by:** Step 1

**Definition of done:**
- `app/page.tsx` renders the default state for the merchant named in `GOAL.md`.
- The hero number is the load-bearing fact (days until threshold, hours lost last month, etc.) — large, plain, no decoration.
- The one-paragraph plain-English explanation is present.
- The primary action affordance is visible. The escape hatch is visible.

**Check:** `localhost:3000` shows the default state, matching `DESIGN.md` typography and spacing. No lorem ipsum. No `__PLACEHOLDER__` strings.

---

### [ ] Step 3: Render the mid-flow state

**Why:** The mid-flow is where the merchant decides whether to trust the surface enough to keep going.

**Blocked by:** Step 2

**Definition of done:**
- A state variable in `app/page.tsx` switches the page from default → mid-flow.
- Mid-flow shows the ordered steps Shopify will take, what the merchant has to do, and the expected time.
- Escape hatch ("go back to the old way") is visible.
- The merchant's name and store are continuous from the default state.

**Check:** Clicking through the default-state primary CTA renders the mid-flow state. Refreshing the page returns to the default.

---

### [ ] Step 4: Render the done state with hours-returned visual

**Why:** The done state is the press release made literal. If it doesn't make the merchant feel something, the press release was wrong.

**Blocked by:** Step 3

**Definition of done:**
- A state variable advances mid-flow → done.
- Done state shows the hours-returned-this-month figure, prominently.
- A small inline visual (bar chart, no axes, no labels beyond the caption) shows the last 4 weeks of hours returned.
- The numbers vary plausibly — they are not a clean curve.

**Check:** The done state passes the smell test in `DESIGN.md` — *"would a coffee roaster trust this at 11pm?"*

---

## Completed

(Move steps here when done — keep the most recent at the top, with the commit SHA.)

- ~~Step 0: Scaffold merchant-prototype, write spec quartet~~ — *initial commit*
