# Facilitator Guide — Spec-Driven Development for BAs (2 hours)

A 2-hour, hands-on workshop for business analysts and product owners. The
deliverable is a **shared mental model**, a **side-by-side framework
comparison**, and **one drafted `proposal.md`** the room can drop into a real
backlog Monday.

The session is built around a **live walkthrough** of a real Spec-Driven
Development project — Weather Explorer (DOU Day 2026), at
[weather-explorer-lemon.vercel.app](https://weather-explorer-lemon.vercel.app).
Participants follow along in the repo while the facilitator opens artifacts on
screen.

## Prerequisites

- Node.js 18+ and npm (facilitator runs `npm run dev`)
- Browser with the live app open
- Optional: `git clone` of the reference project so participants can navigate locally:
  - `git clone https://github.com/koldovsky/weather-explorer.git`
- Optional: Cursor / Claude Code / Copilot for the pair activity (paper works too)

## Room setup

| Item | Notes |
|------|-------|
| Projector | `npm run dev` from `c:/Projects/ssa/2026-ba-slidev-sdd`; presenter mode (`p`) |
| Tour material | `workshop/walkthrough-script.md` (facilitator) and `workshop/participant-followalong.md` (room) |
| Pair activity | `workshop/pair-activity-proposal.md` — print one per pair, or share digitally |
| Grouping | Pairs at fixed seats; no break-out groups required |
| Timer | Visible countdown for: 3, 5, 15, 40 minutes |

---

## 120-minute run sheet

| Min | Block | Slides | Facilitator does |
|-----|-------|--------|------------------|
| 0–5 | Cover · Welcome · What you leave with | 1–3 | Open with the thesis slide. *"AI made writing code cheap. It did not make knowing what code to write cheap."* Confirm everyone has the workshop folder open. |
| 5–20 | **Part 1** · Why specs, why now | 4–11 | Read the prose-vs-contract slide aloud — three interpretations. Walk the timeline. Note the 2025-26 launch wave. |
| 20–35 | **Part 2** · SDD as a discipline | 12–18 | Eight artifacts grid. Decomposition mermaid. Preview the traceability row from the reference project — *"we will see this exact row in Part 4."* |
| 35–55 | **Part 3** · Three frameworks | 19–28 | Side-by-sides; do not declare a winner. End on the hybrid pattern — most mature teams pick by phase, not loyalty. |
| 55–95 | **Part 4** · Live walkthrough | 29–44 | Open `workshop/walkthrough-script.md` in your other monitor. Stop at every artifact for 60–90 seconds. Read the proposal/design/spec snippets aloud. End with the `bottom-jokes` proof-blocked anti-pattern. |
| 95–98 | Reflection · trace one requirement | 45 | 3 minutes individual. Capture 2–3 ambiguities on the flip chart. |
| 98–103 | **Break** | 46 | 5 minutes hard cut. |
| 103–118 | **Part 5** · Pair activity | 47–53 | 15 minutes pair work on `workshop/pair-activity-proposal.md`. Walk the room. Round-robin debrief at the end. |
| 118–125 | **Part 6** · Limits and anti-patterns | 54–58 | Run quickly — a corrective lap, not new content. |
| 125–130 | **Part 7** · Wrap-up | 59–61 | Round-robin: one Monday change. Close on the thesis. |

> **If running long:** trim Part 6 first (anti-patterns are short cards),
> then trim the framework comparison Q&A in Part 3. Always preserve full Part 4
> walkthrough and the pair activity — they carry the workshop.

---

## Copy-paste facilitator snippets

### Opening (min 0)

```text
Today we look at one specific shift in our craft. AI agents made writing code
cheap. They did not make knowing what code to write cheap. That second gap is
where Business Analysts win, and three new frameworks built since April 2025
are the first toolset that respects that. We will compare them through a real
project. You leave with a comparison lens, a project tour, and one drafted
proposal.
```

### Before Part 4 walkthrough (min 55)

```text
Open workshop/participant-followalong.md. We will tour one capability end to
end — a header live clock — across nine artifacts. You do not need to type code.
You read along. Star anything that surprises you. The reflection prompt at the
end will ask for one ambiguity you wish had been clearer.
```

### Before reflection (min 95)

```text
Three minutes solo. Pick one element of the live app — a button, a chart, the
search box. Open the PRD, the spec, the matrix, and the QA recording. Find your
element in each one. Be ready to share one ambiguity that should have been
clearer in the spec. Was it the BA's job to catch it earlier?
```

### Before pair activity (min 103)

```text
Fifteen minutes in pairs. Open workshop/pair-activity-proposal.md. The toy
capability is a daylight progress bar — same shape as the clock we just toured.
Fill the proposal: Why, What Changes, Capabilities, Impact, Open Questions. You
will not write code. You will draft a real artifact. Treat ambiguity as the
deliverable.
```

### Closing (min 125)

```text
One thing you change Monday. A template you adopt, a guardrail line you add, a
proposal habit you start. The materials stay in the repo. Export the PDF with
npm run export. Thank you.
```

---

## Walkthrough facilitation notes (Part 4 · 40 minutes)

The walkthrough is the centerpiece. Pace yourself — 9 artifacts in 40 minutes
is roughly 4 minutes per stop, but the proposal/design/spec stops deserve more.

| Stop | Slide | Time | Open |
|------|-------|------|------|
| Meet the project | 30 | 2 min | live app + repo home |
| 9-phase mermaid | 31 | 1 min | (slide only) |
| AGENTS.md | 32 | 2 min | `c:/Projects/dou/2026-dou-day-workshop-project/AGENTS.md` |
| PRD | 33 | 3 min | `docs/prd.md` — read FR-CLOCK-01 |
| DESIGN.md + ADRs | 34 | 2 min | `docs/adr/0001-design-system-from-getdesign-md.md` |
| MVP plan | 35 | 2 min | `docs/mvp-capability-plan.md` mermaid |
| Change folder | 36 | 1 min | `openspec/changes/add-top-clock-2026-05-15/` |
| `proposal.md` | 37 | 4 min | open the file; read aloud |
| `design.md` | 38 | 4 min | highlight Non-Goals + Risks |
| `tasks.md` | 39 | 2 min | show checkbox structure |
| Spec delta ADDED | 40 | 4 min | `specs/top-clock/spec.md` |
| Spec delta MODIFIED | 41 | 3 min | `specs/shell/spec.md` |
| Validation gate | 42 | 1 min | run `npx @fission-ai/openspec validate --all --strict` if time |
| Traceability row | 43 | 2 min | `docs/qa/traceability-matrix.md` row for FR-CLOCK-01 |
| QA proof | 44 | 2 min | `docs/qa/recordings/top-clock.md` + play 5s of `.webm` |
| Anti-pattern | 45 | 2 min | `docs/qa/recordings/bottom-jokes.md` (proof-blocked) |

Full file paths and speaker prompts live in `workshop/walkthrough-script.md`.

---

## Pair activity notes (Part 5 · 15 minutes)

Toy capability: **`daylight-progress`** — a thin progress bar in the header
showing how much of today's daylight has elapsed (between sunrise and sunset).

Why this capability:

- Same shape as the `top-clock` change participants just toured
- New ambiguity: data source, night-time behavior, hydration
- Touches `shell` capability (modified) and adds a new capability (`daylight-progress`)

**Walk the room.** Common pair patterns:

| Pattern | Coaching cue |
|---------|--------------|
| Writing code in proposal | *"Where would `setInterval` go in the file map? Not here."* |
| Skipping Open Questions | *"Name three things you cannot answer without the product owner."* |
| Vague Why | *"Read your Why aloud — would the VP of CS sign off?"* |
| Forgetting Modified Capabilities | *"Where does the bar live? Whose territory does it touch?"* |

**Debrief (round-robin):** each pair shares **one ambiguity** caught **and**
**one open question**. Capture on flip chart — these become the seed of a Q-##
list.

---

## Reference project paths

The DOU Day 2026 Weather Explorer reference project is at
`c:/Projects/dou/2026-dou-day-workshop-project/` (or
[github.com/koldovsky/weather-explorer](https://github.com/koldovsky/weather-explorer)).

Key files for the walkthrough:

| File | Purpose |
|------|---------|
| `AGENTS.md` | Agent contract — handoff protocol, DoD, gates |
| `docs/prd.md` | Stable IDs for FR / NFR / TC / BC |
| `docs/mvp-capability-plan.md` | Capability dependency graph |
| `docs/adr/0001-design-system-from-getdesign-md.md` | ADR example |
| `openspec/changes/add-top-clock-2026-05-15/proposal.md` | Walkthrough proposal |
| `openspec/changes/add-top-clock-2026-05-15/design.md` | Walkthrough design |
| `openspec/changes/add-top-clock-2026-05-15/tasks.md` | Walkthrough tasks |
| `openspec/changes/add-top-clock-2026-05-15/specs/top-clock/spec.md` | ADDED spec delta |
| `openspec/changes/add-top-clock-2026-05-15/specs/shell/spec.md` | MODIFIED spec delta |
| `docs/qa/traceability-matrix.md` | Trace row for FR-CLOCK-01 |
| `docs/qa/recordings/top-clock.md` + `.webm` | Real behavior proof |
| `docs/qa/recordings/bottom-jokes.md` | Proof-blocked anti-pattern |

---

## Exporting slides

```bash
cd c:/Projects/ssa/2026-ba-slidev-sdd
npm install
npm run export
```

Output: `sdd-ba-workshop.pdf` via `--per-slide`. See
`.cursor/skills/slidev-pdf-export/SKILL.md` for known issues.

## Troubleshooting

| Issue | Fix |
|-------|-----|
| Port in use | `npx slidev --port 3031` |
| PDF black margins | Use `npm run export` (not bare `slidev export`) |
| Mermaid missing | Reinstall deps; check `setup/mermaid.ts` |
| Prompt box clipped | Per-slide `zoom:` already on dense slides |
| Live app down | Use the GitHub repo as fallback; everything is reproducible from files |

## Customization

- Swap reference project for your own SDD repo (update `walkthrough-script.md` paths)
- Replace toy capability in `pair-activity-proposal.md` with one from your domain
- Extend Part 6 to 15 minutes if your audience is post-Agile-fatigue
- Add a fourth framework column to the comparison slides if your org uses Kiro/Intent/Auto

## Legacy materials

The previous workshop (vague-pause scenario, four-exercise format) lives in
`workshop/legacy/`. It is preserved for reference but not used in the current
deck.
