# PLAN.md — merchant-prototype

> An executable specification, not a document. If you have to ask *"where does this go?"* the plan failed.
>
> Completed work is noise. Keep forward-looking. History belongs in `git log` and the collapsed summary at the bottom.

## Current state

**Repo:** Spec quartet in place. `app/page.tsx` is a holding page that points at `GOAL.md`. `pnpm dev` boots in ~250ms; HTTP 200 on `/`. TypeScript clean.

**State shape:** Unset — pick from the menu in `CLAUDE.md` before any UI work.

**Fitness score:** `0 / __` (checks count is set when the press release is written).

**Module inventory:**
- `app/page.tsx` — holding page. *Editable.*
- `app/layout.tsx` — root layout, Inter, light. *Stable.*
- `app/globals.css` — Tailwind v4 + tokens. *Stable.*
- `GOAL.md` — press release + state shape + fitness function. **Placeholder example in place — replace before any UI work.**
- `DESIGN.md` — voice + aesthetic + layout patterns. *Stable.*

**Next move:** P1 — rewrite the press release and pick the state shape.

## Dependency DAG

```
[P1: Rewrite press release + pick state shape]
            ↓
[P2: Render the first view of the chosen shape]
            ↓
[P3..Pn: Render the remaining views/sections]
            ↓
[P_final: Read fitness function aloud, write the report]
```

**Per-shape DAG sketch** (replace P2..Pn with the matching set once shape is chosen):

- **Sequential** — default view · mid-flow · done view
- **Dashboard** — hero KPI row · support row · refresh / time-cursor
- **Stream** — hero status · phase list · live updates
- **Conversation** — initial system message + composer · sample exchange · suggested follow-ups
- **Browse** — result list · detail pane · filters · empty state
- **Compare** — N parallel cards · comparison rows · pick affordance
- **Editor** — entity + fields · silent-save indicator · confirmation surface

## Phases

### [ ] P1 — Rewrite press release and pick state shape

**Files:** `GOAL.md`.

**Acceptance criteria:**
- Press-release block names a specific merchant: first + last name, store, geography, tier.
- Pain is in *merchant voice* — first-person, with hours / days quantified.
- Six-month outcome is one sentence the merchant would say aloud.
- **State shape** field is filled with a named shape from `CLAUDE.md` + one-sentence justification grounded in the press release.
- Fitness checks (6–10) are written, binary, observable.

**Check:** Read the press release aloud. If it could be cut-and-pasted as a real Shopify launch quote, it's done. State shape is named with justification.

**Error cases:**
- Not enough context yet → stop and ask. Don't fabricate.
- The press release implies an ongoing surface but you picked Sequential → reconsider.

---

### [ ] P2 — Render the first view of the chosen shape

The view the merchant lands on. Per shape: Sequential = default; Dashboard = hero KPI row; Conversation = initial system message + composer; Stream = hero status + first phase; Browse = result list; Compare = N cards; Editor = entity + fields.

**Blocked by:** P1.

**Files:** `app/page.tsx`.

**Interface contract:** State machine appropriate to the shape (Sequential = `useState<"default"|"midflow"|"done">`; others named in `GOAL.md`).

**Acceptance criteria:**
- Load-bearing fact from the press release is the hero. `text-5xl font-semibold tracking-tight` for numeric heroes.
- Plain-English context is one paragraph.
- Primary affordance per the layout pattern (CTA / composer / refresh / pick) is visible and named for merchant intent.
- Merchant context in the eyebrow.
- No lorem ipsum. No round numbers.

**Check:** First view renders on `localhost:3000`. First 2–3 fitness checks green. `pnpm check` exits 0.

**Error cases:**
- Hero feels arbitrary → revisit P1.
- You catch yourself building Sequential when `GOAL.md` says Dashboard → stop, revert, restart.

---

### [ ] P3..Pn — Render the remaining views/sections

Build the rest of the chosen shape per the DAG sketch above.

**Blocked by:** P2.

**Acceptance criteria (per phase):**
- Each new view/section honors the `DESIGN.md` layout pattern.
- Each flips at least one fitness check `[ ]` → `[x]`.
- Merchant identity (name, store, numbers) is continuous across views/sections.
- Escape hatch is visible per the shape's rules.

**Check:** All required views/sections render. The fitness checks specific to them are green.

**Error cases:**
- Numbers look like a clean curve → vary them.
- A view feels generic ("Step 1") → rename to merchant words.
- You added a route → revert; one-route rule.

---

### [ ] P_final — Read the fitness function aloud, write the report

**Blocked by:** P3..Pn (or earlier stop-condition firing).

**Files:** `PLAN.md` § Completed.

**Acceptance criteria:** Report uses the exact format from `GOAL.md` § "When to stop — the report." A fresh agent can read it and pick up where you stopped.

## Design Decisions Log

- **`useState` over routing** — all views live in one component. Routing splits the artifact for no gain at this scale.
- **No AI SDK, no test runner, no Polaris npm** — stripped from base template; this is a UI surface only.
- **State shape is first-class** — the framework picks shape per press release from a menu of 7. Earlier draft hard-coded `default | midflow | done`.

## Completed

(Move phases here when done. Newest at top. Include commit SHA + ending fitness score.)

- ~~**P0** — Scaffold merchant-prototype, write spec quartet. Stripped `base-template-web` heavy bits. Inherited goal-md + mili:plan. Generalized to support 7 state shapes. *Initial fitness score: `0/_`.*~~
