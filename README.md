# spf — Software Prototype Factory

Turn a problem-scoping conversation into a shareable, working single-page prototype.

Five `/spf:*` skills carry the work from raw transcript to live Vercel URL. This repo is the canonical scaffold and the deploy target; the variants gallery (`~/src/spf-variants/`) is the workshop where N sketches live side by side. `/spf:promote` moves the winner from the workshop back into this repo and ships it.

## The journey

![SPF journey: transcript → /spf:intake → intake file → /spf:generate → variants gallery → /spf:iterate (remix · refine, loops back) → /spf:evaluate → ranked top-3 → /spf:promote → live Vercel URL](/Users/jm/src/spf/docs/journey.png)

### Mermaid source

The diagram above is rendered from `docs/journey.mmd`. Edit the `.mmd`, then re-render:

```bash
npx -y @mermaid-js/mermaid-cli \
  -i docs/journey.mmd -o docs/journey.png \
  -t default -b transparent -w 1600 -H 500 \
  -p docs/mermaid-puppeteer-config.json
```

```mermaid
flowchart LR
  T([transcript]) --> I["/spf:intake"]
  I --> M([intake/slug.md])
  M --> G["/spf:generate N"]
  G --> V([variants gallery])
  V -.->|remix · refine| IT["/spf:iterate"]
  IT --> V
  V --> E["/spf:evaluate"]
  E --> R([ranked top-3])
  R --> P["/spf:promote winner"]
  P --> URL([live Vercel URL])
```

| Step | Skill | What it produces |
|---|---|---|
| 1 | `/spf:intake` | `intake/<slug>.md` — every field tagged VERIFIED / INFERRED / GAP per the `INTAKE.md` schema. AskUserQuestion grilling loop fills required GAPs before write. |
| 2 | `/spf:generate N` | N variant routes under `~/src/spf-variants/app/<slug>/`. One shared dev server on `localhost:3000`, one gallery index, one component kit. Default axis: state-shape. |
| 3 | `/spf:iterate` | A new generation of variants (`gen2-*`, `gen3-*`) — *remix* 2–3 parents or *refine* ONE parent against an instruction. Parents stay; the gallery grows. |
| 4 | `/spf:evaluate` | A synthetic cohort scores every variant against `GOAL.md`. Writes a ranked report under `.cohort/runs/`. |
| 5 | `/spf:promote <slug>` | Copies the winner over `app/page.tsx` in this repo, deploys to Vercel, opens the URL in Chrome. |

## Before the call

Open `INTAKE-WALKTHROUGH.md` in a side window. It's the cheat sheet of canonical questions to ask the case-giver (Crawford-style or otherwise) so the transcript carries the 7 required fields when you paste it into `/spf:intake`.

## The spec files

The repo is a fixed scaffold around five spec files plus per-case input:

- `INTAKE.md` — schema for the structured input
- `intake/<slug>.md` — per-case extracted input (one per case, produced by `/spf:intake`)
- `GOAL.md` — press release + state shape + fitness function (written from intake)
- `CLAUDE.md` — covenant for any Claude agent in this repo
- `DESIGN.md` — voice, aesthetic, layout patterns
- `PLAN.md` — live working log

`CLAUDE.md` is the only file an agent reads at session start; everything else is consulted in order as the loop progresses.

## Run

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`. The variants gallery runs from `~/src/spf-variants/` on the same port — only one is up at a time.
