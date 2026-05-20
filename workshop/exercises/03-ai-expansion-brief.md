# Exercise 3 — AI expansion brief

**Duration:** 15 minutes  
**Prerequisite:** Structured spec from Exercise 1 or 2 (not the vague email alone)

## Objective

Practice **grounded** AI elaboration: acceptance criteria, edge cases, and stakeholder questions — with explicit guardrails.

## Steps

| Min | Step | Action |
|-----|------|--------|
| 0–2 | Copy spec | Paste structured spec into a new doc |
| 2–6 | Prompt A | Acceptance criteria — mark ✅ ⚠️ ❌ |
| 6–10 | Prompt B | Edge cases |
| 10–13 | Prompt C | Stakeholder questions |
| 13–15 | Fix spec | Add one line to close worst ❌ invention |

---

## Copy-paste — Guardrail (prepend to every prompt)

From `../ai-prompts.md` — copy this block first:

```text
You are assisting a Business Analyst. Use ONLY the structured specification below.
- Cite IDs (RULE-##, OUT-##, Q-##, etc.) when referencing requirements.
- If information is missing, list clarification questions — do NOT invent business policy, legal rules, or numeric limits.
- Label each output item as Grounded, Inferred, or Invented.
- Prefer tables and bullet lists over prose.

STRUCTURED SPEC:
[paste your spec here]
```

Then append **Prompt A**, **B**, or **C** from `../ai-prompts.md`.

---

## Copy-paste — Quick compare (optional, 2 min)

Run the vague email alone through Prompt A, then the structured spec. Note count of **Invented** rows in each run.

```text
[Guardrail block]

VAGUE REQUEST ONLY (no structure):
[paste sample-vague-request.md body]
```

---

## Discussion prompts

- Did structured input reduce inventions vs pasting the vague email?
- Which prompt was most valuable for **refinement** vs **stakeholder meetings**?
- What guardrail phrase will you reuse?

## Responsible use

You own decisions. AI proposes; BAs and stakeholders dispose.

Optional: **Prompt E** (PoC slice) in `../ai-prompts.md` pairs with Exercise 4.
