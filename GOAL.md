# GOAL.md — merchant-prototype

> The press release that the prototype is built backwards from. Working-backwards method — write what the merchant will say in six months, then render the surface that earns that sentence.

## The press release

**Write this section before touching `app/page.tsx`.** Replace the example below with the actual problem and merchant voice. The example is here to show the shape, not the substance.

---

> *"Last year, every time I crossed a new tax threshold in a new state, I lost an entire weekend reading state-by-state PDFs and second-guessing my own filings. This year, Shopify caught the threshold a month before I hit it, walked me through registration in 15 minutes, and now files for me automatically. I got my weekends back. I shipped two new SKUs in October instead of researching Pennsylvania sales tax."*
>
> — Caleb Benoit, owner, Connect Roasters (Cincinnati, OH)
> — Speaking about Shopify Tax · Threshold Anticipation

---

## What this means for the prototype

The page renders the moment Caleb's sentence is about — the *threshold-anticipation surface* in the Shopify admin. Three states:

1. **Default state.** Caleb has just logged into Shopify. The surface tells him, plainly, "you're 47 days from crossing the Pennsylvania sales tax threshold," with one paragraph explaining what that means in real English (no statute citations).
2. **Mid-flow state.** Caleb has clicked through. The surface shows him the registration steps for Pennsylvania, what Shopify will do for him versus what he has to do, and a 15-minute expected completion time.
3. **Done state.** Registration is complete. The surface confirms the threshold is now monitored, automatic filing is on, and shows the hours-returned-this-month visual.

## Job-to-be-done

The merchant is trying to **stay compliant with tax law in new states without losing weekends to it.**

## The merchant — be specific

- **Who:** Independent coffee roaster running an established Shopify store, growing into new states.
- **Stage:** Plus or Advanced tier; in business 3+ years; doing $500K–$3M GMV/yr.
- **Geography:** US-based, multi-state. Pennsylvania threshold is the *immediate* trigger; he has 4–6 other states approaching.
- **What he reaches for today:** A patchwork of state Department of Revenue websites, a CPA he can't afford to call for every threshold, and a spreadsheet that's two months out of date.

## Success criteria (falsifiable)

- [ ] A merchant lands on the page and within 5 seconds can name *which* state is the immediate concern and *how soon* they'll hit it.
- [ ] The plain-English explanation of "what is a nexus threshold" is one paragraph, no bullets, written like it came from a friend who happens to know.
- [ ] The mid-flow state never asks the merchant for information Shopify already has.
- [ ] The done state visually communicates *hours returned*, not abstract "compliance achieved."
- [ ] The page has a visible "go back to the old way" link in the mid-flow state. The escape hatch is a trust signal.
- [ ] The page renders the same merchant's name, store, and numbers across all three states. Continuity is the realism check.

## Non-goals — what this prototype does NOT try to do

- It does not render the full Shopify admin shell. Just the surface.
- It does not show every state in the US. One concrete state, in detail.
- It does not implement the actual filing. The "automatic filing" claim is asserted, not demonstrated.
- It does not handle multi-currency, B2B, or VAT. US sales tax only.
- It does not include settings, preferences, or configuration. The merchant doesn't choose; Shopify recommends.

## What the prototype is allowed to fake

- The threshold dollar amount and the days-to-threshold (use realistic numbers, e.g., Pennsylvania $100K, "47 days at current pace").
- The hours-returned chart data (small variance week-to-week, not a clean curve).
- The merchant's store branding (use a placeholder logo / store name from the merchant profile above).

## Stop conditions — when the press release is wrong

If rendering the three states reveals that:
- The merchant's stated pain isn't actually load-bearing, OR
- The proposed solution doesn't actually let them say the sentence, OR
- The "15 minutes" claim feels unsupportable given what the surface has to do

…then update this file *first* with a revised press release, then update the page to match. The disagreement is the feedback loop — surface it out loud.
