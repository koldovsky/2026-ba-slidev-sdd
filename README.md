# Structured Specification Design for BAs — Slidev Workshop

A 2-hour practical workshop showing how business analysis work becomes stronger when requirements are **structured**, **traceable**, and **AI-ready**. Built with [Slidev](https://sli.dev).

## What's included

- **Slide deck** (`slides.md`) — concepts, framework comparison, three hands-on exercises
- **Facilitator guide** (`workshop/README.md`) — timing, setup, debrief notes
- **Exercise pack** (`workshop/exercises/`) — briefs, sample vague request, three rewrite templates
- **BA template** (`workshop/templates/ba-refinement-template.md`)
- **Worked example** (`workshop/examples/worked-triple-rewrite.md`)
- **AI prompts** (`workshop/ai-prompts.md`) — acceptance criteria, edge cases, stakeholder questions

## Prerequisites

- [Node.js](https://nodejs.org/) 18 or newer
- npm (comes with Node)

Optional: AI assistant (Cursor, ChatGPT, etc.) for Exercise 3.

## Quick start

```bash
cd c:\Projects\ssa\2026-ba-slidev-sdd
npm install
npm run dev
```

Opens the Slidev presenter in your browser. Shortcuts: `f` fullscreen, `p` presenter mode, arrow keys navigate.

## Build & export

```bash
# Static SPA build
npm run build

# PDF export (full-page slides)
npm run export
```

PDF output uses `--per-slide` for correct page fill. See `.cursor/skills/slidev-pdf-export/SKILL.md` if you adjust styling.

Export filename: `sdd-ba-workshop.pdf` (configured in slide frontmatter).

## Running the workshop

1. Read `workshop/README.md` for the 120-minute run sheet.
2. Share `workshop/exercises/` with participants before Exercise 1.
3. Present from `npm run dev`; exercises are timed in the deck.

## Project layout

```text
.
├── slides.md                 # Slidev deck
├── style.css                 # Workshop styling
├── setup/mermaid.ts          # Diagram theme
├── workshop/
│   ├── README.md             # Facilitator guide
│   ├── ai-prompts.md
│   ├── exercises/
│   ├── templates/
│   └── examples/
├── .cursor/skills/           # Slidev design + PDF export skills
└── AGENTS.md                 # AI editor guidance
```

## Customization

- Replace `workshop/exercises/sample-vague-request.md` with your domain scenario
- Extend `workshop/templates/ba-refinement-template.md` for squad standards
- Edit framework comparison table in `slides.md` for in-house methods

## License

Workshop materials for internal training use — adapt freely for your organization.
