# Walkthrough Script — Part 4 (40 minutes)

A facilitator-only file. Holds the file paths, speaker prompts, and timing for
the live walkthrough of the **Weather Explorer** reference project.

Reference project root: `c:/Projects/dou/2026-dou-day-workshop-project/`
Live app: [weather-explorer-lemon.vercel.app](https://weather-explorer-lemon.vercel.app)
Repo: [github.com/koldovsky/weather-explorer](https://github.com/koldovsky/weather-explorer)

> **Setup before you start:** open the repo in one editor window with the
> following files already loaded in tabs (mirrors `participant-followalong.md`):
>
> 1. `AGENTS.md`
> 2. `docs/prd.md`
> 3. `docs/mvp-capability-plan.md`
> 4. `openspec/changes/add-top-clock-2026-05-15/proposal.md`
> 5. `openspec/changes/add-top-clock-2026-05-15/design.md`
> 6. `openspec/changes/add-top-clock-2026-05-15/tasks.md`
> 7. `openspec/changes/add-top-clock-2026-05-15/specs/top-clock/spec.md`
> 8. `openspec/changes/add-top-clock-2026-05-15/specs/shell/spec.md`
> 9. `docs/qa/traceability-matrix.md`
> 10. `docs/qa/recordings/top-clock.md`
> 11. `docs/qa/recordings/bottom-jokes.md`

---

## Stop 1 — Meet the project (slide 30, 2 min)

1. Open the live app on the projector. Show the header (clock visible).
2. Switch to the repo home page. Note structure: `app/`, `components/`, `lib/`, `docs/`, `openspec/`.
3. Say:

   > *"Everything you saw in the UI has a paper trail in this repo. The
   > process is the deliverable as much as the app. Phase 0 was bootstrap.
   > Phase 6 is where SDD pays off. We are touring Phase 6 — but we
   > start at Phase 2 to see the contracts that make Phase 6 work."*

## Stop 2 — 9-phase mermaid (slide 31, 1 min)

1. Stay on the slide. Walk left to right with one sentence per phase.
2. Say:

   > *"Phases 0 through 5 are setup. Phase 6 is the loop — one capability
   > at a time, each one a proposal-to-archive cycle. Phase 8 is parallel
   > delivery via git worktrees. We zoom into Phase 6."*

## Stop 3 — `AGENTS.md` (slide 32, 2 min)

**Open:** `c:/Projects/dou/2026-dou-day-workshop-project/AGENTS.md`

1. Scroll to **Project Handoff Protocol** section.
2. Read the 8-item read-order aloud.
3. Scroll to **Definition of Done (per capability)** section.
4. Say:

   > *"This is the agent contract. Both the BA and the AI agent read this
   > before any work. Stable across sessions. Stable across team turnover.
   > Notice: text proof and video proof are listed side-by-side. Same
   > basename rule. We will see why in the QA stop."*

## Stop 4 — `docs/prd.md` (slide 33, 3 min)

**Open:** `c:/Projects/dou/2026-dou-day-workshop-project/docs/prd.md`

1. Scroll to **ID conventions** table. Read the four prefixes aloud.
2. Scroll to **Top clock** section. Read FR-CLOCK-01 aloud.
3. Say:

   > *"FR-CLOCK-01 is what we will trace through every artifact in the next
   > 30 minutes. It is one row. The status will move from `proposed` to
   > `shipped` only when both text and video proof exist."*

4. Highlight the BC-PRIVACY-01 row (status: accepted) — note: not all rules
   need code; some just need to be cited.

## Stop 5 — `DESIGN.md` and ADRs (slide 34, 2 min)

**Open:** `c:/Projects/dou/2026-dou-day-workshop-project/docs/adr/0001-design-system-from-getdesign-md.md`

1. Show the ADR header: status, decision drivers (cite IDs).
2. Say:

   > *"ADRs are short. Three sections: status, context, decision. They make
   > non-negotiable choices citable. When stakeholders ask 'why must we use
   > this design system?' — you cite ADR-0001. Not a 90-minute meeting."*

3. Switch to `DESIGN.md` if time. Scroll to design tokens.

## Stop 6 — MVP capability plan (slide 35, 2 min)

**Open:** `c:/Projects/dou/2026-dou-day-workshop-project/docs/mvp-capability-plan.md`

1. Show the mermaid dependency graph.
2. Say:

   > *"This is the BA's job — slice intent into shippable capabilities and
   > order them. Solid arrows are hard dependencies. Dotted are useful but
   > not blocking. Siblings under the same level can ship in parallel
   > worktrees. One capability = one OpenSpec change = one branch = one PR
   > = one demo recording. The rule keeps everything traceable."*

## Stop 7 — Change folder (slide 36, 1 min)

**Open:** explorer for `c:/Projects/dou/2026-dou-day-workshop-project/openspec/changes/add-top-clock-2026-05-15/`

1. Show the folder structure: `proposal.md`, `design.md`, `tasks.md`, `specs/top-clock/spec.md`, `specs/shell/spec.md`.
2. Say:

   > *"Five files. One change. Notice: the change folder contains a `specs/`
   > sub-folder with two specs — top-clock is new (ADDED), shell is being
   > modified. The folder is the unit of review. Engineering reviews this
   > before any code is written."*

## Stop 8 — `proposal.md` (slide 37, 4 min)

**Open:** `c:/Projects/dou/2026-dou-day-workshop-project/openspec/changes/add-top-clock-2026-05-15/proposal.md`

1. Read the **Why** paragraph aloud.
2. Read **What Changes** bullets aloud.
3. Read **Capabilities** section aloud — note new vs modified split.
4. Say:

   > *"That is 30 seconds for a stakeholder. The Why is in plain language.
   > The Impact section names files but does not write code. This proposal
   > is reviewable by a VP of Customer Success. That is the test."*

## Stop 9 — `design.md` (slide 38, 4 min)

**Open:** `c:/Projects/dou/2026-dou-day-workshop-project/openspec/changes/add-top-clock-2026-05-15/design.md`

1. Read the **Context** paragraph aloud.
2. Highlight **Goals / Non-Goals** — read Non-Goals aloud.
3. Highlight **Risks / Trade-offs** — read aloud.
4. Say:

   > *"Non-Goals are gold. 'User-selectable time zones' sounds nice — but
   > making it an explicit Non-Goal saves a sprint. Risks are named so
   > they are reviewable. Hydration drift is a real engineering trap.
   > Naming it now means the agent will mitigate, not stumble into it."*

## Stop 10 — `tasks.md` (slide 39, 2 min)

**Open:** `c:/Projects/dou/2026-dou-day-workshop-project/openspec/changes/add-top-clock-2026-05-15/tasks.md`

1. Show the three sections: Product Contract, Implementation, Verification And Handoff.
2. Say:

   > *"Tasks group by *who does what*. Section 1 is the BA's product
   > contract. Section 2 is engineering. Section 3 is shared — verification
   > belongs to both. The checkbox is the handoff token. No checkbox = not
   > done. Notice 3.1 is paired text + video QA proof."*

## Stop 11 — Spec delta ADDED (slide 40, 4 min)

**Open:** `c:/Projects/dou/2026-dou-day-workshop-project/openspec/changes/add-top-clock-2026-05-15/specs/top-clock/spec.md`

1. Read the **Requirement** statement aloud.
2. Read the three **Scenarios** aloud (Clock appears, Clock updates, Clock is accessible).
3. Say:

   > *"Given/When/Then. From BDD, 2003. It works for humans, agents, and
   > tests. Notice the concreteness: 'at least two seconds' — not 'soon'.
   > Each scenario is independently verifiable. This is what the spec
   > delta looks like before merge."*

## Stop 12 — Spec delta MODIFIED (slide 41, 3 min)

**Open:** `c:/Projects/dou/2026-dou-day-workshop-project/openspec/changes/add-top-clock-2026-05-15/specs/shell/spec.md`

1. Show `## MODIFIED Requirements` header.
2. Read the modified Single-page shell requirement aloud — point at the new clock mention.
3. Say:

   > *"One change. Two specs touched. The clock is born; the shell is
   > updated. This is the most powerful teaching moment of the workshop.
   > Real changes rarely affect only one capability. SDD makes that
   > explicit. On archive, ADDED appends to the baseline; MODIFIED
   > replaces; REMOVED deletes."*

## Stop 13 — Validation gate (slide 42, 1 min)

If time, run on the projector:

```bash
cd c:/Projects/dou/2026-dou-day-workshop-project
npx @fission-ai/openspec validate --all --strict
```

Then say:

> *"Validation is structural — it does not check whether the spec matches
> business intent. That is your job. The gate prevents broken artifacts
> from archiving; it does not prevent wrong artifacts."*

## Stop 14 — Traceability row (slide 43, 2 min)

**Open:** `c:/Projects/dou/2026-dou-day-workshop-project/docs/qa/traceability-matrix.md`

1. Search for `FR-CLOCK-01` in the file. Show the row.
2. Say:

   > *"One row. Five columns. Requirement → capability → spec path → test
   > and proof → status. This is the BA's signed work. Append-only is
   > sacred. The row exists from `proposed` through `shipped` — never
   > deleted, only updated."*

## Stop 15 — Real behavior proof (slide 44, 2 min)

**Open:** `c:/Projects/dou/2026-dou-day-workshop-project/docs/qa/recordings/top-clock.md`

1. Read the **Browser observations** section aloud.
2. If time, play 5 seconds of `docs/qa/recordings/top-clock.webm`.
3. Say:

   > *"Text proof for auditors. Video proof for stakeholders. Same basename,
   > always paired. The text proof references FR-CLOCK-01. The video proves
   > the clock ticks. The BA closes the loop with this artifact."*

## Stop 16 — Anti-pattern (slide 45, 2 min)

**Open:** `c:/Projects/dou/2026-dou-day-workshop-project/docs/qa/recordings/bottom-jokes.md`

1. Scroll to the **Video Proof** section.
2. Read the "Blocked" paragraph aloud.
3. Say:

   > *"This is a real, documented blocker in the live project. The text
   > proof exists. The video does not. The traceability matrix marks the
   > row `proof-blocked` — the capability cannot ship until both exist.
   > SDD makes 'almost done' impossible to hide. This is exactly the
   > conversation a BA owns: 'can we ship without the recording?' The
   > matrix forces the answer to be visible, not whispered."*

---

## Reflection (slide 46, 3 min)

Hand off to the room. Read the reflection prompt aloud:

> *"Three minutes solo. Pick one element of the live app — a button, a
> chart, the search box. Open the PRD, the spec, the matrix, and the QA
> recording. Find your element in each one. Be ready to share one
> ambiguity that should have been clearer in the spec. Was it the BA's
> job to catch it earlier?"*

Capture 2–3 ambiguities on the flip chart. They feed Part 5.

---

## Pacing fallback

If you fall 5+ minutes behind by Stop 8:

- Skip Stop 13 (Validation gate) — explain it from the slide instead
- Compress Stops 11 and 12 into a single 4-minute spec-delta stop
- Cut the reflection to 2 minutes

If you are 5+ minutes ahead:

- Linger longer on Stop 9 (`design.md`) — it is the BA-friendliest artifact
- Add a reading of one shipped spec from `openspec/specs/forecast/spec.md` for variety
- Run an extra validation command and show what a failed validation looks like
