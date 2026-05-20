# Agent guidance — SDD BA Slidev workshop

## Project purpose

Slidev presentation + facilitator materials for **Structured Specification Design for BAs** (2-hour workshop).

## Key paths

- `slides.md` — main deck (~40 slides)
- `workshop/` — facilitator guide, exercises (01–04), templates, AI prompts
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
