# Exercise 4 — BA-led MVP / PoC slice (10 minutes)

**Duration:** 10 minutes (individual or pairs)  
**Prerequisite:** Structured spec from Exercise 1 or 2  
**Output:** Completed `../templates/mvp-poc-slice-template.md` for a 2-week validation window

## Objective

Practice defining a **time-boxed slice** from a structured spec — hypothesis, smallest testable scope, and different success signals for PoC vs production.

## Steps

1. Open your structured spec (Exercise 1 or 2 output).
2. Copy the checklist prompt below into your AI tool **or** fill the template manually.
3. Complete at least: hypothesis, 3 slice IN items, 2 OUT items, PoC vs MVP choice, 2 success signals.
4. Link at least **two parent spec IDs** (RULE-##, OUT-##) in the traceability table.
5. **60-second share:** name one thing you deliberately left **out** of the slice.

---

## Copy-paste — Step 1: Slice framing (paste into AI or notes)

```text
You are assisting a Business Analyst defining a 2-week PoC/MVP slice.

Use ONLY the structured specification below. Do not invent policy, limits, or integrations.

Tasks:
1. Propose ONE falsifiable hypothesis (H-01) for a PoC OR MVP slice.
2. List the smallest testable slice: 3 IN-SLICE items and 3 OUT-SLICE items with reasons.
3. State whether this should be PoC (learn) or MVP (minimum value) and why in 2 sentences.
4. Draft 2 success signals with separate PoC threshold vs production threshold.
5. List 3 open questions that would block kickoff (Q-P-##).

Label every item Grounded / Inferred / Invented. Cite parent spec IDs.

STRUCTURED SPEC:
[paste your Exercise 1 or 2 spec here]
```

---

## Copy-paste — Step 2: Challenge the slice (optional, 3 min)

```text
Review the PoC/MVP slice below as a skeptical engineering lead.

- Name 2 scope-creep risks
- Name 1 thing that should be manual/fake in a 2-week window
- Name 1 success signal that is not measurable in 2 weeks and suggest a shorter proxy

Do not expand scope. Cite slice IDs.

SLICE:
[paste your filled mvp-poc-slice-template.md sections 1–6]
```

---

## Copy-paste — Step 3: Stakeholder one-pager (optional homework)

```text
From the slice below, write a 150-word stakeholder email that includes:
- Hypothesis in plain language
- What we will NOT do in 2 weeks (OUT-P items)
- What we need from Sales/Legal/Support (max 3 bullets)
- Readout date placeholder

No technical jargon.

SLICE:
[paste sections 1, 2, 4, 6]
```

---

## Manual path (no AI)

Copy `../templates/mvp-poc-slice-template.md` to `mvp-poc-slice-[your-name].md` and fill sections 1–6 by hand using the subscription pause spec or your domain.

---

## Success criteria

- Slice is **smaller** than full feature scope (≥ 2 OUT-P items prove it)
- Hypothesis is **falsifiable** (could fail and teach something)
- Success signals differ **PoC vs production** thresholds
- At least 2 parent spec IDs in traceability table

## Facilitator debrief (2 min)

- Who cut billing integration from the slice? Why?
- Who labeled MVP but had only learning signals? (coaching moment)
- Which OUT item would Sales push back on?

See slide **"Exercise 4 — MVP / PoC slice"** in `slides.md`.
