# spf — Software Prototype Factory

A small Next.js project that turns a problem named in plain English into a working single-page prototype. The whole repo is a fixed scaffold around a five-file specification:

- `INTAKE.md` — schema for the structured input the factory consumes
- `GOAL.md` — press release + state shape + fitness function (written from intake)
- `CLAUDE.md` — covenant for any Claude agent working in this repo
- `DESIGN.md` — voice, aesthetic, layout patterns
- `PLAN.md` — live working log

## Run

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`.

## Flow

1. Drop the conversation / case / pitch transcript (or notes) into `intake/<slug>.md`.
2. Parse intake → write `GOAL.md` (press release, state shape, fitness checks).
3. Read `GOAL.md` and render `app/page.tsx` toward the fitness function.
4. Stop when fitness ≥ 7/8 and the operator says ship.

The repo is audience-agnostic. The user-facing surface can be for any persona — operator, customer, internal user, partner — driven by `INTAKE.md`.
