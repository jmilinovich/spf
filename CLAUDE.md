# CLAUDE.md — merchant-prototype

This file is the covenant for any Claude agent working in this repo. Read it at the start of every session, before touching any code.

## What this project is

A single-page merchant-facing prototype. The point of the repo is to take a problem named in `GOAL.md` and render a small, real-feeling slice of the merchant experience for it. The prototype is a thinking tool, not a product. It exists to make a Part A thesis falsifiable: if rendering it surfaces something the thesis missed, the thesis updates first and the page updates second.

Read this order before any change:

1. `GOAL.md` — the press release. What the merchant would say in six months. The thing being built backwards from.
2. `DESIGN.md` — voice and aesthetic. How it should feel on the merchant's screen.
3. `PLAN.md` — the live working log. Steps in progress, steps done, steps cut.

If `GOAL.md` and the page on screen disagree, the page is wrong.

## Philosophy

- Momentum over perfection
- Opinions over options
- Doing over discussing
- Simple until it needs to be complex
- The press release writes the prototype, not the other way around

## Don't

- Don't summarize what you just did. The diff is enough.
- Don't ask for confirmation when the direction is clear.
- Don't "improve" code you weren't asked to touch. Every changed line should trace to the requested work.
- Don't use lorem ipsum or placeholder text. Use realistic merchant numbers, real product names, real dollar amounts. A merchant looking at the screen should be able to imagine themselves there.
- Don't split a single screen into multiple routes. This is a one-page app — `app/page.tsx`. Add states, sections, modals; don't add routes.
- Don't add tests, README, CONTRIBUTING, or other unrequested files. Not in scope.
- Don't add component libraries (`shadcn/ui`, `radix-ui`, `headless-ui`, `daisyui`). Tailwind alone.
- Don't install Shopify Polaris as an npm package. Mimic Polaris-flavored typography and spacing in Tailwind utilities — see `DESIGN.md`.
- Don't add state-management libraries (`zustand`, `redux`, `jotai`). `useState` is enough.
- Don't add animation libraries (`framer-motion`, `react-spring`) unless explicitly asked.
- Don't add comments unless the *why* is non-obvious — a hidden constraint, a workaround, a subtle invariant. Don't narrate what well-named code already says.
- Don't auto-commit without being asked. Commits are deliberate narration; the operator decides when one happens.
- Don't add API routes, server actions, or backend code. No `app/api/`. This is a pure UI prototype; data is hardcoded fixtures.

## Do

- Read `GOAL.md` before rendering any UI. The press release is the spec.
- Use realistic merchant context: real store names ("Connect Roasters," "Verb Energy," "Pinch Spice Market"), real product names, real price ranges, real geographic detail. Vary them. Numbers should be *plausibly observed*, not round.
- Default to a single page (`app/page.tsx`) with states modeled in-component. If multiple visual states are needed (default / in-flow / done), use `useState` and switch in-place. Render only the state that's active.
- Make the merchant's escape hatch visible in any flow longer than one step. A "go back to the old way" link is a trust signal that costs nothing.
- Frame value in time, not abstract metrics. "Hours returned this month," "Saved you a weekend," "15 minutes instead of 4 hours." Not "increased efficiency," not "improved engagement."
- Match `DESIGN.md` for typography, spacing, color, and density. Polaris-flavored without the Polaris package.
- Run on `localhost:3000`. If port 3000 is taken, name what's holding it (`lsof -i :3000`) and ask before killing it.
- When unsure, render *less* not more. A page that says one thing clearly beats a page that says four things competently.

## Stack

- Node ≥ 22
- Next.js 16 (App Router, React 19, Turbopack)
- TypeScript strict
- Tailwind CSS v4
- No backend, no DB, no AI SDK, no test runner. This is a UI surface only.

## Commits as units of work

Each prompt should resolve to one commit. The git log is part of the artifact — it should read as a narrative someone could scrub through.

- Default to committing when a logical step is complete and the page renders cleanly at `localhost:3000`.
- Imperative-mood subject: "Add merchant landing state," "Render hours-returned chart," "Rename 'time saved' to 'hours returned.'" Not "Added," not "Fixes," not "Updates."
- One logical unit per commit. If two changes don't belong in the same one-line subject, they're two commits.
- Body (optional, ≤ 3 lines) explains *why* the change exists — what `GOAL.md` line or `DESIGN.md` principle it serves. Skip the body when the subject is enough.
- End every commit with: `Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>`
- Don't commit without being prompted. The operator drives commit cadence; you propose, they pull the trigger.

## Before any change, name the check

The check that proves it works:
- The page renders without errors at `localhost:3000`
- `pnpm check` (TypeScript) exits 0
- The screen on the browser matches the press release in `GOAL.md`
- The visual style matches `DESIGN.md`

Name the check first. Then write the code. Then run the check.

## Workflow

1. Read `GOAL.md`. If it has unfilled placeholders, stop and ask for them.
2. Read `DESIGN.md`. If a change would cross a `DESIGN.md` line, surface that explicitly.
3. Make the change. One logical unit.
4. Verify on `localhost:3000`.
5. Propose a one-line commit message.
6. Wait for the operator to commit or redirect.

## When the prototype disagrees with the press release

If rendering the page reveals that the press release in `GOAL.md` is the wrong target — say it out loud. Don't quietly bend the page toward what the operator might have meant. Surface the disagreement, propose an updated press release, and wait. The prototype's job is to make the thesis falsifiable. The disagreement *is* the signal.

## Layout

```
app/
  layout.tsx          root layout, fonts, body chrome
  page.tsx            the merchant-facing surface — single file, in-component states
  globals.css         Tailwind import + minimal token overrides
components/           local components (only when app/page.tsx exceeds ~250 lines)
public/               static assets
CLAUDE.md             this file
GOAL.md               the press release
DESIGN.md             voice + aesthetic
PLAN.md               live working log
```

Stay inside this layout. Don't add `lib/`, `hooks/`, `utils/`, `types/`, or other directories until the page itself outgrows a single file.
