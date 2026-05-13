# Intake — example-tax-threshold

> Source: synthetic example illustrating the intake → press-release flow
> Captured by: spf scaffold author, 2026-05-12

## 1. Problem statement

**Case-giver:** PM at a commerce platform

> "Independent roasters scaling into multi-state e-commerce keep getting blindsided by sales-tax-nexus thresholds. They cross them, owe back-tax, scramble. Design a surface that helps them stay ahead of this without becoming a tax expert."

[VERIFIED — synthetic prompt, 2026-05-12]

## 2. Audience type

`operator`

[VERIFIED — case-giver said "roasters" → operators running stores]

## 3. The named user

- **Name:** Caleb Benoit
- **Role:** owner, Connect Roasters
- **Scope:** Cincinnati, OH · $1.4M GMV/yr · Shopify Plus
- **Reaches for today:** State Department of Revenue websites, an out-of-date spreadsheet, an occasional CPA call he can't afford to make every threshold.

[INFERRED — the case-giver named a *category* ("independent roasters"); the persona is drawn from `templates/_personas.ts § Caleb Benoit` to ground the surface]

## 4. Pain in user voice

> "Last year, every time I crossed a new tax threshold in a new state, I lost an entire weekend reading state-by-state PDFs and second-guessing my own filings."

**Quantum:** 1 weekend per state-threshold crossed · ~4 states/yr · ~16 weekend-hours/yr in tax stress

[INFERRED — derived from "roasters keep getting blindsided… scramble" + plausibly-observed cadence]

## 5. Six-month outcome (press release seed)

> "Last year I lost weekends to tax thresholds. This year Shopify caught the threshold a month before I hit it, walked me through registration in 15 minutes, and now files for me automatically. I got my weekends back."

[INFERRED — reasoning chain: pain (weekends lost to research) → solution shape (anticipation + guided setup + automation) → outcome (weekends returned, expressed in time)]

## 6. Value axis

`time` — specifically, **weekend-hours returned per month / quarter / year**.

[INFERRED — the pain was expressed in time ("entire weekend") and the outcome is expressed in time ("got my weekends back"). Time is load-bearing.]

## 7. Domain context

Shopify admin — the merchant-facing back-office surface where merchants run their store, configure tax settings, and review compliance status.

[VERIFIED — "commerce platform" + roaster context implies Shopify admin]

## 8. Numbers (load-bearing)

- **$100K** — Pennsylvania economic-nexus threshold. [VERIFIED — public statute, factual anchor]
- **47 days** — current pace puts Caleb 47 days from crossing PA. [INFERRED — synthetic illustrative number]
- **$97,840** — YTD PA sales for Connect Roasters. [INFERRED — synthetic illustrative number]
- **15 minutes** — claimed time-to-complete setup. [INFERRED — load-bearing claim in the press release]
- **4–6 states approaching threshold** — Caleb's broader watchlist. [INFERRED]

## 9. Stage / scale

Established Shopify store, 3+ years in business, $500K–$3M GMV/yr range. Plus or Advanced tier.

[INFERRED — case-giver said "scaling into multi-state e-commerce"; Plus tier implied by GMV range]

## 10. Existing tools

- **State DOR websites** — primary source of truth today, but each state's portal is different and unfriendly.
- **Spreadsheet** — Caleb maintains a manual nexus tracker; two months out of date by his own admission.
- **CPA on retainer (loose)** — affordable for annual filings, not for every-threshold consultation.

## 11. Geography / regulatory edges

US-only. 50-state sales-tax jurisdictional mess. Each state has its own economic-nexus rules ($100K / 200 transactions / both / either). Some have local jurisdictions (county, city) layered on. Cross-state sales trigger registration obligations in the buyer's state.

[VERIFIED — public regulatory facts]

## 12. Named stakeholders

- **Pennsylvania DOR** — the registrar Caleb would file with for PA.
- **Caleb's CPA** — fallback expert, used sparingly.
- **(GAP)** — does Shopify have an existing tax-partner network (Sovos, Avalara, etc.) Caleb would route through? [Worth asking the case-giver.]

## 13. Failure modes the case-giver named

- *(No explicit failure-mode call-outs in the synthetic case.)* [GAP — a real real-interview prompt would name "most candidates skip the cross-border / B2B / exemption-certificate edge"; ask before assuming.]

## 14. Constraints (explicit cuts)

- *(No explicit constraints in the synthetic case.)* [In practice, real-interview cases often constrain: "don't try to solve onboarding," "stay US-only first pass," etc. — ask.]

## Open GAPs (block GOAL.md write)

- **Failure modes (#13):** what does the case-giver expect to break? Ask: *"What's the seam most candidates miss on this case?"*
- **Constraints (#14):** what's explicitly out of scope for this pass? Ask: *"Anything you'd want me to not solve in the first cut?"*
- **Partner routing (#12):** is there an existing tax-partner integration to route through, or am I solving end-to-end? Ask before building the "automated filing" affordance — it's a different shape if a partner does the work.

---

**Status:** sufficient to kick off `GOAL.md` for an *illustrative* build. For a real case, fill the three GAPs above before P1.

**Translated to `GOAL.md`:** see the current `GOAL.md § The press release` — that block is this intake's field 5, made canonical.
