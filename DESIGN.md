# DESIGN.md — spf

> The aesthetic and experience covenant for the user-facing surface. The default styling here is a clean, neutral admin-tool aesthetic (Inter + zinc + emerald) — re-tune this file when a case calls for a different visual register (consumer warmth, dev-tool dark mode, B2B density, etc.).

## One-line thesis

> *The user's surface should feel like a calm, well-edited operating console — the kind of tool the user trusts at 2am the night before something matters. Not a marketing landing page. Not a growth-hacked dashboard. A working bench.*

## Voice & POV

- **Tone:** Plain, confident, direct. Friendly without being chirpy. The voice of someone who has done this before.
- **Person:** Second person (*"You're 47 days from…"*). Never first-person plural (*"We've detected…"*).
- **Vocabulary:** The user's words, not jargon. Domain-specific terms only when the user uses them.

On-voice (examples from a Tax / merchant case — re-tune per intake):
- ✓ *"You're 47 days from crossing the Pennsylvania threshold."*
- ✓ *"This usually takes 15 minutes. Most of it is waiting for confirmations."*
- ✓ *"Hours you got back this month: 6.2"*
- ✗ *"Compliance nexus event detected."*
- ✗ *"Streamline your tax workflow."*

When in doubt: would a smart friend who happens to know the user's domain say it that way? If no, rewrite.

## Typography

- **Sans:** Inter (via `next/font/google`). System fallback. Re-pick per project if the brand demands.
- **Mono:** ui-monospace stack. Only for code-like values (identifiers, currency, dates) — never for body copy.
- **Scale:**
  - Display number (hero metrics): `text-5xl font-semibold tracking-tight`
  - Page heading: `text-2xl font-semibold tracking-tight`
  - Section heading: `text-base font-semibold`
  - Body: `text-sm leading-relaxed`
  - Eyebrow / label: `text-xs font-medium uppercase tracking-widest text-zinc-500`

## Color

Zinc-based neutrals, single accent. Default light — admin tools run light, dev tools run dark. Switch per intake.

- **`ink`** primary text `text-zinc-900` · **`muted`** secondary `text-zinc-600` · **`whisper`** eyebrow `text-zinc-500`
- **`paper`** page bg `bg-zinc-50` · **`surface`** cards `bg-white` · **`border`** hairlines `border-zinc-200`
- **`accent`** action / positive signal `bg-emerald-600` / `text-emerald-700`
- **`warn`** approaching threshold `bg-amber-50` / `text-amber-800` / `border-amber-200` — never red
- **`signal`** broken `bg-red-50` / `text-red-700` — use sparingly

Rules: accent never decorates — only on action affordances, status badges, positive metrics. No gradients. No shadows beyond `shadow-sm`.

## Spacing & density

Base unit 4px. Page padding `px-6` mobile, `px-8` `sm:` and up. Card padding `p-6`, stack gap `gap-4`. Container width by state shape (see below). Breathing room over compression — the surface should never feel like a form.

## Responsive defaults

Multi-column grids must collapse to single column on narrow viewports. The convention:

- 3-column layouts (Dashboard hero row, Compare cards): `grid-cols-1 md:grid-cols-3`
- 4-column layouts (Editor sidebar + content): `grid-cols-1 md:grid-cols-4` + `md:col-span-N` on children
- 5-column layouts (Browse list + detail): `grid-cols-1 lg:grid-cols-5` + `lg:col-span-N` on children
- Text content uses `min-w-0` + `truncate` where overflow is possible

The viewport floor is ~360px (iPhone SE width). Any prototype must read cleanly there.

## Motion

The surface barely moves. Default `transition-colors duration-150` on interactive elements. State transitions replace content immediately — no fade, no slide. Numbers don't count up; they're just there. No `framer-motion`, no `react-spring`, no `animate-pulse` except on a true loading skeleton.

## Component vocabulary

Compose, don't expand.

- **`Card`** — `bg-white border border-zinc-200 rounded-xl shadow-sm p-6`. Default frame.
- **`HeroNumber`** — large display number + one-line caption. *"47" / "days until threshold"*.
- **`StatusBadge`** — pill with label. Variants: `warn` / `accent` / `signal` / `neutral`.
- **`PrimaryButton`** — `bg-zinc-900 text-white rounded-lg px-4 py-2 font-medium`.
- **`SecondaryButton`** — `bg-white border-zinc-300 text-zinc-700 rounded-lg px-4 py-2`.
- **`EscapeLink`** — `text-zinc-500 underline hover:text-zinc-700 text-sm`. Always available in flows > 1 step.
- **`Step`** — numbered item with label + sublabel + status. Sequential mid-flow.
- **`Toggle`** — labelled on/off control.
- **`InlineChart`** — small inline visual (bar / line / sparkline), plain Tailwind divs, no axis labels.
- **`MessageBubble`** *(Conversation only)* — user right-aligned `bg-zinc-900 text-white`, system left-aligned `bg-white border-zinc-200`.
- **`Composer`** *(Conversation only)* — input + send at the bottom of the page.
- **`ResultCard`** *(Browse only)* — compact card with thumbnail, title, one-line description, one badge.
- **`StreamCheckpoint`** *(Stream only)* — phase label + status (`waiting | running | done`) + one-line detail.

Not in the vocabulary: modals, tooltips, toasts, tabs, avatars, decorative icons, stock illustrations.

## Layout patterns

The state shape (per `GOAL.md`) implies the layout. Pick one — don't mix unless explicitly justified.

```
Sequential / single-shot          max-w-2xl
  eyebrow → hero → paragraph → [primary CTA] [escape link]
  in-component switch between views: default | midflow | done

Dashboard / continuous truth      max-w-5xl
  eyebrow + user context
  hero row of KPI cards
  support row: chart panel + side list
  refresh affordance, no done state

Stream / long-running             max-w-2xl
  hero status — "running for 42 min"
  vertical list of phases with status icons
  [pause]                          [escape link]

Conversation / back-and-forth     max-w-2xl
  message list (user right, system left)
  composer pinned bottom
  suggested follow-ups above composer

Browse / discovery                max-w-5xl
  search + filters across top
  result list (left) + detail pane (right)
  empty state when filters return nothing

Compare / pick among N            max-w-5xl
  question being decided in eyebrow
  N parallel cards, same rows
  one [pick] per option

Editor / live edits               max-w-3xl
  entity name in eyebrow + silent-save indicator
  fields / rich content
  escape link bottom-left
```

When mixing is justified (rare): Dashboard with one Stream panel; Browse with a Conversation refine-modal; Editor with a Compare row for before/after. Name the mix in `GOAL.md` § State shape with the justification.

## Smell test

> *"Would the named user, doing this from wherever they actually work, trust this screen?"*

For a coffee roaster on a kitchen-counter laptop at 11pm: would they squint and click away? For a back-office analyst at 9am with three monitors: would the screen waste their density? For a buyer on a phone in line at a store: would the surface respect their thumb?

If the answer is no — even if every rule above is satisfied — the screen is wrong.

## Anti-patterns

- Lorem ipsum. Ever.
- Generic icon clutter as decoration.
- Stat cards with arrows ("↑ 12%"). Frame in the user's value-axis (hours, dollars, errors, decisions), not in deltas.
- Emoji in body copy. Allowed sparingly in a single eyebrow if it serves the voice.
- Calendars, date pickers, configuration UIs. The surface recommends; the user accepts or escapes.
- Multiple competing CTAs in any view. One primary, one escape.
- A state shape that doesn't fit the press release. The shape follows the sentence; the page follows the shape.
- A design that bakes in assumptions about the user's domain. The framework is audience-agnostic; the *content* names the user.
