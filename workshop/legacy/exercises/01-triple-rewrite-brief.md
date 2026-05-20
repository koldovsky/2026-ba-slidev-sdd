# Exercise 1 — Triple rewrite brief

**Duration:** 25 minutes (in small groups)  
**Materials:** This brief, `sample-vague-request.md`, and the three templates in this folder.

## Objective

Rewrite one vague business request in three structural forms and compare which exposes gaps fastest.

## Steps (timed)

| Min | Step | Action |
|-----|------|--------|
| 0–5 | Read | Read `sample-vague-request.md` — no stakeholder interviews yet |
| 5–8 | Kickoff | Paste **Step 1 prompt** (below) if using AI; otherwise open Template A |
| 8–15 | Rewrite | Fill all three templates through scope, 2+ rules, 3+ open questions |
| 15–22 | Compare | Star (`★`) where each format first exposed a gap |
| 22–25 | Debrief prep | 60 sec: best format for Sales / engineering / AI |

---

## Copy-paste — Step 1: Ambiguity scan (optional, 3 min)

Paste the vague request, then run:

```text
You are assisting a Business Analyst. Do NOT solve the feature yet.

Read this vague request and list:
1. Ten ambiguities grouped by: actors, scope, rules, billing, compliance, dependencies
2. Five assumptions stakeholders might be making unstated
3. Five questions to ask in a 30-minute discovery session

Do not invent company policy or numeric limits. Label each item as Explicit-in-text / Implied / Missing.

VAGUE REQUEST:
[paste from sample-vague-request.md]
```

---

## Copy-paste — Step 2: Template A kickoff (BA story)

```text
Using ONLY the vague request below, draft Template A sections:
- Narrative summary (max 4 sentences)
- 2 user stories with draft acceptance criteria
- 3 open questions with owners

If information is missing, write TBD — do not invent billing rules.

VAGUE REQUEST:
[paste]
```

---

## Copy-paste — Step 3: Template B kickoff (Spec Kit style)

```text
Using ONLY the vague request below, draft Spec Kit-style sections:
- Product brief: problem, users, 2 success metrics, 3 non-goals
- Constitution: 2 principles/constraints with rationale
- Spec: 3 functional requirements with acceptance signals, 2 business rules (BR-##), 3 open questions

Cite IDs. Mark Invented items if you had to guess.

VAGUE REQUEST:
[paste]
```

---

## Copy-paste — Step 4: Template C kickoff (OpenSpec / BMAD)

```text
Using ONLY the vague request below, draft modular packages:
- Module 1 mission & 2 success criteria (SC-##)
- Module 2 scope: 2 IN, 3 OUT with reasons
- Module 4: 3 testable business rules (RULE-##)
- Module 6: 3 open questions (Q-##)

Use tables. No implementation design.

VAGUE REQUEST:
[paste]
```

---

## Manual path (no AI)

1. Open `template-ba-story.md`, `template-spec-kit.md`, `template-openspec-bmad.md`.
2. Complete each through problem/outcome, scope in & out, ≥2 rules, ≥3 open questions.
3. Star (`★`) the first place each template forced missing information.

## Templates

| File | Style |
|------|-------|
| `template-ba-story.md` | Plain BA narrative + user stories |
| `template-spec-kit.md` | GitHub Spec Kit-inspired sections |
| `template-openspec-bmad.md` | Modular OpenSpec / BMAD hybrid |

## Success criteria

- Group can name **one ambiguity** found only in structured versions
- Group can name **one field** that felt like over-specification
- Group has a preferred format for **pre-refinement** vs **handoff**

## Debrief questions (facilitator)

See slide "Exercise 1 — debrief prompts" in `slides.md`.
