# Facilitator Guide — SDD for BAs (2 hours)

Structured Specification Design workshop using Slidev. Target audience: business analysts, product owners, and hybrid BA/PM roles working with engineering and AI-assisted tools.

## Prerequisites

- Node.js 18+ and npm
- Optional: Cursor or another AI assistant for Exercise 3
- Participants should have access to this repo or a printed/exported copy of exercise materials

## Room setup

| Item | Notes |
|------|-------|
| Projector | Run `npm run dev` from repo root; use presenter mode (`p`) |
| Materials | Share `workshop/exercises/` before Exercise 1 |
| Grouping | Tables of 3–4 for Exercise 1; pairs OK for Exercise 2 |
| Timer | Visible countdown for exercises (25 / 15 / 15 min) |

## Timing run sheet

| Min | Block | Slides | Activity |
|-----|-------|--------|----------|
| 0–5 | Welcome & goals | Title → Session goals | Intros, poll: "AI in your BA workflow?" |
| 5–25 | Why SDD | Part 1 | Lecture + discussion on unstructured reqs |
| 25–45 | Framework compare | Part 2 | Walk comparison table; 5 min Q&A |
| 45–55 | Artifacts | Part 3 start | Walk eight artifacts + subscription example |
| 55–80 | **Exercise 1** | Exercise 1 slides | Triple rewrite in groups |
| 80–85 | Debrief Ex 1 | Debrief slide | 2 groups share; capture open questions |
| 85–95 | **Break** | Break slide | |
| 95–110 | **Exercise 2** | Exercise 2 slide | Customize BA template |
| 110–125 | **Exercise 3** | Exercise 3 slides | AI prompts on structured spec |
| 125–120 | Wrap | Takeaways → Thank you | One commitment round-robin |

Adjust: shorten Part 1 by 10 min if audience is advanced; extend Exercise 1 debrief if groups are engaged.

## Exercise facilitation notes

### Exercise 1 — Triple rewrite (25 min)

**Goal:** Feel how structure surfaces gaps at different speeds.

1. **5 min** — Read `sample-vague-request.md` aloud; confirm understanding.
2. **15 min** — Groups fill three templates (partial fill is fine — aim for scope, 2 rules, 2 open questions each).
3. **5 min** — Use debrief prompts on slide; ask which format found billing/compliance gaps first.

**Common gaps to highlight:** billing during pause, enterprise exclusions, max duration, support override, regulatory disclosure.

**Facilitator tip:** If groups finish early, ask them to add one **acceptance signal** measurable in production.

### Exercise 2 — BA template (15 min)

**Goal:** Leave with a reusable squad artifact.

- Start from `templates/ba-refinement-template.md`
- Ask pairs to add domain sections (healthcare: consent; fintech: KYC; B2B: seat licensing)
- Share one customization with room

### Exercise 3 — AI expansion (15 min)

**Goal:** Compare AI output from vague vs structured input.

- Require structured spec from Ex 1 or 2 — not the vague paragraph alone
- Use prompts in `ai-prompts.md`
- Discuss one "invented" policy and the spec line that would prevent it

## Sample business request

See `exercises/sample-vague-request.md` — subscription pause scenario (intentionally underspecified).

## Worked example

Optional homework: `examples/worked-triple-rewrite.md` shows a facilitator reference answer (not "the only correct" answer).

## Exporting slides for offline use

```bash
npm install
npm run export
```

PDF uses `--per-slide` for full-page export (see `.cursor/skills/slidev-pdf-export/SKILL.md`).

## Troubleshooting

| Issue | Fix |
|-------|-----|
| `npm run dev` port in use | `npx slidev --port 3031` |
| PDF black margins | Use `npm run export` (includes `--per-slide`) |
| Mermaid not rendering | Ensure `@slidev/cli` installed; check `setup/mermaid.ts` |

## Customization ideas

- Swap sample request for your organization's domain
- Add a fourth column to framework compare for your in-house template
- Extend Exercise 1 to 35 min for larger groups
