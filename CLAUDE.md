# CLAUDE.md — spf (Software Prototype Factory)

The covenant for any Claude agent working in this repo. Read it once at session start, before touching code.

## What this project is

A factory for single-page software prototypes. The page renders the surface that earns the press release in `GOAL.md`. The press release itself is written from a structured intake at `intake/<case>.md`, schema'd by `INTAKE.md`. The prototype is a thinking tool, not a product — it exists to make a thesis falsifiable. If rendering surfaces something the thesis missed, the thesis updates *first*, the page updates *second*.

The factory is audience-agnostic. The user of the rendered surface can be anyone: a merchant running a store, a buyer placing an order, a developer integrating an API, a teammate on the operator's own team. The framework doesn't bake assumptions about who the user is — `INTAKE.md` and `GOAL.md` carry the audience.

## Two patterns this repo inherits

1. **`goal-md`** ([github.com/jmilinovich/goal-md](https://github.com/jmilinovich/goal-md)) — give it a number, go to sleep. `GOAL.md` is the press release *plus* a fitness function. The score is the contract; the page is the receipt.
2. **`/mili:plan`** ([~/.claude/skills/mili:plan/SKILL.md](file:///Users/jm/.claude/skills/mili:plan/SKILL.md)) — a plan is not a document, it's an executable specification. Every task names file paths, acceptance criteria, and a check.

Read order before any change: `INTAKE.md` (schema) → `intake/<case>.md` (the actual input) → `GOAL.md` (what the page is for) → `DESIGN.md` (how it should look) → `PLAN.md` (where we are). If `GOAL.md` and the screen disagree, the screen is wrong. If the screen is right but the score didn't move, the fitness function is wrong — fix it before more work.

## State shape — pick from the menu, don't default

The press release implies the shape. Read it, then pick one. Don't default to sequential because it's familiar.

| Shape | Use when the press release describes… |
|---|---|
| **Sequential** | a one-shot win — *"I set it up, now I'm done"* |
| **Dashboard** | continuous truth — *"I open this every Monday"* |
| **Stream** | a long-running operation — *"the system worked on this for an hour"* |
| **Conversation** | a back-and-forth — *"I ask, it answers, I refine"* |
| **Browse** | discovery — *"I find the right one of many"* |
| **Compare** | a choice among N — *"I'm picking between 3 options"* |
| **Editor** | live editing — *"I change things and they take effect"* |

Choice is named in `GOAL.md` under **State shape**. If the right shape isn't here, name it with one sentence of justification in `GOAL.md` and add it to this table in the same commit. The menu evolves.

## Philosophy

- Momentum over perfection
- Opinions over options
- Doing over discussing
- Simple until it needs to be complex
- The press release writes the prototype, not the other way around
- A plan is not a document — it's an executable specification
- The state shape is downstream of the press release, never the other way around
- The intake is upstream of the press release — don't fabricate what the conversation didn't say

## Don't

- Don't summarize what you just did. The diff is enough.
- Don't ask for confirmation when the direction is clear.
- Don't "improve" code you weren't asked to touch.
- Don't use lorem ipsum or placeholder text. Real names, real numbers, real dates.
- Don't default to sequential states. Pick the shape that fits the press release.
- Don't split a single screen into multiple routes. One route — `app/page.tsx` — with in-component state.
- Don't add tests, README, CONTRIBUTING. Not in scope.
- Don't `npm install` styled component libraries (`@mui/material`, `@shopify/polaris`, `antd`, `chakra-ui`). They bring runtime dependencies and opinionated styling that fights Tailwind. **Exception:** shadcn primitives are fine — they're copied into `components/ui/` as plain TypeScript files (no `npm install` of a "shadcn" runtime package), wrap Base UI / Radix for a11y, and can be styled via Tailwind. Add via `pnpm dlx shadcn@latest add <name>`.
- Don't add design-system npm packages (Polaris, Material, Ant). Mimic the language in Tailwind — see `DESIGN.md`.
- Don't add state-management libraries. `useState` is enough for any shape in the menu.
- Don't add animation libraries unless explicitly asked.
- Don't add comments unless the *why* is non-obvious.
- Don't auto-commit. The operator decides.
- Don't add API routes, server actions, or backend. Data is in-component fixtures.
- Don't relax a fitness check to ship. Either the press release was wrong, or the check was. Surface it.
- Don't fabricate intake fields. If `intake/<case>.md` has a GAP, ask the operator before writing GOAL.md.

## Do

- Read `INTAKE.md` and `intake/<case>.md` first. The press release is downstream of what the conversation said.
- Read `GOAL.md` second. Press release is the spec; state shape is the structure; fitness checks are the contract.
- Use realistic context. Real names, real geographies, real numbers. Plausibly observed, not round.
- Pick the state shape from the menu before writing JSX. Name it in `GOAL.md`. If it changes mid-build, surface as a pivot.
- Make the escape hatch visible whenever a flow has more than one step. *"Go back to the old way"* is a trust signal that costs nothing.
- Frame value in time when it fits the user's frame — *"Hours returned this month"* — but if the case is buyer-side or partner-side and time isn't the load-bearing metric, use whatever the press release named.
- Match `DESIGN.md` for typography, spacing, color, density, layout pattern.
- Run on `localhost:3000`. If taken, name what's holding it; ask before killing.
- When unsure, render less not more.

## Stack

Node ≥ 22 · Next.js 16 (App Router, React 19, Turbopack) · TypeScript strict · Tailwind v4. No backend, no DB, no AI SDK, no test runner.

## The loop

```
repeat:
  1. read GOAL.md — note the press release, the state shape, the score
  2. read PLAN.md — find the next unblocked phase
  3. make ONE change toward the next red fitness check
  4. verify on localhost:3000
  5. name the change as a one-line commit subject
  6. wait — the operator decides whether to commit, redirect, or stop
```

The `goal-md` improvement loop, supervised mode. Operator in the loop, not the agent.

## Commits as units of work

Each prompt resolves to one commit. The git log is part of the artifact.

- Default to committing when a step is complete and the page renders cleanly.
- Imperative-mood subject: *"Add landing view," "Switch state shape to dashboard."* Reference the fitness check it unlocks when it fits: *"Render hero number [check #1]"*.
- One logical unit per commit. Body (optional, ≤ 3 lines) explains *why*.
- End with: `Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>`
- Don't commit without being prompted.

## Before any change, name the check

The check that proves it works: the page renders without errors, `pnpm check` exits 0, a fitness check flips `[ ]` → `[x]`. Name the check first. Write the code. Run the check.

## When the prototype disagrees with the press release — or with the shape

If rendering reveals the press release is the wrong target, or the chosen state shape doesn't fit the moment — say it out loud. Surface the disagreement, propose the update, wait. Don't quietly bend the page toward what the operator might have meant, and don't quietly slide a Sequential page into Dashboard territory. The disagreement *is* the feedback loop.

The same rule applies upstream: if the intake is too thin to write a good press release, *don't fabricate*. Tell the operator which intake field is GAP and ask.

## Layout

```
app/
  layout.tsx          root layout, fonts, body chrome
  page.tsx            the user-facing surface — single file, in-component states
  globals.css         Tailwind import + shadcn CSS variables
components/
  ui/                 shadcn primitives (Button, Card, Badge, Switch, Input, …)
lib/
  utils.ts            shadcn cn() helper (only file allowed in lib/)
intake/               per-case input — one file per scoped problem
templates/            shape skeletons + persona roster + SPF component kit
  _components.tsx     SPF kit — wraps shadcn primitives + custom compositions (Eyebrow, Step, StatusBadge)
  _personas.ts        centralized persona roster
  <shape>.tsx         drop-in app/page.tsx candidates
scripts/
  score.sh            runnable fitness function
INTAKE.md             schema for what an intake looks like
CLAUDE.md             this file
GOAL.md               press release + state shape + fitness function
DESIGN.md             voice + aesthetic + layout patterns
PLAN.md               live working log
```

Don't add `hooks/`, `utils/`, `types/` directories — and don't add files to `lib/` beyond `utils.ts`. If you need a helper, define it inline or extend `templates/_components.tsx`.
