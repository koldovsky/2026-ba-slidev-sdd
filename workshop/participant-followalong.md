# Follow-Along Guide — Live walkthrough

A one-pager for participants. Open these tabs **in this order** before Part 4
starts so you can follow the facilitator without hunting for files.

## Reference project

- **Live app:** [weather-explorer-lemon.vercel.app](https://weather-explorer-lemon.vercel.app)
- **GitHub repo:** [github.com/koldovsky/weather-explorer](https://github.com/koldovsky/weather-explorer)
- **Local clone (if you cloned):** `weather-explorer/`

## Tab order (16 stops, ~40 minutes)

| # | File | What you'll see |
|---|------|-----------------|
| 1 | `https://weather-explorer-lemon.vercel.app` (live) | The app — note the header clock and the search box |
| 2 | `AGENTS.md` | The agent contract — read the Handoff Protocol and Definition of Done sections |
| 3 | `docs/prd.md` | Stable IDs — find `FR-CLOCK-01` |
| 4 | `docs/adr/0001-design-system-from-getdesign-md.md` | An ADR — three sections: status, context, decision |
| 5 | `docs/mvp-capability-plan.md` | Capability dependency graph |
| 6 | `openspec/changes/add-top-clock-2026-05-15/` (folder) | Five files in one change |
| 7 | `openspec/changes/add-top-clock-2026-05-15/proposal.md` | Why + What Changes — read this in 30 seconds |
| 8 | `openspec/changes/add-top-clock-2026-05-15/design.md` | Goals / Non-Goals / Decisions / Risks |
| 9 | `openspec/changes/add-top-clock-2026-05-15/tasks.md` | Three sections of checkboxes |
| 10 | `openspec/changes/add-top-clock-2026-05-15/specs/top-clock/spec.md` | `## ADDED Requirements` — three Given/When/Then scenarios |
| 11 | `openspec/changes/add-top-clock-2026-05-15/specs/shell/spec.md` | `## MODIFIED Requirements` — one shell scenario, updated |
| 12 | `docs/qa/traceability-matrix.md` | Search for `FR-CLOCK-01` — note the status |
| 13 | `docs/qa/recordings/top-clock.md` | Real behavior proof — read Browser observations |
| 14 | `docs/qa/recordings/top-clock.webm` (video, optional) | The clock ticking |
| 15 | `docs/qa/recordings/bottom-jokes.md` | Anti-pattern — find the "Blocked" paragraph |
| 16 | back to slide deck | Reflection prompt |

## What to look for

As the facilitator opens each file, watch for:

- **Stable IDs** — `FR-CLOCK-01` appears in 6+ files. Same string. That's the spine.
- **Non-Goals** — explicit out-of-scope items. Notice how short they are.
- **Given / When / Then** — concrete, time-bounded, verifiable.
- **ADDED vs MODIFIED** — one change touches multiple capabilities.
- **Same-basename pairing** — `top-clock.md` and `top-clock.webm`. Together or not at all.

## Star anything that surprises you

Reflection prompt at the end (slide 46):

> *"Pick one ambiguity you spotted. Was catching it the BA's job?"*

Bring **one specific example** to the round-robin. Examples from past sessions:

- *"What time zone? The user's? The server's? It is not stated."*
- *"What about screen reader users at midnight? The label is 'local time' — does that include 'now'?"*
- *"The matrix says proposed — when does it become shipped?"*

## After the walkthrough

You will have read:

- 1 product contract (AGENTS.md)
- 1 PRD with stable IDs
- 1 ADR
- 1 capability plan
- 1 OpenSpec change folder (5 files)
- 1 traceability matrix
- 2 QA recordings (one paired, one proof-blocked)

That is roughly **the same surface area as a Jira ticket** — but every artifact
is named, mergeable, and citable. That is the SDD difference.

## If you fall behind

Files are public. After the workshop you can re-walk the entire tour at:

[github.com/koldovsky/weather-explorer/tree/master/openspec/changes/add-top-clock-2026-05-15](https://github.com/koldovsky/weather-explorer/tree/master/openspec/changes/add-top-clock-2026-05-15)
