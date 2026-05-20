# Structured Specification Design for BAs — Slidev Workshop

A 2-hour practical workshop showing how business analysis work becomes stronger when requirements are **structured**, **traceable**, and **AI-ready**. Built with [Slidev](https://sli.dev).

## What's included

- **Slide deck** (`slides.md`) — theory, framework comparison, four hands-on exercises
- **Facilitator guide** (`workshop/README.md`) — 120-minute run sheet with copy-paste script lines
- **Exercise pack** (`workshop/exercises/`) — briefs with step-by-step copy-paste prompts
- **BA template** (`workshop/templates/ba-refinement-template.md`) — includes MVP/PoC section
- **PoC slice template** (`workshop/templates/mvp-poc-slice-template.md`)
- **Worked example** (`workshop/examples/worked-triple-rewrite.md`)
- **AI prompts** (`workshop/ai-prompts.md`) — AC, edge cases, stakeholder Qs, PoC slices

## Participant prep (before session)

1. Install [Node.js](https://nodejs.org/) 18+ (for presenters) or receive a PDF export.
2. Clone or download this repo.
3. Open `workshop/exercises/sample-vague-request.md` — read the vague pause scenario.
4. Optional: install Cursor / ChatGPT for copy-paste exercises.
5. Bring one **real vague ask** from your backlog if you want to substitute the sample.

**During session:** you only need the `workshop/` folder and an editor — no coding required.

## Quick start (presenter)

```bash
cd c:/Projects/ssa/2026-ba-slidev-sdd
npm install
npm run dev
```

Opens Slidev in the browser. Shortcuts: `f` fullscreen, `p` presenter mode.

## Build & export

```bash
# Static SPA build
npm run build

# PDF export (full-page slides, one page per slide)
npm run export
```

- Export uses `slidev export --per-slide` (configured in `package.json`).
- Output file: **`sdd-ba-workshop.pdf`** (from `exportFilename` in slide frontmatter).
- On Windows Git Bash, avoid `>nul` redirects — use `>/dev/null` if scripting.

PDF styling tips: `.cursor/skills/slidev-pdf-export/SKILL.md`

## Running the workshop

1. Read `workshop/README.md` for timing and facilitator copy-paste lines.
2. Share `workshop/exercises/` before Exercise 1.
3. Present from `npm run dev`; exercise timers are on slides.

## Project layout

```text
.
├── slides.md
├── style.css
├── setup/mermaid.ts
├── workshop/
│   ├── README.md
│   ├── ai-prompts.md
│   ├── exercises/          # 01–04 briefs + templates
│   ├── templates/
│   └── examples/
├── .cursor/skills/
└── AGENTS.md
```

## Customization

- Replace `workshop/exercises/sample-vague-request.md` with your domain scenario
- Extend `ba-refinement-template.md` for squad standards
- Adjust framework table in `slides.md` for in-house methods

## License

Workshop materials for internal training — adapt freely for your organization.
