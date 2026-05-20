# Reflection Prompts

Used at three moments during the 2-hour session. Each prompt fits on one
slide; this file is the facilitator's pocket reference with usage notes and
expected answers.

## Prompt 1 — End of Part 4 walkthrough (slide 46)

**Time:** 3 minutes solo.

> *"Pick one element of the live app — a button, a chart, the search box,
> the comfort badge. Open the PRD, the spec, the matrix, and the QA
> recording. Find your element in each one. Be ready to share **one
> ambiguity** that should have been clearer in the spec. Was it the BA's
> job to catch it earlier?"*

### Expected answers

Past sessions have surfaced things like:

- *"The search box debounce is 250ms — but what about IME composition?"*
- *"The map says click-to-update — does click-and-drag also count?"*
- *"The comfort score is in Ukrainian — what about English fallback at low confidence?"*
- *"The clock format is HH:MM:SS — what about 12-hour locales?"*

### Facilitator notes

- Capture 2–3 ambiguities on the flip chart — these directly seed Part 5.
- If the room is shy, pick someone you saw star a line during the walkthrough.
- Resist the urge to *answer* the ambiguity. The point is recognizing it.

---

## Prompt 2 — During pair activity (slide 50)

**Time:** ongoing during the 15-minute pair work.

> *"At any point during the activity, ask yourselves: is this an open
> question, a non-goal, or a constraint? Each ambiguity belongs in
> exactly one section. Misplaced ambiguity is invisible ambiguity."*

### Expected answers

Common pair patterns:

| Pattern | Section it belongs in |
|---------|----------------------|
| "We won't ship time-zone selector" | Non-Goal |
| "Should it show at night?" | Open Question |
| "Header height stays under 64 px" | Constraint (in Impact / Risks) |
| "Reuse the existing forecast data" | What Changes |
| "Hydration drift is a known trap" | Risk |
| "What does the VP think about contrast?" | Open Question |

### Facilitator notes

- This prompt is in the room as a poster, not a slide — print it large.
- Ask each pair *"which one of those is hardest?"* during the walk-around.

---

## Prompt 3 — Pair activity debrief (slide 51)

**Time:** 60 seconds per pair, round-robin.

> *"Share **one** ambiguity your proposal caught **and** one open question
> you listed. We will capture them all on the flip chart — at the end of
> this session you walk out with a real Q-## list."*

### Expected answers

Real artifacts from past sessions:

- "Q-DAYLIGHT-02: visual at night?" with answer-style: *"hidden vs full bar"*
- "Q-DAYLIGHT-04: behavior on `/compare`?" with answer-style: *"one bar or three?"*
- "Q-DAYLIGHT-05: refresh cadence?" with answer-style: *"every 60s vs on focus"*

### Facilitator notes

- Run round-robin strictly — keep at 60 seconds per pair.
- Capture ambiguity-question pairs as `[ambiguity] → [Q-#]`.
- If a pair says they have no questions, gently push: *"What if the data source goes down?"*
- The flip chart photograph is a great post-workshop deliverable — share it on Slack.

---

## Prompt 4 — Closing round-robin (slide 59)

**Time:** 30 seconds per person.

> *"One thing you change Monday. A template you adopt, a guardrail line
> you add, a proposal habit you start. One small change beats one big
> plan."*

### Expected answers

- *"I'll start writing Open Questions on every story."*
- *"I'll add an FR- prefix to my next refinement."*
- *"I'll run our next refinement as a `proposal.md` instead of a meeting."*
- *"I'll suggest an ADR for the design system question we keep re-litigating."*
- *"I'll try `/opsx:explore` on a brownfield ticket this week."*

### Facilitator notes

- Stay tight on 30 seconds — pace matters, this is the closing energy.
- Echo and validate each commitment briefly: *"Great — that's a Q-## habit."*
- End on the thesis slide. Last words: *"AI made writing code cheap. You make
  knowing what to write valuable."*
