# DESIGN.md — merchant-prototype

> The aesthetic and experience covenant for the merchant-facing surface. Polaris-flavored, but rendered in Tailwind. The Polaris npm package is not installed — we mimic the language with utilities.

## One-line thesis

> *The merchant's surface should feel like a calm, well-edited operating console — the kind of tool the merchant trusts at 2am the night before a launch. Not a marketing landing page. Not a startup growth-hacked dashboard. A working bench.*

## Voice & POV

- **Tone:** Plain, confident, direct. Friendly without being chirpy. The voice of someone who has done this before and isn't going to make the merchant feel small for not knowing.
- **Person:** Second person ("You're 47 days from…"). Never first-person plural ("We've detected…"). The merchant is the operator; the product is the assistant.
- **Vocabulary:** Use *merchant words*, not legal/PM words.

On-voice examples:

- ✓ *"You're 47 days from crossing the Pennsylvania sales tax threshold."*
- ✓ *"This usually takes 15 minutes. Most of it is waiting for confirmations."*
- ✓ *"Hours you got back this month: 6.2"*
- ✗ *"Compliance nexus event detected."*
- ✗ *"Streamline your tax workflow."*
- ✗ *"We've identified an opportunity to enhance your tax posture."*

When in doubt: would a smart friend who happens to know tax say it that way? If no, rewrite.

## Typography

Polaris-flavored sans, system fallback:

- **Sans:** Inter (via `next/font/google`). Equivalent of Polaris's SF Pro / Helvetica Neue stack.
- **Mono:** ui-monospace, SFMono-Regular, Menlo, Monaco. Used only for code-like values (dollar amounts, dates, IDs) — never for body copy.
- **Scale:** Tailwind defaults, with these prescribed sizes for the surface:
  - Display number (hero metrics): `text-5xl` / `font-semibold` / `tracking-tight`
  - Page heading: `text-2xl` / `font-semibold` / `tracking-tight`
  - Section heading: `text-base` / `font-semibold`
  - Body: `text-sm` / `leading-relaxed`
  - Eyebrow / label: `text-xs` / `font-medium` / `uppercase` / `tracking-widest` / `text-zinc-500`
- **Line height:** body is `leading-relaxed`; headings are `leading-tight`.

## Color

Zinc-based neutrals, single accent. No theme switcher, no dark mode — Polaris admin runs predominantly light.

- **`ink`** — primary text. `text-zinc-900`.
- **`muted`** — secondary text, labels. `text-zinc-600`.
- **`whisper`** — eyebrow labels, captions. `text-zinc-500`.
- **`paper`** — page background. `bg-zinc-50`.
- **`surface`** — cards, panels. `bg-white`.
- **`border`** — hairlines. `border-zinc-200`.
- **`accent`** — primary action / merchant-positive signal. `bg-emerald-600` / `text-emerald-700`. Reserved for action affordances and time-returned signals.
- **`warn`** — threshold approaching / attention. `bg-amber-50` / `text-amber-800` / `border-amber-200`. Never red. Red is for *broken*, not *approaching*.
- **`signal`** — broken / blocked. `bg-red-50` / `text-red-700`. Use sparingly; merchants associate red with audits.

Color rules:
- **Accent never appears as decoration.** Only on action affordances, status badges, and the hours-returned visual.
- **No gradients.** Polaris doesn't gradient; we don't gradient.
- **No shadows beyond `shadow-sm`** on cards. Tax merchants don't trust floating elements.

## Spacing & density

- **Base unit:** 4px (Tailwind default). Use the multiples — `1`, `2`, `3`, `4`, `6`, `8`, `12`, `16`.
- **Page padding:** `px-6` on mobile, `px-8` on `sm:`, container `max-w-2xl` centered.
- **Card padding:** `p-6` standard, `p-8` for the hero card.
- **Card gap:** `gap-4` between cards in a stack; `gap-8` between major sections.
- **Density:** breathing room over compression. The surface should never feel like a form.

## Motion

The surface barely moves. Motion is reserved for clear state transitions, never for decoration.

- **Default transition:** `transition-colors duration-150` on interactive elements.
- **State transitions** (default → mid-flow → done): no fade, no slide. Replace the content. Immediate.
- **What never animates:** typography, color of static text, numbers (a hours-returned number doesn't count up — it's just there).
- **No `framer-motion`.** No `react-spring`. No `animate-pulse` except on a loading skeleton if one is genuinely needed.

## Component vocabulary

The surface is built from this small set:

- **`Card`** — a `bg-white`, `border-zinc-200`, `rounded-xl`, `shadow-sm`, `p-6` container. Default frame for any chunk of content.
- **`HeroNumber`** — large display number paired with a one-line caption. *"47" / "days until Pennsylvania threshold"*.
- **`StatusBadge`** — small pill with icon + label. Variants: `warn` (amber), `accent` (emerald), `signal` (red), `neutral` (zinc).
- **`PrimaryButton`** — `bg-zinc-900 text-white rounded-lg px-4 py-2 font-medium hover:bg-zinc-800`. The action affordance.
- **`SecondaryButton`** — `bg-white border-zinc-300 text-zinc-700 rounded-lg px-4 py-2 font-medium hover:bg-zinc-50`. The escape hatch.
- **`EscapeLink`** — plain underlined link in `text-zinc-500 hover:text-zinc-700 text-sm`. Always available in flows > 1 step.
- **`Step`** — numbered item with label + sublabel + status. Used for the mid-flow registration steps.
- **`HoursChart`** — a small inline visual showing hours-returned over the last 4 weeks. Plain bars, no axis labels, captioned with the total.

Things *not* in the vocabulary:

- Modals. If something needs a decision, it gets a state, not a popup.
- Tooltips. If something needs explaining, the surface explains it inline.
- Toasts. The merchant sees state, not notifications.
- Tabs. If we need tabs, we've packed too much into one surface.
- Avatars, decorative icons, stock illustrations. The surface is data and language.

## Reference shots (mental — not linked)

- **Shopify admin Home** — overall density and Card rhythm.
- **Stripe Dashboard** — typography weight pairing, hairline borders, restraint with color.
- **Linear** — eyebrow labels, monochrome with one accent.

This surface is *not*:

- A Bento-grid marketing landing page
- A SaaS-with-an-illustrated-mascot dashboard
- A dark-mode-by-default developer tool
- A Salesforce-density admin grid

## Anti-patterns

- Lorem ipsum. Ever.
- Generic icon clutter (lucide / heroicons used as decoration rather than affordance).
- Stat cards with arrows ("↑ 12%"). We frame in *hours returned*, not deltas.
- Emoji in body copy. Allowed sparingly in a single eyebrow label if it serves the voice.
- Calendars, date pickers, or anything that asks the merchant to *configure*. The surface recommends; the merchant accepts or escapes.
- Multiple competing CTAs. One primary action per state. One escape. That's it.

## The smell test

Before any visual change ships, hold it next to this prompt:

> *"Would a coffee roaster who runs their store from a laptop on their kitchen counter at 11pm trust this screen?"*

If the answer is "they'd squint and click away," the screen is wrong — even if every rule above is satisfied.
