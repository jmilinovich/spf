# DESIGN.md — merchant-prototype

> The aesthetic and experience covenant for the merchant-facing surface. Polaris-flavored, rendered in Tailwind. The Polaris npm package is not installed — we mimic the language with utilities.

## One-line thesis

> *The merchant's surface should feel like a calm, well-edited operating console — the kind of tool the merchant trusts at 2am the night before a launch. Not a marketing landing page. Not a startup growth-hacked dashboard. A working bench.*

## Voice & POV

- **Tone:** Plain, confident, direct. Friendly without being chirpy. The voice of someone who has done this before.
- **Person:** Second person (*"You're 47 days from…"*). Never first-person plural (*"We've detected…"*).
- **Vocabulary:** Merchant words, not legal/PM words.

On-voice:
- ✓ *"You're 47 days from crossing the Pennsylvania threshold."*
- ✓ *"This usually takes 15 minutes. Most of it is waiting for confirmations."*
- ✓ *"Hours you got back this month: 6.2"*
- ✗ *"Compliance nexus event detected."*
- ✗ *"Streamline your tax workflow."*

When in doubt: would a smart friend who happens to know the domain say it that way? If no, rewrite.

## Typography

- **Sans:** Inter (via `next/font/google`). Polaris-flavored, system fallback.
- **Mono:** ui-monospace stack. Only for code-like values (dollar amounts, IDs, dates) — never for body copy.
- **Scale:**
  - Display number (hero metrics): `text-5xl font-semibold tracking-tight`
  - Page heading: `text-2xl font-semibold tracking-tight`
  - Section heading: `text-base font-semibold`
  - Body: `text-sm leading-relaxed`
  - Eyebrow / label: `text-xs font-medium uppercase tracking-widest text-zinc-500`

## Color

Zinc-based neutrals, single accent. No theme switcher, no dark mode — Polaris admin runs light.

- **`ink`** primary text `text-zinc-900` · **`muted`** secondary `text-zinc-600` · **`whisper`** eyebrow `text-zinc-500`
- **`paper`** page bg `bg-zinc-50` · **`surface`** cards `bg-white` · **`border`** hairlines `border-zinc-200`
- **`accent`** action / time-returned `bg-emerald-600` / `text-emerald-700`
- **`warn`** approaching threshold `bg-amber-50` / `text-amber-800` / `border-amber-200` — never red
- **`signal`** broken `bg-red-50` / `text-red-700` — use sparingly; merchants associate red with audits

Rules: accent never decorates — only on action affordances, status badges, time-returned. No gradients. No shadows beyond `shadow-sm`.

## Spacing & density

Base unit 4px. Page padding `px-6` mobile, `px-8` `sm:` and up. Card padding `p-6`, stack gap `gap-4`. Container width by state shape (see below). Breathing room over compression — the surface should never feel like a form.

## Motion

The surface barely moves. Default `transition-colors duration-150` on interactive elements. State transitions replace content immediately — no fade, no slide. Numbers don't count up; they're just there. No `framer-motion`, no `react-spring`, no `animate-pulse` except on a true loading skeleton.

## Component vocabulary

Compose, don't expand.

- **`Card`** — `bg-white border border-zinc-200 rounded-xl shadow-sm p-6`. Default frame.
- **`HeroNumber`** — large display number + one-line caption. *"47" / "days until Pennsylvania threshold"*.
- **`StatusBadge`** — pill with label. Variants: `warn` / `accent` / `signal` / `neutral`.
- **`PrimaryButton`** — `bg-zinc-900 text-white rounded-lg px-4 py-2 font-medium`.
- **`SecondaryButton`** — `bg-white border-zinc-300 text-zinc-700 rounded-lg px-4 py-2`.
- **`EscapeLink`** — `text-zinc-500 underline hover:text-zinc-700 text-sm`. Always available in flows > 1 step.
- **`Step`** — numbered item with label + sublabel + status. Sequential mid-flow.
- **`Toggle`** — labelled on/off control.
- **`HoursChart`** — inline bar visual, plain Tailwind divs, no axis labels.
- **`MessageBubble`** *(Conversation only)* — merchant right-aligned `bg-zinc-900 text-white`, system left-aligned `bg-white border-zinc-200`.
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
  eyebrow + merchant
  hero row of KPI cards
  support row: chart panel + side list
  refresh affordance, no done state

Stream / long-running             max-w-2xl
  hero status — "running for 42 min"
  vertical list of phases with status icons
  [pause]                          [escape link]

Conversation / back-and-forth     max-w-2xl
  message list (merchant right, system left)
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

> *"Would a coffee roaster who runs their store from a laptop on their kitchen counter at 11pm trust this screen?"*

If the answer is *"they'd squint and click away,"* the screen is wrong — even if every rule above is satisfied.

## Anti-patterns

- Lorem ipsum. Ever.
- Generic icon clutter as decoration.
- Stat cards with arrows ("↑ 12%"). Frame in *hours returned*, not deltas.
- Emoji in body copy. Allowed sparingly in a single eyebrow if it serves the voice.
- Calendars, date pickers, configuration UIs. The surface recommends; the merchant accepts or escapes.
- Multiple competing CTAs in any view. One primary, one escape.
- A state shape that doesn't fit the press release. The shape follows the sentence; the page follows the shape.
