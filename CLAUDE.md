# CLAUDE.md — merchant-prototype

The covenant for any Claude agent working in this repo. Read it once at session start, before touching code.

## What this project is

A single-page merchant-facing prototype. The page renders the surface that earns the press release in `GOAL.md`. The prototype is a thinking tool, not a product — it exists to make a thesis falsifiable. If rendering the page surfaces something the thesis missed, the thesis updates *first*, the page updates *second*.

## Two patterns this repo inherits

This repo follows two of my patterns. Read them in order.

1. **`goal-md`** ([github.com/jmilinovich/goal-md](https://github.com/jmilinovich/goal-md)) — give it a number, go to sleep. `GOAL.md` is the press release *plus* a fitness function. The score is the contract; the page is the receipt.
2. **`mili:plan`** ([~/.claude/skills/mili:plan/SKILL.md](file:///Users/jm/.claude/skills/mili:plan/SKILL.md)) — a plan is not a document, it's an executable specification. Every task names file paths, acceptance criteria, and a check. Completed work is noise; keep `PLAN.md` forward-looking.

Read order before any change:

1. `GOAL.md` — the press release and the fitness function. The thing being built backwards from.
2. `DESIGN.md` — voice and aesthetic. How it should feel on the merchant's screen.
3. `PLAN.md` — live working log, current state, dependency DAG.

If `GOAL.md` and the page on screen disagree, the page is wrong. If the page is right but the fitness score didn't move, the fitness function is wrong — fix it before more work.

## Philosophy

- Momentum over perfection
- Opinions over options
- Doing over discussing
- Simple until it needs to be complex
- The press release writes the prototype, not the other way around
- A plan is not a document — it's an executable specification

## Don't

- Don't summarize what you just did. The diff is enough.
- Don't ask for confirmation when the direction is clear.
- Don't "improve" code you weren't asked to touch. Every changed line traces to the requested work.
- Don't use lorem ipsum or placeholder text. Use realistic merchant numbers, real product names, real dollar amounts. A merchant looking at the screen should imagine themselves there.
- Don't split a single screen into multiple routes. This is a one-page app — `app/page.tsx`. Add states, sections, modals; don't add routes.
- Don't add tests, README, CONTRIBUTING, or other unrequested files. Not in scope.
- Don't add component libraries (`shadcn/ui`, `radix-ui`, `headless-ui`, `daisyui`). Tailwind alone.
- Don't install Shopify Polaris as an npm package. Mimic Polaris-flavored typography and spacing in Tailwind utilities — see `DESIGN.md`.
- Don't add state-management libraries (`zustand`, `redux`, `jotai`). `useState` is enough.
- Don't add animation libraries (`framer-motion`, `react-spring`) unless explicitly asked.
- Don't add comments unless the *why* is non-obvious — a hidden constraint, a workaround, a subtle invariant. Don't narrate what well-named code already says.
- Don't auto-commit. Commits are deliberate narration; the operator decides when one happens.
- Don't add API routes, server actions, or backend code. No `app/api/`. This is a pure UI prototype; data is hardcoded fixtures.
- Don't relax a fitness check to ship. Either the press release was wrong, or the check was. Surface it.
- Don't game the fitness score by editing `GOAL.md`'s check list. Edit the press release; the checks follow.

## Do

- Read `GOAL.md` before rendering any UI. The press release is the spec; the fitness checks are the contract.
- Use realistic merchant context. Real store names ("Connect Roasters," "Verb Energy," "Pinch Spice Market"), real product names, real price ranges, real geographic detail. Vary them. Numbers should be *plausibly observed*, not round.
- Default to a single page (`app/page.tsx`) with states modeled in-component. Use `useState<"default" | "midflow" | "done">` and switch in-place.
- Make the merchant's escape hatch visible in any flow longer than one step. *"Go back to the old way"* is a trust signal that costs nothing.
- Frame value in time, not abstract metrics. *"Hours returned this month," "Saved you a weekend," "15 minutes instead of 4 hours."* Not "increased efficiency."
- Match `DESIGN.md` for typography, spacing, color, density. Polaris-flavored without the Polaris package.
- Run on `localhost:3000`. If port 3000 is taken, name what's holding it (`lsof -i :3000`) and ask before killing it.
- When unsure, render *less* not more. A page that says one thing clearly beats a page that says four things competently.

## Stack

- Node ≥ 22
- Next.js 16 (App Router, React 19, Turbopack)
- TypeScript strict
- Tailwind CSS v4
- No backend, no DB, no AI SDK, no test runner. This is a UI surface only.

## The loop

The agent's loop in this repo is short and supervised:

```
repeat:
  1. read GOAL.md — note the press release and the current score
  2. read PLAN.md — find the next unblocked phase
  3. make ONE change toward the next red fitness check
  4. verify on localhost:3000
  5. name the change as a one-line commit subject
  6. wait — the operator decides whether to commit, redirect, or stop
```

This is the `goal-md` improvement loop, scoped to supervised mode. The operator is in the loop, not the agent.

## Commits as units of work

Each prompt resolves to one commit. The git log is part of the artifact — it should read as a narrative someone could scrub through.

- Default to committing when a logical step is complete and the page renders cleanly at `localhost:3000`.
- Imperative-mood subject: *"Add merchant landing state," "Render hours-returned chart," "Rename 'time saved' to 'hours returned.'"* Not "Added," not "Fixes," not "Updates."
- Reference the fitness check the commit unlocks in the subject if it fits: *"Render hero number [unlocks fitness #1]"*.
- One logical unit per commit. If two changes don't belong in the same one-line subject, they're two commits.
- Body (optional, ≤ 3 lines) explains *why* the change exists — what `GOAL.md` line or `DESIGN.md` principle it serves. Skip the body when the subject is enough.
- End every commit with: `Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>`
- Don't commit without being prompted. The operator drives commit cadence; you propose, they pull the trigger.

## Before any change, name the check

Every change has a check that proves it works:

- The page renders without errors at `localhost:3000`
- `pnpm check` (TypeScript) exits 0
- A fitness check in `GOAL.md` flips from `[ ]` to `[x]`, or the press release earns more of the screen

Name the check first. Then write the code. Then run the check.

## Workflow

1. Read `GOAL.md`. If the press release still has placeholder content, stop — ask the operator to fill it.
2. Read `DESIGN.md`. If a change would cross a `DESIGN.md` line, surface that explicitly.
3. Read `PLAN.md`. Find the next unblocked phase. Don't jump ahead of the DAG.
4. Make the change. One logical unit. One target fitness check.
5. Verify on `localhost:3000`.
6. Update `PLAN.md` — mark the phase in progress / complete, note the fitness score delta.
7. Propose a one-line commit message.
8. Wait for the operator to commit or redirect.

## When the prototype disagrees with the press release

If rendering reveals that the press release in `GOAL.md` is the wrong target — say it out loud. Don't quietly bend the page toward what the operator might have meant. Surface the disagreement, propose an updated press release, wait. The prototype's job is to make the thesis falsifiable. The disagreement *is* the signal.

## Layout

```
app/
  layout.tsx          root layout, fonts, body chrome
  page.tsx            the merchant-facing surface — single file, in-component states
  globals.css         Tailwind import + minimal token overrides
components/           local components (only when app/page.tsx exceeds ~250 lines)
public/               static assets
CLAUDE.md             this file
GOAL.md               the press release + fitness function
DESIGN.md             voice + aesthetic
PLAN.md               live working log
```

Stay inside this layout. Don't add `lib/`, `hooks/`, `utils/`, `types/`, or other directories until the page itself outgrows a single file.
