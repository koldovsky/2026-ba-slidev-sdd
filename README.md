# Spec-Driven Development for BAs — Slidev Workshop

A 2-hour, hands-on workshop for business analysts and product owners on
**Spec-Driven Development**: history, the three frameworks shipped in 2025
(GitHub Spec Kit · OpenSpec · BMAD-METHOD), and a **live walkthrough** of a
real SDD project — Weather Explorer (DOU Day 2026,
[weather-explorer-lemon.vercel.app](https://weather-explorer-lemon.vercel.app)).

Built with [Slidev](https://sli.dev).

## Thesis

> AI made writing code cheap.
> It did not make knowing what code to write cheap.
> That second gap is where Business Analysts win — and SDD is the first toolset built around respecting it.

## What's included

- **Slide deck** (`slides.md`) — ~62 slides, 7 parts, ~50% theory + ~50% hands-on tour and pair activity
- **Facilitator run sheet** (`workshop/README.md`) — 120-minute timing with copy-paste script lines
- **Walkthrough script** (`workshop/walkthrough-script.md`) — 16-stop tour of the reference project with absolute file paths and speaker prompts
- **Participant follow-along** (`workshop/participant-followalong.md`) — one-page tab order for the room
- **Pair activity** (`workshop/pair-activity-proposal.md`) — 15-minute proposal-drafting exercise on a toy capability (`daylight-progress`)
- **Reflection prompts** (`workshop/reflection-prompts.md`) — checkpoint prompts used at three moments
- **Legacy materials** (`workshop/legacy/`) — the previous workshop format (vague-pause scenario, four exercises) preserved for reference

## Reference project

The walkthrough toured during Part 4 lives at:

- **Live app:** [weather-explorer-lemon.vercel.app](https://weather-explorer-lemon.vercel.app)
- **GitHub repo:** [github.com/koldovsky/weather-explorer](https://github.com/koldovsky/weather-explorer)
- **Local path used in scripts:** `c:/Projects/dou/2026-dou-day-workshop-project/`

## Participant prep (before session)

1. Browser with the live app open.
2. *(Optional)* Clone the reference project for offline navigation: `git clone https://github.com/koldovsky/weather-explorer.git`.
3. Open `workshop/participant-followalong.md` — that is your tab-order guide for the live tour.
4. Bring **one real vague ask** from your backlog if you want to test SDD ideas against your domain.

During the session you only need the live app, the reference repo, and the
two participant-facing files (`participant-followalong.md` +
`pair-activity-proposal.md`). No coding required.

## Quick start (presenter)

```bash
cd c:/Projects/ssa/2026-ba-slidev-sdd
npm install
npm run dev
```

Opens Slidev in the browser. Shortcuts: `f` fullscreen, `p` presenter mode.

## Build and export

```bash
npm run build      # static SPA build
npm run export     # PDF, one page per slide
```

- Export uses `slidev export --per-slide` (configured in `package.json`).
- Output file: `sdd-ba-workshop.pdf` (from `exportFilename` in slide frontmatter).
- On Windows Git Bash: avoid `>nul` redirects — use `>/dev/null` instead.

PDF styling tips: `.cursor/skills/slidev-pdf-export/SKILL.md`

## Running the workshop

1. Read `workshop/README.md` for timing and copy-paste facilitator lines.
2. Print or share `workshop/participant-followalong.md` and `workshop/pair-activity-proposal.md` with the room.
3. Open the reference project in your editor with the tabs from `workshop/walkthrough-script.md` already loaded.
4. Present from `npm run dev`; reflection and pair-activity timers are on the slides themselves.

## Project layout

```text
.
├── slides.md
├── style.css
├── setup/mermaid.ts
├── assets/
│   └── sdd-cover.png
├── workshop/
│   ├── README.md                       # facilitator run sheet
│   ├── walkthrough-script.md           # Part 4 tour, facilitator-only
│   ├── participant-followalong.md      # Part 4 tab order, for the room
│   ├── pair-activity-proposal.md       # Part 5 worksheet
│   ├── reflection-prompts.md           # checkpoint prompts
│   └── legacy/                         # previous (vague-pause) workshop
├── .cursor/skills/
└── AGENTS.md
```

## Framework references

The workshop covers three frameworks in roughly equal depth conceptually,
with OpenSpec leading because the reference project uses it for real:

- [GitHub Spec Kit](https://github.com/github/spec-kit) — gated phases, GitHub-native, 30+ AI agents
- [OpenSpec](https://github.com/Fission-AI/OpenSpec) — proposal-before-apply, delta-based specs (used in the reference project)
- [BMAD-METHOD](https://github.com/bmad-code-org/BMAD-METHOD) — agent personas, brainstorming, SDLC-shaped

## Customization

- Swap the reference project for your own SDD repo (update paths in `workshop/walkthrough-script.md`)
- Replace the toy capability in `workshop/pair-activity-proposal.md` with one from your domain
- Add a fourth framework column to the comparison slides if your org uses Kiro / Intent / Auto
- Trim Part 6 to 5 minutes if your audience is post-Agile-fatigue; expand if exhaustively detailed

## License

Workshop materials for internal training — adapt freely for your organization.
