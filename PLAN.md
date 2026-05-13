# PLAN.md — spf

> An executable specification, not a document. If you have to ask *"where does this go?"* the plan failed.
>
> Completed work is noise. Keep forward-looking. History belongs in `git log` and the collapsed summary at the bottom.

## Current state

**Repo:** Spec quintet (INTAKE + CLAUDE + GOAL + DESIGN + PLAN) in place. `app/page.tsx` is a holding page. `pnpm dev` boots in ~250ms; HTTP 200. `pnpm check` clean.

**Coverage of the framework:**
- 7 state shapes named in `CLAUDE.md` / `DESIGN.md` ✓
- `INTAKE.md` schema defined ✓ (PI0)
- 0 of 7 shape skeletons exist as `templates/` files ✗
- Persona roster un-shared; re-invented per build ✗
- Fitness function 100% read-aloud-manual; cheap checks un-mechanized ✗
- `DESIGN.md` component vocabulary listed but not implemented as files ✗
- Audience-agnostic naming ✓ (renamed from merchant-prototype → spf)

**Module inventory:**
- `app/page.tsx` — holding page. *Editable.*
- `app/layout.tsx` — root layout, Inter, light. *Stable.*
- `app/globals.css` — Tailwind v4 + minimal tokens. *Stable.*
- `INTAKE.md` — schema. *Stable.*
- `intake/` — per-case input files. Empty until a case is named.
- `CLAUDE.md` / `GOAL.md` / `DESIGN.md` — covenant + spec + voice. *Stable.*

**Next move:** PI1 — ship 7 shape skeletons under `templates/`.

---

## Pre-build infrastructure (tonight)

Forward-looking phases to upgrade the repo from B+ to A+ before the first real case lands. These are *one-time pre-build* work, not the live runtime loop.

### Dependency DAG (pre-build)

```
[PI1: 7 shape skeletons in templates/]   ─┐
[PI2: Persona fixtures roster]           ─┼─→ [PI4: README + cleanup]
[PI3: scripts/check-fitness.sh]          ─┘
                                                ↓
                                  (optionally) [PI5: scripts/shape.sh]
                                                ↓
                                  (optionally) [PI6: intake-extraction skill]
```

PI1–PI3 are independent and parallelizable. PI4 depends on all three. PI5–PI6 are optional and can be skipped.

### [ ] PI1 — Ship 7 shape skeletons in `templates/`

Each skeleton is a self-contained `app/page.tsx` candidate that renders the chosen shape with placeholder content. Copy a skeleton into `app/page.tsx` to start a build in ~5 seconds.

**Files:** `templates/sequential.tsx`, `templates/dashboard.tsx`, `templates/stream.tsx`, `templates/conversation.tsx`, `templates/browse.tsx`, `templates/compare.tsx`, `templates/editor.tsx`.

**Interface contract:** Each file exports `default function Page()` and is drop-in-replace for `app/page.tsx`. Self-contained — no imports from `components/`, `lib/`, or other templates. State, helpers, and components live inline.

**Acceptance criteria:**
- 7 files exist under `templates/`, one per shape named in `CLAUDE.md`.
- Each renders a clearly-shaped placeholder version (3 phases for Sequential, KPI row + chart for Dashboard, message thread + composer for Conversation, etc.).
- Each uses the `DESIGN.md` typography scale, color tokens, spacing rhythm.
- Each pulls user context from a fixture (after PI2 ships) — until then, hard-coded persona placeholder works.
- Each `pnpm check`s clean when copied into `app/page.tsx`.

**Check:** Both must pass:

*Compiles:*
```bash
for shape in sequential dashboard stream conversation browse compare editor; do
  cp "templates/$shape.tsx" app/page.tsx
  pnpm check || { echo "FAIL typecheck: $shape"; exit 1; }
done
```

*Renders + contains user context:* (with dev server running once per shape)
```bash
for shape in sequential dashboard stream conversation browse compare editor; do
  cp "templates/$shape.tsx" app/page.tsx
  pnpm dev > /tmp/d.log 2>&1 &
  PID=$!; sleep 5
  body=$(curl -sS http://localhost:3000)
  echo "$body" | grep -q "$(node -e "console.log(require('./templates/_personas').defaultPersona.name)")" || { echo "FAIL: $shape"; kill $PID; exit 1; }
  kill $PID; sleep 1
done
git checkout app/page.tsx
```

Both exit 0 → done.

**Error cases:**
- A template imports from `@/components` or `@/lib` → strip; templates are self-contained.
- A template uses lorem ipsum → replace with realistic content.
- A template overflows `max-w-2xl` for a Sequential shape → narrow it; `DESIGN.md` governs.

**Doc impact:** Update `CLAUDE.md` § "Layout" to name `templates/`.

---

### [ ] PI2 — Persona fixtures roster

A single file with 6 named personas across multiple audience types (operators, buyers, partners, internal users). Templates pull from it; live builds pull from it.

**Files:** `templates/_personas.ts` (underscore prefix to keep it adjacent to templates without being a template itself).

**Interface contract:**
```ts
export type Persona = {
  name: string;        // First Last
  role: string;        // "owner, Connect Roasters" / "buyer, repeat customer" / "developer, integration partner"
  audienceType: "operator" | "buyer" | "partner" | "internal" | "other";
  context: string;     // city, ST · scale · tier-or-equivalent
  reaches_for: string; // what they use today
  says_to_self: string; // the 11pm quote
  value_axis: string;  // "hours returned" | "dollars unblocked" | "errors caught" | etc.
};

export const personas: Persona[];
export const defaultPersona: Persona;  // = personas[0]
```

**Acceptance criteria:**
- 6 personas exist, spanning at least 3 distinct `audienceType` values.
- Names + scope feel observed, not generated.
- Each persona has a specific `value_axis` (the unit their press release is measured in).
- Each `says_to_self` is a one-liner specific enough to ground a press release.
- File is importable as `import { personas, defaultPersona } from "@/templates/_personas";`

**Check:** `pnpm check` exits 0; template files (PI1) successfully import and reference `defaultPersona`.

**Error cases:**
- Generic names ("John Doe," "Acme Store") → reject; replace with real-feeling.
- Two personas in the same audienceType + role → swap one.
- A persona's `says_to_self` is generic ("growing pains") → rewrite specific.
- All 6 are operator-type → broaden; the framework is audience-agnostic.

**Doc impact:** Reference `templates/_personas.ts` from `CLAUDE.md` § "Do" as the source of user context.

---

### [ ] PI3 — `scripts/check-fitness.sh`

A bash script that runs the *mechanizable* fitness checks against `app/page.tsx` and reports pass/fail per check. Visual checks remain visual; this is for the cheap ones.

**Files:** `scripts/check-fitness.sh`. Make executable.

**Interface contract:**
```bash
./scripts/check-fitness.sh           # check app/page.tsx
./scripts/check-fitness.sh --strict  # non-zero exit on any fail
```

**Checks (each binary, observable):**
1. **No lorem ipsum** — `grep -i "lorem\|ipsum"` returns no matches in `app/`.
2. **No `__PLACEHOLDER__` strings** — `grep "__[A-Z_]\\+__"` returns no matches.
3. **No round-thousand numbers without commas** — heuristic flag.
4. **One route only** — `find app -name "page.tsx" -o -name "route.ts" | wc -l` exactly 1.
5. **No backend code** — `[ ! -d app/api ]`.
6. **TypeScript clean** — `pnpm check` exits 0.
7. **Tailwind class soundness** — no empty `className=""`.

**Acceptance criteria:**
- Script exists and is executable.
- Running on the current holding page passes all 7 checks.
- Seeding a violation (e.g., `echo "lorem ipsum" >> app/page.tsx`) flips the corresponding check red.
- Output is one line per check: `[✓] no lorem ipsum` or `[✗] no lorem ipsum — found in app/page.tsx:42`.

**Check:** Clean repo → exits 0 with 7 green. Seed a violation → exits non-zero with the matching red.

**Error cases:**
- Over-eager regex → loosen.
- Under-tight regex → tighten.
- GNU-only flags → swap for BSD-portable.

**Doc impact:** Reference `scripts/check-fitness.sh` from `GOAL.md` § "Fitness function" as the cheap-check half.

---

### [ ] PI4 — README + cleanup

Two-paragraph README, drop the lingering `pnpm-workspace.yaml` (build-allowlist can move into `.npmrc` or get re-approved at install).

**Files:** `README.md`, delete `pnpm-workspace.yaml`.

**Acceptance criteria:**
- README ≤ 25 lines, names the project's purpose, the five-file spec, and `pnpm install && pnpm dev`. No marketing copy.
- `pnpm-workspace.yaml` is gone.
- `pnpm install` from a fresh clone works without warnings.

**Check:**
```bash
rm -rf node_modules && pnpm install 2>&1 | tail -5  # should be clean
pnpm dev &
curl -sS -o /dev/null -w "%{http_code}" http://localhost:3000  # → 200
```

**Error cases:**
- Removing `pnpm-workspace.yaml` makes `pnpm install` warn → restore or move `allowBuilds` to `.npmrc`.
- README references `templates/` before PI1 ships → reorder.

**Blocked by:** PI1, PI2, PI3.

---

### [ ] PI5 — `scripts/shape.sh` shape switcher (optional)

Plain shell script — not a Claude Code skill — that copies a template into `app/page.tsx` with a safety guard.

**Files:** `scripts/shape.sh`. Make executable.

**Interface contract:**
```
./scripts/shape.sh <name>     # cp templates/<name>.tsx app/page.tsx
./scripts/shape.sh --list     # list available shape names
./scripts/shape.sh --current  # print which shape app/page.tsx most closely matches
```

**Behavior:**
- Resolves `name` against the files in `templates/` (excluding `_*`).
- If `app/page.tsx` is modified vs `git HEAD` and not the current holding page, refuses without `--force`.
- After copy, runs `pnpm check` and reports.

**Acceptance criteria:**
- `./scripts/shape.sh dashboard` copies + checks.
- `./scripts/shape.sh nonexistent` exits non-zero with a list of valid shapes.
- Refuses to overwrite a dirty `app/page.tsx` without `--force`.
- `./scripts/shape.sh --list` prints the 7 shape names.
- Portable across macOS Bash 3.2.

**Check:** See prior PLAN.md — three-test loop unchanged.

**Blocked by:** PI1. **Optional.**

---

### [ ] PI6 — Intake-extraction skill (optional)

A Claude Code skill at `.claude/skills/intake/SKILL.md` that takes a conversation transcript and produces a structured intake at `intake/<case>.md` matching the `INTAKE.md` schema.

**Files:** `.claude/skills/intake/SKILL.md`.

**Interface contract:**
```
/intake <path-to-transcript.md>   # produce intake/<derived-slug>.md
/intake --paste                   # accept transcript via stdin/paste
```

**Behavior:**
- Reads the transcript and `INTAKE.md` schema.
- Extracts each required + useful field.
- Tags every extracted field with `VERIFIED` (quoted verbatim), `INFERRED` (reasoning chain stated), or `GAP` (not in transcript).
- Surfaces the GAPs to the operator before writing `intake/<case>.md`.
- After GAP fills, writes the structured intake.
- Does NOT auto-write `GOAL.md` from intake — that's a separate human-driven step.

**Acceptance criteria:**
- `/intake` works on a sample transcript.
- Every extracted field carries a confidence tag.
- GAPs are surfaced as questions before the file ships.
- Output matches the `INTAKE.md` schema byte-for-byte (fields in expected order).

**Check:** Feed it a synthetic transcript with 4 known facts and 2 deliberate gaps. The output should mark the 4 facts as VERIFIED with verbatim quotes, the 2 gaps as GAP, and surface them as questions.

**Blocked by:** None. **Optional** — `intake/<case>.md` can be written by hand for the first few cases.

---

## Runtime work (during a live build)

These phases live in the repo for the day a real case lands. Same DAG as before. Forward-looking; nothing here is touched tonight.

### Dependency DAG (runtime)

```
[P0: Fill intake/<case>.md from the conversation]
            ↓
[P1: Write GOAL.md from intake (press release + state shape + fitness checks)]
            ↓
[P2: Render first view of chosen shape]
            ↓
[P3..Pn: Render remaining views/sections]
            ↓
[P_final: Read fitness function aloud, write the report]
```

### [ ] P0 — Fill `intake/<case>.md` from the conversation

**Files:** `intake/<case>.md` (new file per build, slug from the case).

**Acceptance criteria:**
- Every required field from `INTAKE.md` is filled, GAP'd, or both.
- Every claim is tagged `VERIFIED` (quoted from the conversation), `INFERRED` (reasoning stated), or `GAP` (not in conversation).
- The operator has filled (or knowingly left) every GAP before P1 starts.

**Check:** Read the intake aloud. If every line is either quoted-from-conversation or marked GAP, it's done.

---

### [ ] P1 — Write GOAL.md from intake

**Blocked by:** P0.

**Files:** `GOAL.md`.

**Acceptance criteria:**
- Press-release block names a specific persona — first + last name, role, scope, geography, tier.
- Pain is in *user voice* — first-person, with the value-axis quantified (hours / dollars / errors / etc.).
- Six-month outcome is one sentence the user would say aloud.
- **State shape** field is filled with a named shape from `CLAUDE.md` + one-sentence justification grounded in the press release.
- Fitness checks (6–10) are written, binary, observable.

**Check:** Read the press release aloud. If it could be a real launch quote, it's done. State shape named with justification.

**Error cases:**
- Intake had GAPs that haven't been filled → stop and ask.
- Press release implies an ongoing surface but you picked Sequential → reconsider.

---

### [ ] P2 — Render the first view of the chosen shape

**Blocked by:** P1.

**Files:** `app/page.tsx`.

**Fast path:** `cp templates/<shape>.tsx app/page.tsx` (or `./scripts/shape.sh <name>` if PI5 shipped), then edit content to match `GOAL.md`. Saves ~5 minutes vs cold-writing JSX.

**Acceptance criteria:**
- Load-bearing fact from the press release is the hero.
- Plain-English context is one paragraph.
- Primary affordance per the layout pattern is visible and named for user intent.
- User context in the eyebrow (pulled from `templates/_personas.ts`).
- `scripts/check-fitness.sh` exits 0 on the cheap checks.

**Check:** First view renders. First 2–3 visual fitness checks green. `pnpm check` exits 0.

---

### [ ] P3..Pn — Render the remaining views/sections

**Blocked by:** P2.

**Acceptance criteria (per phase):**
- Each new view/section honors the `DESIGN.md` layout pattern.
- Each flips at least one fitness check `[ ]` → `[x]`.
- User identity continuous across views/sections.
- Escape hatch visible per the shape's rules.

---

### [ ] P_final — Read the fitness function aloud, write the report

**Blocked by:** P3..Pn (or earlier stopping condition).

**Files:** `PLAN.md` § Completed.

**Acceptance criteria:** Report uses the exact format from `GOAL.md` § "When to stop — the report."

---

## Design Decisions Log

- **`useState` over routing** — all views live in one component.
- **No AI SDK, no test runner, no design-system npm** — stripped from base template; UI surface only.
- **State shape is first-class** — picked from a menu of 7, per press release.
- **Shape skeletons live in `templates/` (root)** — keeps `app/` clean of pre-build infra. Templates self-contained.
- **Persona fixtures live in `templates/_personas.ts`** — pre-build infra, not app code. Personas span audience types (operator / buyer / partner / internal / other).
- **Cheap fitness checks are bash-grep**, not vitest — the prototype has no test runner.
- **`INTAKE.md` is upstream of `GOAL.md`** — the framework gained an explicit input schema so the press release stops being conjured from thin air.
- **Audience-agnostic naming** — the repo is `spf`, not `merchant-prototype`. The factory makes prototypes for any audience; the *content* names who the user is.

## Completed

(Move phases here when done. Newest at top. Include commit SHA + ending fitness score.)

- ~~**P0** — Scaffold spf, write spec quintet (INTAKE + CLAUDE + GOAL + DESIGN + PLAN). Stripped base-template-web heavy bits. Inherited goal-md + mili:plan. Generalized to support 7 state shapes. Audience-agnostic naming. *Initial fitness score: `0/_`.*~~
