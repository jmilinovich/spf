# INTAKE-WALKTHROUGH.md — how to run the intake conversation

> Pre-interview cheat sheet. Keep this open in a side window during a problem-scoping call (Crawford-style or otherwise). The goal: walk out with the 7 required fields from `INTAKE.md` crisp enough that `/spf:intake` can parse the transcript or paste into `intake/<slug>.md` without fabricating.
>
> Schema lives in `INTAKE.md`. Parser lives in the `/spf:intake` skill. This file is what you read *before* the call.

## The 7 required fields — and the canonical question for each

| # | Field | Question to ask | Why it matters |
|---|---|---|---|
| 1 | Problem statement (verbatim) | *"Before I dig in — say the problem one more time, in one sentence?"* | Becomes the canonical VERIFIED quote. Don't paraphrase; quote. |
| 2 | Audience type | *"Who is this FOR? An operator running their business? A buyer? A partner? Someone internal?"* | Operator / buyer / partner / internal — wildly different surfaces. |
| 3 | Named user | *"Can you put a name to this person? Where are they, what scale, what tier?"* | *"A merchant"* is GAP. *"Caleb, Cincinnati, $1.4M GMV, Shopify Plus"* is VERIFIED. |
| 4 | Pain in user voice (quantified) | *"When does this hurt the worst — what's the 11pm-Sunday moment?"* → *"How much time / money / how many [units] is it costing them?"* | The press release sentence depends on the quantum. |
| 5 | Six-month outcome | *"If we built this and it worked, what would [persona] say to a friend six months from now?"* | This IS the press-release seed. |
| 6 | Value axis | *"What's success measured in? Time? Dollars? Errors avoided? Decisions made faster?"* | Drives the fitness function. Pick what the interviewer used, not your default. |
| 7 | Domain context | *"Does this live in the Shopify admin? On the storefront? In a partner dashboard?"* | Usually contextually obvious but force a yes. |

## Three live-conversation moves

1. **Open the aperture.** Let the interviewer talk. *"Walk me through the problem like I'm a new hire."* Don't jump to solutions.
2. **Drill the seven.** For each field still loose, ask the targeted question above. Take notes — quotes become VERIFIED.
3. **Reflect back.** Read your understanding aloud: *"So just to lock this — [persona] is [doing X], they're at [quantum], what would unblock them is [outcome]. Did I get the shape right?"* The reflect-back is what locks the intake.

## Anti-patterns

- **Solution stampede.** Interviewer says *"merchants struggle with X"* and you immediately reach for a template. Resist for 90 more seconds.
- **Paraphrase-as-VERIFIED.** Don't write *"Mike said merchants find taxes confusing"* — write the verbatim quote.
- **Skipping the reflect-back.** Without it, the interviewer never confirms; you build on a hallucination.
- **Drilling without listening.** The 7 questions are a backstop, not a script. If the interviewer is mid-thought, don't interrupt to hit field 4.

## Stop condition

All 7 required fields are crisp when:

1. You can quote the interviewer's exact words for the problem statement (field 1).
2. You can name the persona specifically (field 3).
3. You have at least one quantified number (field 4 or 8).
4. You can speak the 6-month press release in one sentence (field 5).

If all four are true, **stop interviewing and start building**.

## After the call

Copy the transcript (or your notes) to clipboard, then run `/spf:intake` and paste. The skill will:

1. First-pass-parse the transcript into the `INTAKE.md` schema (VERIFIED / INFERRED / GAP per field).
2. Run an AskUserQuestion grilling loop to fill the GAPs and confirm the weak INFERREDs.
3. Auto-write `intake/<slug>.md`.
4. Ask via AskUserQuestion whether to continue to `/spf:generate`, open the intake / `GOAL.md`, or stop.

See `INTAKE.md` for the schema this walkthrough is designed to capture.
