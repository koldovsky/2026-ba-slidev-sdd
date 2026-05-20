# Facilitator Guide — SDD for BAs (2 hours)

Structured Specification Design workshop using Slidev. Target audience: business analysts, product owners, and hybrid BA/PM roles working with engineering and AI-assisted tools.

## Prerequisites

- Node.js 18+ and npm
- Optional: Cursor, ChatGPT, or Copilot for Exercises 1, 3, 4
- Participants: clone repo or ZIP of `workshop/` folder

## Room setup

| Item | Notes |
|------|-------|
| Projector | `npm run dev` from repo root; presenter mode (`p`) |
| Materials | Share `workshop/exercises/` before Exercise 1 |
| Grouping | Tables of 3–4 for Exercise 1; pairs for 2 & 4 |
| Timer | Visible countdown: 25 / 12 / 13 / 10 min |

---

## 120-minute run sheet (copy-paste script)

| Min | Block | Slides | Facilitator says / does |
|-----|-------|--------|-------------------------|
| 0–3 | Welcome | Title → Welcome | *"Goal: stronger BA work through structure — not longer documents. Poll: who used AI on requirements last month?"* |
| 3–8 | Goals + agenda | Session goals → Agenda | Point to `workshop/` folder path. Confirm everyone can open files. |
| 8–12 | Positioning | Positioning slide | *"We compare three packagings — you keep judgment. AI proposes; you dispose."* |
| 12–22 | SDD + benefits | Part 1 | Walk decomposition diagram. Ask for one unstructured failure story. |
| 22–32 | Unstructured fails | Failure modes + cost grid | *"Where did AI invent policy for you?"* |
| 32–48 | Framework compare | Part 2 + table | 5 min Q&A. No winner declared. |
| 48–58 | Artifacts + example | Part 3 | Read vague pause email — do not answer gaps. |
| 58–63 | MVP / PoC theory | Part 3b | *"Handoff ≠ exit. BAs define slice + signals."* |
| 63–88 | **Exercise 1** | Ex 1 + prompts | See below — **paste prompts at min 65** |
| 88–93 | Debrief Ex 1 | Debrief slide | 2 groups × 60 sec |
| 93–98 | **Break** | Break (5 min) | *"Skim sample-vague-request if you missed it."* |
| 98–110 | **Exercise 2** | Ex 2 + MVP fields | Walk §10 on template 60s, then timer |
| 110–123 | **Exercise 3** | Ex 3 + guardrail | Demo guardrail paste — **structured spec only** |
| 123–133 | **Exercise 4** | Ex 4 + checklist | Pairs; debrief one OUT item |
| 133–120 | Wrap | Takeaways → Thank you | Round-robin: one Monday change |

*Note: table ends at 133 min wall clock if all blocks run long — trim framework Q&A or Ex 1 by 5 min to land at 120.*

---

## Copy-paste facilitator snippets

### Opening (min 0)

```text
Today we compare how structure surfaces gaps in three SDD styles. You'll leave with templates and prompts you can paste Monday. Open workshop/exercises/ — we'll use the subscription pause scenario unless you brought your own vague ask.
```

### Before Exercise 1 (min 63)

```text
Next 25 minutes in groups of 3–4. Open 01-triple-rewrite-brief.md. Read sample-vague-request.md — do not invent billing rules yet. Optional: run the ambiguity scan prompt from the slide. Fill all three templates through scope, two rules, three open questions. Star where each format first hurt.
```

### Before Exercise 2 (min 98)

```text
12 minutes. Copy ba-refinement-template.md. Complete section 10 MVP/PoC for your pause spec. Add two domain sections your squad actually needs. Write one sentence per section for "good enough for refinement."
```

### Before Exercise 3 (min 110)

```text
13 minutes solo. Paste the guardrail block from ai-prompts.md, then your structured spec — not the vague email. Run A, B, C. Mark grounded vs invented. Add one line to your spec to kill the worst invention.
```

### Before Exercise 4 (min 123)

```text
10 minutes. Open mvp-poc-slice-template.md and 04-mvp-poc-brief.md. Define a 2-week slice: hypothesis, three ins, three outs, PoC vs MVP, two success signals with different PoC and production thresholds. Link two parent RULE or OUT IDs.
```

### Closing (min 133)

```text
One thing you'll change Monday: a template section, a guardrail phrase, or a slice checklist. Materials stay in the repo — export PDF with npm run export.
```

---

## Exercise facilitation notes

### Exercise 1 — Triple rewrite (25 min)

**Goal:** Feel how structure surfaces gaps at different speeds.

| Phase | Min | Action |
|-------|-----|--------|
| Read aloud | 5 | `sample-vague-request.md` |
| Work | 15 | Three templates or copy-paste kickoffs |
| Debrief | 5 | Slide prompts — map formats on 2×2 |

**Paste when (min 65):** display slide "Exercise 1 — copy-paste prompts"; tell groups to copy from `01-triple-rewrite-brief.md`.

**Common gaps:** billing during pause, enterprise exclusions, max duration, support override, Sales promise wording.

### Exercise 2 — BA template (12 min)

**Goal:** Reusable squad artifact with MVP/PoC fields.

- Screen-share §10 for 60s before timer
- Domain examples: healthcare consent, fintech KYC, B2B seat licensing

### Exercise 3 — AI expansion (13 min)

**Goal:** Grounded vs invented output.

- **Require** structured spec — run vague-only compare only if time
- Prompts: `ai-prompts.md` A, B, C (+ optional D after fix)

### Exercise 4 — MVP / PoC slice (10 min)

**Goal:** Time-boxed slice from structured spec.

- Template: `templates/mvp-poc-slice-template.md`
- Prompts E & F in `ai-prompts.md`
- Debrief: scope creep item Sales will resist

---

## Sample business request

`exercises/sample-vague-request.md` — subscription pause (intentionally underspecified).

## Worked example

`examples/worked-triple-rewrite.md` — facilitator reference; optional homework.

## Exporting slides

```bash
cd c:/Projects/ssa/2026-ba-slidev-sdd
npm install
npm run export
```

Output: `sdd-ba-workshop.pdf` (via `--per-slide`). See `.cursor/skills/slidev-pdf-export/SKILL.md`.

## Troubleshooting

| Issue | Fix |
|-------|-----|
| Port in use | `npx slidev --port 3031` |
| PDF black margins | Use `npm run export` (not bare `slidev export`) |
| Mermaid missing | Reinstall deps; check `setup/mermaid.ts` |
| Prompt box clipped in PDF | Per-slide `zoom:` on dense slides (already on some) |

## Customization

- Swap sample request for org scenario
- Extend Exercise 1 to 30 min for groups > 6
- Add in-house fourth column to framework table in `slides.md`
