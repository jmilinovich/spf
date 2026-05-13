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

## The quintet

The repo is a fixed scaffold around five spec files. Every change touches one of them — no scattered config, no extras. The shape stays small on purpose: if you can't explain what each file is for in one breath, you've got more files than you need. This is also what you walk an interviewer through while `/spf:generate` is fanning out in the background.

### `CLAUDE.md` — the covenant

The first and only file an agent reads at session start. Tells it what the project is, what to do, what *not* to do, the state-shape menu, the stack, the loop, and how to commit. Opinionated by design — *"don't default to sequential," "no styled component libraries," "one route — `app/page.tsx`," "don't fabricate intake fields."* When the agent is about to go off the rails, `CLAUDE.md` is what pulls it back.

### `INTAKE.md` — the schema

The contract for what each `intake/<slug>.md` file must contain. Seven required fields — problem statement (verbatim), audience type, named user, pain in user voice (quantified), six-month outcome, value axis, domain context — plus seven useful ones (numbers, stage, existing tools, geography, stakeholders, failure modes, constraints). Every field carries a confidence tag: `VERIFIED` (verbatim quote), `INFERRED` (one-sentence reasoning chain), or `GAP` (named what's missing). The intake is upstream of the press release — `GOAL.md` is written FROM it, never from imagination.

### `GOAL.md` — press release + state shape + fitness function

The single most important document. Three blocks, each defined below:

1. **The press release.** A short imagined launch announcement, written six months from now in the named user's voice, describing the painful moment they used to have, what changed, and what they got back. It's the target the prototype is built toward. If the page doesn't earn the press release sentence, the page is wrong.

2. **The state shape.** The structural pattern the page follows — what *kind* of page it is. There are seven on the menu, each tied to how the user actually engages with the surface:
   - **Sequential** — a wizard with a one-shot win. *"I set it up, now I'm done."*
   - **Dashboard** — continuous truth you check on. *"I open this every Monday."*
   - **Stream** — a long-running operation you watch. *"The system worked on this for an hour."*
   - **Conversation** — back-and-forth. *"I ask, it answers, I refine."*
   - **Browse** — discovery among many. *"I find the right one of many."*
   - **Compare** — a choice among N options. *"I'm picking between three."*
   - **Editor** — live editing. *"I change things and they take effect."*

   The shape comes from what the press release describes, not from habit. If the user says they open it every Monday, the answer is Dashboard, not a multi-step Sequential wizard.

3. **The fitness function.** A checklist — six to ten items — the rendered page must pass to count as done. Examples: *"hero number visible above the fold," "escape hatch one click away," "no placeholder text," "press-release sentence speakable in one breath."* Scored by `scripts/score.sh`. If the page passes every check but the press release still doesn't ring true, the checklist is wrong — fix the checklist, not the page. The score is the contract; the page is the receipt.

### `DESIGN.md` — voice + aesthetic + layout

Typography, spacing, color, density, copy voice, layout patterns. The agent consults this when choosing class names, copy tone, and component composition. If `DESIGN.md` and `GOAL.md` ever disagree, `GOAL.md` wins — the press release describes the surface; design serves it.

### `PLAN.md` — the live working log

What's done, what's in progress, what's blocked, in dependency order. Tasks are agent-executable — each names file paths, acceptance criteria, and a named check (a fitness flip, `pnpm check` exits 0, the page renders clean). Read second after `CLAUDE.md` to find the next unblocked phase. Stewarded by `/mili:plan`.

### And the per-case input

`intake/<slug>.md` (one per case, produced by `/spf:intake`) lives under `intake/` and is the actual extracted conversation `GOAL.md` gets written from. It's not part of the static quintet because it changes per case — but it's the keystone that makes the rest concrete.

The read order at session start: `CLAUDE.md` (covenant) → `INTAKE.md` (schema) → `intake/<case>.md` (input) → `GOAL.md` (target) → `DESIGN.md` (style) → `PLAN.md` (state). Five files plus one per-case input is the whole spec.

## Run

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`. The variants gallery runs from `~/src/spf-variants/` on the same port — only one is up at a time.
