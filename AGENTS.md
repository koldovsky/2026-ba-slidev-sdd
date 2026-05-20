# Agent guidance — SDD BA Slidev workshop

## Project purpose

Slidev presentation + facilitator materials for **Spec-Driven Development for BAs** (2-hour workshop). The deck is built around a live walkthrough of a real SDD project: Weather Explorer (DOU Day 2026, `c:/Projects/dou/2026-dou-day-workshop-project/`).

## Key paths

- `slides.md` — main deck (~62 slides, 7 parts: Why · Discipline · Frameworks · Walkthrough · BA superpowers · Limits · Wrap)
- `workshop/README.md` — 120-min facilitator run sheet
- `workshop/walkthrough-script.md` — Part 4 tour of the reference project (16 stops, file paths + speaker prompts)
- `workshop/participant-followalong.md` — tab-order guide for the room during Part 4
- `workshop/pair-activity-proposal.md` — Part 5 worksheet (15-min `proposal.md` for `daylight-progress`)
- `workshop/reflection-prompts.md` — checkpoint prompts (Parts 4, 5, 7)
- `workshop/legacy/` — previous workshop format (vague-pause scenario, four exercises) preserved for reference
- `style.css` — workshop visual system (PDF-safe overflow scoping)
- `setup/mermaid.ts` — diagram theme

## Skills (read before editing)

| Skill | When |
|-------|------|
| `.cursor/skills/slidev-workshop-design/SKILL.md` | Editing slides, layout, exercise structure |
| `.cursor/skills/slidev-pdf-export/SKILL.md` | PDF export, zoom, print CSS |

Canonical PDF export skill also lives at `C:\Users\koldo\.cursor\skills\slidev-pdf-export\SKILL.md`.

## Commands

```bash
npm install
npm run dev      # open presenter
npm run build    # static build
npm run export   # PDF via --per-slide
```

## Constraints

- Windows / Git Bash: never use `2>nul` redirects; `nul` is in `.gitignore`
- Deck language: English
- Keep slides workshop-friendly — not walls of text
- Do not commit unless explicitly requested

## Slidev docs

Use Context7 `/websites/sli_dev` for up-to-date Slidev configuration when adding features.
