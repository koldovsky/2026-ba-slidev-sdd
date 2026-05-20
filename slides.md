---
theme: default
title: Spec-Driven Development for BAs
titleTemplate: '%s — SDD Workshop'
author: Business Analysis Workshop
info: |
  ## Spec-Driven Development for Business Analysts
  Live walkthrough of a real SDD project — 2-hour practical workshop.
  Companion materials: workshop/ folder in repo.
layout: cover
background: ./assets/sdd-cover.png
colorSchema: light
transition: slide-left
mdc: true
selectable: true
fonts:
  sans: Inter
  serif: 'Source Serif 4'
  mono: 'JetBrains Mono'
themeConfig:
  primary: '#1e5f74'
drawings:
  persist: false
exportFilename: sdd-ba-workshop
---

# Spec-Driven Development<br/>for Business Analysts

A live walkthrough of a real SDD project — 2 hours, hands-on

<div class="pt-6">
<span class="sdd-tag">Spec Kit</span>
<span class="sdd-tag ml-2">OpenSpec</span>
<span class="sdd-tag ml-2">BMAD</span>
<span class="sdd-tag ml-2">Live walkthrough</span>
</div>

<div class="absolute bottom-8 left-12 right-12 flex justify-between text-sm opacity-80">
<span>BA Workshop · 2 hours · hands-on</span>
<span>Reference project: weather-explorer-lemon.vercel.app</span>
</div>

<!--
Welcome. Set the thesis: AI agents made writing code cheap; they did not make
knowing what code to write cheap. That second gap is where BAs win.
Quick poll: who has used an AI agent on requirements in the last month?
-->

---
layout: center
class: text-center
---

# AI made writing code cheap.

<div class="text-2xl mt-6 max-w-3xl mx-auto leading-relaxed opacity-90">

It did <strong>not</strong> make knowing <em>what</em> code to write cheap.

</div>

<div class="text-xl mt-8 max-w-3xl mx-auto leading-relaxed">

That second gap is <strong>where Business Analysts win</strong> — and SDD is the first toolset built around respecting it.

</div>

<!--
Anchor the whole 2 hours to this thesis. Read it slowly.
Every section returns to this question: does this strengthen the BA's ambiguity gate?
-->

---
layout: default
---

# What you leave with

<div class="grid grid-cols-2 gap-4 mt-2">

<div class="sdd-card">

### 1 · A shared mental model
What Spec-Driven Development is, where it came from, and why three new frameworks appeared in 2025.

</div>

<div class="sdd-card">

### 2 · A working comparison
Spec Kit vs OpenSpec vs BMAD through a BA lens — when each one earns its keep.

</div>

<div class="sdd-card">

### 3 · A real project tour
End-to-end walkthrough of a live SDD project, from product brief to traceability matrix.

</div>

<div class="sdd-card">

### 4 · One artifact you wrote
A `proposal.md` for a small capability, drafted in pairs and ready to drop into a real backlog.

</div>

</div>

<div class="sdd-timer mt-6">2 hours · ~50% theory · ~50% hands-on walkthrough + pair activity</div>

<!--
Confirm everyone has the workshop/ folder open. Confirm the DOU project is
either cloned locally or browsable on GitHub. Tell them: "you don't have to
type code — you have to read artifacts."
-->

---
layout: section
---

# Part 1
## Why specs, why now

<div class="text-lg opacity-80 mt-4">15 minutes · concepts and history</div>

---
layout: two-cols
layoutClass: gap-8
---

# Prose is not a contract

The same paragraph, three readings:

<div class="sdd-note mt-2">

> *"Add a way for users to pause their subscription for a few months."*

</div>

- **Sales hears:** all plans, no penalty
- **Finance hears:** revenue protection rules apply
- **Engineer hears:** ship a button

::right::

<div class="sdd-card is-warning">

### What gets lost

- Which plans qualify
- Maximum pause duration
- Billing during the pause
- Re-activation behavior
- Enterprise exceptions
- Reporting impact

</div>

<div class="sdd-tag mt-4">Three readers · three roadmaps · zero clarifications</div>

<!--
Read each interpretation aloud. Ask: which interpretation would your team build today?
The point: prose is comfortable, but it lets each reader keep their own version.
A spec is a contract — one version that everyone signs off on.
-->

---
layout: two-cols
layoutClass: gap-6
---

# Vibe coding · the ambiguity tax

When the spec lives only in chat history:

- Agent fills the gap with **plausible fiction**
- 3,000 lines of code on the **wrong assumption**
- Reviewer can't tell **invention from intent**
- Re-prompting **multiplies** the problem
- BA gets pulled in **after** the divergence

::right::

<div class="sdd-card">

### What changed in 2024-2026

Cheap, capable agents made **generation** the easy part.
**Knowing what to generate** became the bottleneck.

</div>

<div class="sdd-note mt-4">

*"AI coding assistants are powerful but unpredictable when requirements live only in chat history."* — OpenSpec README

</div>

<!--
"Vibe coding" coined by Andrej Karpathy in early 2025 — letting the agent steer.
SDD is the explicit pushback: the agent is fast, but it cannot guess your business rules.
-->

---
layout: default
---

# Where BA value lives · the ambiguity gate

<div class="grid grid-cols-2 gap-4">

<div class="sdd-card">

### Every framework has this moment

- Spec Kit: `/speckit.clarify`
- OpenSpec: `/opsx:explore` and proposal-before-apply
- BMAD: PM-questioning and brainstorming workflows

The agent **stops** and asks a human:
*"Is this what you actually meant?"*

</div>

<div class="sdd-card">

### That moment is your job

- Surface implicit assumptions
- Name edge cases nobody wants to think about
- Translate fuzzy intent into testable signals
- Say "no, that's not in scope" before code is written

</div>

</div>

<div class="sdd-timer mt-6">SDD doesn't replace BAs — it finally gives them tooling that matches the value they were already creating.</div>

<!--
This is THE thesis slide. Every later section returns to it.
Ask: where in your team does someone already do this work informally?
SDD makes that work first-class — named files, IDs, gates.
-->

---
layout: default
zoom: 0.92
---

# Brief history of SDD

```mermaid
flowchart LR
  A["1968<br/>NATO software crisis"] --> B["1969<br/>Hoare logic"]
  B --> C["1986<br/>Meyer · Design by Contract"]
  C --> D["2001<br/>Agile Manifesto"]
  D --> E["2003<br/>Evans · DDD"]
  E --> F["2003-04<br/>BDD · Given/When/Then"]
  F --> G["2004<br/>Ostroff et al · first published 'SDD'"]
  G --> H["2011<br/>Adzic · Specification by Example"]
  H --> I["2016<br/>Hatoum · industrial use of 'SDD'"]
  I --> J["2024-26<br/>AI agents · spec drift · the wave"]
```

<div class="text-sm opacity-80 mt-3">

The idea is older than the hype. Each step solved a different gap: <strong>verifiability</strong> (Hoare), <strong>executability</strong> (Meyer), <strong>conversation</strong> (Agile + BDD), <strong>traceability</strong> (Adzic). The 2025-26 wave adds: <strong>AI-readability</strong>.

</div>

<!--
Walk the timeline left to right with one sentence per node.
Audience surprise moment: BDD's Given/When/Then is from 2003-04 — twenty years before Spec Kit.
SDD is not new. The frameworks are new packaging for an old discipline.
-->

---
layout: default
---

# The 2025-26 commercial wave

<div class="sdd-grid-3 text-sm">

<div class="sdd-card">

### April 2025
**BMAD-METHOD**
*Brian Madison*
"the antithesis of vibe coding"

</div>

<div class="sdd-card">

### August 2025
**OpenSpec**
*Fission AI*
proposal-before-apply lifecycle

</div>

<div class="sdd-card">

### September 2025
**GitHub Spec Kit**
*GitHub / John Lam*
gated phases, GitHub-native

</div>

<div class="sdd-card">

### 2025
**Kiro**
*AWS*
spec-driven IDE

</div>

<div class="sdd-card">

### 2025-26
**Intent · Auto · others**
SDD for specific stacks

</div>

<div class="sdd-card">

### Common cause
Cheap agents → spec drift visible to everyone → frameworks emerged within months of each other.

</div>

</div>

<div class="sdd-tag mt-4">Same insight, different packaging — pick by team workflow, not loyalty.</div>

<!--
Three frameworks launched within five months of each other. Not coincidence.
Capable AI agents made the cost of unstructured requirements visible at scale.
-->

---
layout: center
class: text-center
---

# A modern definition

<div class="text-2xl mt-6 max-w-4xl mx-auto leading-relaxed">

> "We're moving from <strong>'code is the source of truth'</strong> to <strong>'intent is the source of truth.'</strong>"

</div>

<div class="text-base opacity-80 mt-6">

— GitHub Engineering blog, *Spec-driven development with AI*, September 2025

</div>

<div class="sdd-note mt-8 max-w-3xl mx-auto text-left">

**Spec-Driven Development** is the discipline of treating the specification — the named, structured statement of intent — as the primary artifact, with code as its mechanical consequence.

</div>

<!--
Read the quote slowly. Pause.
Ask: in your project today, what is the source of truth? The Jira ticket? The
last Slack message? The merged PR? When intent lives in three places, drift is guaranteed.
-->

---
layout: two-cols
layoutClass: gap-6
---

# The executability gap

The shared problem all three frameworks fight.

- Markdown specs **don't run themselves**
- Spec drift is **inevitable** as code ships
- Hallucinations are **inevitable** at the agent boundary
- Coverage is **invisible** until something breaks

::right::

<div class="sdd-card is-warning">

### The only durable defense

A human who can read a spec, spot what's missing, and decide whether the answer matters — **before** the agent burns 3,000 lines on the wrong assumption.

</div>

<div class="sdd-note mt-4">

*"Spec drift and hallucination are difficult to avoid; we still need deterministic CI/CD to safeguard architectures."* — Thoughtworks, 2025

</div>

<!--
Important to surface this honestly: SDD does not solve the executability gap.
It just makes the gap visible and reviewable. That's what BAs were doing
informally already; SDD names it.
-->

---
layout: section
---

# Part 2
## SDD as a discipline

<div class="text-lg opacity-80 mt-4">15 minutes · the BA-side concepts</div>

---
layout: default
---

# Core principle

<div class="text-2xl mt-6 max-w-4xl">

The <strong>spec</strong> is the source of truth.<br/>
The <strong>code</strong> is its consequence.

</div>

<div class="grid grid-cols-2 gap-4 mt-8 text-sm">

<div class="sdd-card">

### Practically this means

- Specs change **before** code does
- Every code change cites a spec change
- Specs are **reviewed** like code
- Specs **outlive** any single ticket

</div>

<div class="sdd-card">

### For BAs this means

- Your output is a **mergeable artifact**
- Ambiguity is caught at **review time**, not at sprint end
- Decisions are **citable** — *"see RULE-04"*
- Stakeholders sign off on **the same words** the agent reads

</div>

</div>

<!--
This inverts the traditional flow where requirements feed into a backlog
and disappear. With SDD, the requirement IS the artifact, not a generator
of artifacts.
-->

---
layout: default
zoom: 0.9
---

# Eight artifacts of a spec-driven request

<div class="grid grid-cols-4 gap-3 text-sm">

<div class="sdd-card">

### 1 · Problem
Why are we doing this? What outcome changes?

</div>

<div class="sdd-card">

### 2 · Scope
What is in. What is **explicitly** out.

</div>

<div class="sdd-card">

### 3 · Actors
Who triggers, who is affected, who approves.

</div>

<div class="sdd-card">

### 4 · Workflow
The path from trigger to outcome — steps and branches.

</div>

<div class="sdd-card">

### 5 · Rules
Business rules and policies. Each one named.

</div>

<div class="sdd-card">

### 6 · Constraints
Technical, legal, contractual limits. Each one cited.

</div>

<div class="sdd-card">

### 7 · Open questions
What we **don't yet know** — listed, not hidden.

</div>

<div class="sdd-card">

### 8 · Acceptance signals
How we will know it works — observable, demo-able.

</div>

</div>

<div class="sdd-tag mt-6">Different frameworks package these differently — the eight ideas are universal.</div>

<!--
Ask the room: which of these eight does your team handle worst today?
Most teams say 2 (scope) or 7 (open questions). SDD makes both first-class.
-->

---
layout: default
---

# Decomposition · vague ask to structured spec

```mermaid
flowchart LR
  A["Vague business ask"] --> B["Problem and outcome"]
  B --> C["Scope and exclusions"]
  C --> D["Actors and workflow"]
  D --> E["Rules and constraints"]
  E --> F["Open questions"]
  F --> G["Acceptance signals"]
  G --> H["Backlog-ready spec"]
  H --> I["Traceable change"]
```

Each box is a **named, citable artifact** — not a paragraph buried on page 47.

<!--
Walk the diagram with the pause example from earlier.
Show: each unanswered question becomes a Q-## in the open-questions section.
Each rule becomes a RULE-##. Each AC becomes a SIG-##.
-->

---
layout: default
---

# Where SDD slots into BA work

<div class="grid grid-cols-4 gap-3 text-sm">

<div class="sdd-card">

### Discovery
Brainstorm and shape — vague ask becomes a one-page intent.

**Best fit:** BMAD brainstorming, Spec Kit constitution.

</div>

<div class="sdd-card">

### Refinement
Decompose intent into rules, scope, AC. Surface open questions.

**Best fit:** OpenSpec proposal, Spec Kit clarify.

</div>

<div class="sdd-card">

### Handoff
Hand engineering an artifact, not a meeting.

**Best fit:** any framework — the spec IS the handoff.

</div>

<div class="sdd-card">

### Delivery
Track delta, validate, capture proof, archive.

**Best fit:** OpenSpec lifecycle, GitHub PR-based flows.

</div>

</div>

<div class="sdd-note mt-6">

The frameworks aren't competitors — they specialize in different phases. A mature team uses different tools at different moments.

</div>

<!--
Ask: which phase does your team currently lose specs in?
Most BAs say handoff. SDD makes handoff a file, not a conversation.
-->

---
layout: two-cols
layoutClass: gap-6
---

# Traceability · intent to evidence

The spine of SDD: every business requirement traces forward to test evidence.

- One **stable ID** per requirement
- That ID appears in: spec, tests, PR, demo recording
- Status moves: `proposed` → `accepted` → `shipped`
- A change is a **delta** with explicit ADDED / MODIFIED / REMOVED

::right::

<div class="sdd-card">

### A row from a real project

<div class="sdd-prompt">FR-CLOCK-01 | top-clock | openspec/changes/add-top-clock-2026-05-15/specs/top-clock/spec.md | docs/qa/recordings/top-clock.md + .webm | proposed</div>

</div>

<div class="sdd-tag mt-4">We will see this exact row in Part 4.</div>

<!--
Preview: this is from the real project we will tour.
Trace one requirement end-to-end is the most powerful way to teach SDD.
-->

---
layout: default
---

# ID conventions

A simple, transferable convention used by the project we will tour:

| Prefix | Meaning | Example |
|--------|---------|---------|
| `FR-*` | Functional requirement | `FR-SEARCH-01` — debounced city search |
| `NFR-*` | Non-functional requirement | `NFR-PERF-01` — TTFB under 300 ms |
| `TC-*` | Technical constraint | `TC-STACK-01` — Next.js 16 App Router |
| `BC-*` | Business / UX constraint | `BC-PRIVACY-01` — no analytics |

Status values: `proposed` · `accepted` · `shipped` · `dropped`

<div class="sdd-note mt-4">

The convention is **not** sacred — what matters is that you have one and use it consistently. Stable IDs make every later artifact citable.

</div>

<!--
Stress: pick a convention, write it on one page, and use it forever.
Stable IDs survive ticket migrations, framework switches, even reorgs.
-->

---
layout: section
---

# Part 3
## Three frameworks

<div class="text-lg opacity-80 mt-4">20 minutes · Spec Kit · OpenSpec · BMAD</div>

---
layout: default
zoom: 0.88
---

# Three frameworks · at a glance

| | **GitHub Spec Kit** | **OpenSpec** | **BMAD-METHOD** |
|---|---|---|---|
| **Created** | September 2025 | August 2025 | April 2025 |
| **By** | GitHub (John Lam et al.) | Fission AI | Brian Madison |
| **One-line pitch** | Idea to PR via gated phases | Brownfield change-as-delta | Discovery + agentic SDLC |
| **Install** | `uv tool install specify-cli` | `npm i -g @fission-ai/openspec` | install module + agent |
| **Distribution** | Python / `uv` | Node / npm | Markdown + agent skills |
| **Workflow shape** | Linear phases with gates | Fluid OPSX cycle | Funnel of role agents |
| **Style** | "Plan it" | "Diff it" | "Discover it" |

<div class="text-xs opacity-75 mt-3">

Same eight artifacts. Different containers, different lifecycles, different audiences.

</div>

<!--
The differences are real but small compared to what they have in common.
All three: explicit intent, named files, ambiguity gate, traceability spine.
-->

---
layout: two-cols
layoutClass: gap-6
---

# GitHub Spec Kit

<span class="sdd-tag">GitHub-native</span>
<span class="sdd-tag ml-2">Gated phases</span>

**Slash commands · linear phases:**

- `/speckit.constitution` — governing principles
- `/speckit.specify` — what + why (no tech)
- `/speckit.clarify` — coverage-driven Qs
- `/speckit.plan` — tech stack + arch
- `/speckit.tasks` — ordered tasks
- `/speckit.analyze` — consistency check
- `/speckit.checklist` — *"unit tests for English"*
- `/speckit.implement` — execute

::right::

### Artifacts per feature

`.specify/memory/constitution.md` plus
`specs/NNN-feature/`:
- `spec.md` · `plan.md` · `research.md`
- `data-model.md` · `contracts/`
- `quickstart.md` · `tasks.md`

### BA strengths

- `/speckit.clarify` is a **dedicated ambiguity gate**
- Constitution captures org policy
- Works with 30+ AI agents

### Watch outs

- Python toolchain friction on Windows
- Phase gates feel waterfall-ish for small changes

<!--
Spec Kit is the most opinionated about workflow shape. Best fit when the team
already has GitHub-centric, gated review culture and wants one canonical recipe.
-->

---
layout: two-cols
layoutClass: gap-6
---

# OpenSpec

<span class="sdd-tag">Brownfield-first</span>
<span class="sdd-tag ml-2">Delta-based</span>

**OPSX commands · fluid actions:**

- `/opsx:explore` — think, no structure required
- `/opsx:propose` — folder + planning artifacts
- `/opsx:apply` — implement, update tasks
- `/opsx:sync` — merge delta into baseline
- `/opsx:archive` — finalize change
- *Expanded:* `new`, `continue`, `verify`, `bulk-archive`

::right::

### Artifacts

**Baseline:** `openspec/specs/<domain>/spec.md` (Given/When/Then)

**Per change:** `openspec/changes/<name>/`
- `proposal.md` · `design.md` · `tasks.md`
- `specs/<domain>/spec.md` (delta with **ADDED / MODIFIED / REMOVED** markers)

### BA strengths

- Proposals are **short and stakeholder-shaped**
- Deltas force per-requirement labeling — built-in change log
- Lightweight enough for a single ticket

### Watch outs

- Assumes some baseline exists (or will)
- Fewer governance hooks than Spec Kit

<!--
OpenSpec is the framework we will tour in Part 4 with real artifacts.
Best fit for brownfield work and BAs who want every change to be a reviewable diff.
-->

---
layout: two-cols
layoutClass: gap-6
---

# BMAD-METHOD

<span class="sdd-tag">Agent personas</span>
<span class="sdd-tag ml-2">SDLC-shaped</span>

**Personas · workflow stages:**

- **Phase 1 — Analysis (optional):** brainstorming, research, product brief
- **Phase 2 — Planning:** PM agent → PRD, optional UX spec
- **Phase 3 — Solutioning:** Architect → ADRs, epics, stories
- **Phase 4 — Implementation:** SM creates context-rich stories → Dev → QA → retro

::right::

### Headline feature

Each persona is a **separate workflow** that asks you questions and produces a named artifact: Analyst, PM, UX Expert, Architect, SM, Dev, QA. Plus a brainstorming agent with ~50 techniques.

### BA strengths

- Mirrors **real Agile roles** — zero translation
- The only framework with a **discovery layer**
- Treats AI as **facilitator**, not author
- Stories carry full upstream context

### Watch outs

- Steep learning curve, many modules
- Opinionated Agile vocabulary
- Overkill for tiny features

<!--
*"BMad is the antithesis of vibe coding — you're actually putting thought in,
working with a plan."* — Brian Madison, Tech Lead Journal #255.
Best fit when discovery is the bottleneck, not delivery.
-->

---
layout: default
zoom: 0.85
---

# How they frame business intent

| | Spec Kit | OpenSpec | BMAD |
|---|---|---|---|
| **Intent lives in** | `constitution.md` + `specs/NNN/spec.md` | `proposal.md` (per change) + baseline `specs/<domain>/spec.md` | `product-brief.md` + `prd.md` (or PRFAQ) |
| **Format** | What + why, no tech yet | Why / What changes / Impact | Narrative + structured PRD |
| **Stakeholder readability** | Medium — feature folder is busy | High — proposal is one page | Highest — PRFAQ is press-release shape |
| **Where ambiguity surfaces** | `/speckit.clarify` | `/opsx:explore` + proposal review | PM persona Q&A + brainstorming |
| **Best moment to use** | Pre-build alignment, governance | Per-ticket refinement | Vague-ask discovery |

<div class="sdd-tag mt-3">All three name intent. They differ on how loud and how early.</div>

<!--
Ask: which of these would your stakeholders actually read?
For BAs that's the deciding axis. The strictest spec format that nobody reads is worthless.
-->

---
layout: default
zoom: 0.85
---

# How they capture rules · scope · constraints

| | Spec Kit | OpenSpec | BMAD |
|---|---|---|---|
| **Rules** | `spec.md` requirements section | Baseline spec + delta `## ADDED Requirements` | PRD requirement list + epic constraints |
| **Scope and exclusions** | `spec.md` non-goals + constitution | Per-change proposal + delta MODIFIED markers | PRD out-of-scope + ADR non-goals |
| **Constraints** | `plan.md` technical, `constitution.md` policy | `design.md` per change + ADRs | `architecture.md` + ADRs |
| **Assumptions** | `research.md` | `design.md` Context + Risks | `product-brief.md` + `addendum.md` |
| **Open questions** | `/speckit.clarify` output | `proposal.md` Open Questions section | PM persona output + brainstorming notes |

<div class="sdd-note mt-3">

The same eight artifact types; what changes is **which file holds them** and **when in the lifecycle** they get filled.

</div>

<!--
For BAs the lesson: don't relearn the artifacts. Learn the file map for whichever framework your team picks.
-->

---
layout: default
zoom: 0.85
---

# How they support traceability

| | Spec Kit | OpenSpec | BMAD |
|---|---|---|---|
| **Requirement IDs** | Optional, presets add them | None enforced — many teams add | None enforced — many teams add |
| **Change history** | Git history + per-feature folder | Built in — every change is a delta with archive folder | Story files reference epic + PRD by name |
| **Cross-artifact links** | File path references | File path references + ADDED/MODIFIED markers | Implicit context-load in story files |
| **Test ↔ requirement** | `/speckit.checklist` + V-Model extension | Manual via traceability matrix | Manual via QA persona |
| **Audit trail** | PR reviews | `openspec/changes/archive/YYYY-MM-DD-name/` | Decision log + retro docs |

<div class="sdd-tag mt-3">OpenSpec ships strongest traceability defaults. The other two earn it through discipline.</div>

<!--
This matters for regulated work — financial services, healthcare, insurance.
If your team needs to answer "where did this requirement come from?" SDD has answers.
-->

---
layout: default
---

# Choosing structure · a decision tree

```mermaid
flowchart TD
  Start[Start with the team and the work] --> Q1{Brownfield project<br/>with code already?}
  Q1 -->|Yes| Q2{Need per-change<br/>review and diff?}
  Q1 -->|No, greenfield| Q3{Discovery is<br/>the hard part?}
  Q2 -->|Yes| OpenSpec[OpenSpec lead]
  Q2 -->|No, governance is| SpecKit[Spec Kit lead]
  Q3 -->|Yes| BMAD[BMAD lead]
  Q3 -->|No, plan is clear| Q4{GitHub-centric<br/>review culture?}
  Q4 -->|Yes| SpecKit
  Q4 -->|No| Hybrid[Hybrid approach]
```

<div class="text-sm opacity-80 mt-3">

The most common pattern in mature teams: **BMAD for discovery → OpenSpec for delivery**.

</div>

<!--
Walk the tree with the room. Most teams land on hybrid — that is fine.
Lead with one for the loudest moment, augment with another for weaknesses.
-->

---
layout: two-cols
layoutClass: gap-6
---

# Hybrid · BMAD discovery + OpenSpec delivery

The most defensible real-world pattern:

1. **BMAD analyst + PM** persona for **vague-ask discovery**
2. Output: **product brief** + first-cut PRD
3. **OpenSpec init** on the same repo
4. Per ticket: a **`proposal.md`** in `openspec/changes/`
5. Spec deltas merge into baseline on archive
6. Stable IDs survive both halves

::right::

<div class="sdd-card">

### Why this works

- BMAD's brainstorming gives you **scope** before delivery starts
- OpenSpec's deltas give you **traceability** through delivery
- Stakeholder-readable artifacts at **both** ends
- AI agents have rich context throughout

</div>

<div class="sdd-tag mt-4">No framework loyalty needed — pick by phase, not by religion.</div>

<!--
Ask: would your team accept "use BMAD here, OpenSpec there" or do they want
one tool? Both answers are valid. SDD is bigger than any one framework.
-->

---
layout: section
---

# Part 4
## Live walkthrough · Weather Explorer

<div class="text-lg opacity-80 mt-4">40 minutes · one capability end-to-end</div>

---
layout: two-cols
layoutClass: gap-6
---

# Meet the project

**Weather Explorer / Weekend Trip Planner** — the workshop demo for DOU Day 2026.

- Next.js 16, React 19, Tailwind 4
- Open-Meteo APIs (no API keys)
- Built using the **9-phase agentic process**
- Every artifact is reviewable

**Live:** [weather-explorer-lemon.vercel.app](https://weather-explorer-lemon.vercel.app)

::right::

<div class="sdd-card">

### Why we tour it

The **process is the deliverable**, not just the app.

- 7 capabilities shipped via OpenSpec
- 2 in-flight changes for our walkthrough
- PRD, ADRs, traceability matrix, paired QA proofs — all in the repo

</div>

<div class="sdd-note mt-4">

**Follow-along:** open `workshop/participant-followalong.md` for the file tab order.

</div>

<!--
Open the live URL on the projector for 30 seconds.
Then switch to the repo. The point is: every UI element you saw has a paper trail.
-->

---
layout: default
---

# The 9-phase agentic process

```mermaid
flowchart LR
  P0["P0<br/>Bootstrap"] --> P1["P1<br/>MCP + skills"]
  P1 --> P2["P2<br/>AGENTS.md"]
  P2 --> P3["P3<br/>PRD"]
  P3 --> P4["P4<br/>DESIGN.md + ADRs"]
  P4 --> P5["P5<br/>MVP plan"]
  P5 --> P6["P6<br/>OpenSpec cycle"]
  P6 --> P7["P7<br/>Handoff + verify"]
  P7 --> P8["P8<br/>Parallel worktrees"]
  P8 --> P6
```

<div class="text-sm opacity-80 mt-3">

Phases 0-5 set up the **contracts**. Phase 6 is where the **OpenSpec loop** lives — one change, one PR, one demo recording. Phases 7-8 are validation and parallel delivery.

</div>

<!--
This is a real, documented workflow used to build the live app.
We will tour Phases 3, 5, and 6 in detail. Phase 6 is where SDD pays off most.
-->

---
layout: two-cols
layoutClass: gap-6
---

# Phase 0-2 · contracts before code

**Phase 0 · Bootstrap**
```bash
npx create-next-app
npx shadcn@latest init -d
npx @fission-ai/openspec@latest init
```

**Phase 1 · MCP + agent skills**
- `.cursor/mcp.json` — context7, chrome-devtools
- Agent skills in `.cursor/skills/`, `.agents/skills/`

**Phase 2 · AGENTS.md**
- Stack pinned, import boundaries
- Verification gates, DoD per capability

::right::

<div class="sdd-card">

### Why this matters for BAs

The agent and the BA share a **common contract** before any feature work starts.

- Same handoff protocol every session
- Same verification gates every change
- Same definition of done

When you write a `proposal.md` in Phase 6, the agent already knows the rules.

</div>

<div class="sdd-note mt-4">

File: [`AGENTS.md`](https://github.com/koldovsky/weather-explorer/blob/master/AGENTS.md) — read it on screen for 60 seconds.

</div>

<!--
Open AGENTS.md on the projector. Highlight: handoff protocol section,
verification gates, DoD checklist. Note: a BA can read this end to end.
-->

---
layout: default
zoom: 0.85
---

# Phase 3 · PRD with stable IDs

`docs/prd.md` is the **single source of truth**. Specs, tests, PRs, recordings reference these IDs.

```text
| ID          | Description                                                     | Status   |
| ----------- | --------------------------------------------------------------- | -------- |
| FR-SHELL-01 | Single-page app with top bar and main content area              | proposed |
| FR-SHELL-02 | Layout adapts at 768 and 1280 px breakpoints                    | proposed |
| FR-CLOCK-01 | Header shows accessible local-time clock that updates live      | proposed |
| FR-SEARCH-01| Free-form city search with debounced suggestions                | proposed |
| FR-JOKES-01 | Footer shows deterministic Ukrainian weather-themed jokes       | proposed |
| BC-PRIVACY-01| No analytics, no third-party trackers                          | accepted |
```

<div class="sdd-tag mt-3">Stable IDs are the spine. Every later artifact cites them.</div>

<!--
Show docs/prd.md on screen. Read FR-CLOCK-01 aloud — it is the requirement
we will trace end-to-end. Note: the FR-* prefix is the BA's contribution.
-->

---
layout: two-cols
layoutClass: gap-6
---

# Phase 4 · design contract

**`DESIGN.md`** — visual and UX rules
- Linear-inspired tokens via `npx getdesign add linear.app`
- ~548 lines of YAML-frontmatter design tokens
- Referenced by every spec

**ADRs** — architecture decisions
- `docs/adr/0001-design-system-from-getdesign-md.md`
- `docs/adr/0002-osm-tiles-and-attribution.md`

::right::

<div class="sdd-card">

### Why BAs care about ADRs

ADRs make **non-negotiable** decisions citable:

- *"OSM tiles require attribution"* — `ADR-0002`
- Cites `FR-MAP-04` and `TC-MAP-01`
- Status: **accepted**

When a stakeholder asks *"why must we show that copyright?"* you cite **one file** — not a 90-minute meeting.

</div>

<!--
ADRs are short. Three sections: status, context, decision.
For BAs they are gold — they answer "why" without re-litigating.
-->

---
layout: default
---

# Phase 5 · MVP capability plan

```mermaid
flowchart LR
  Shell["1. shell<br/>FR-SHELL-*"]
  Search["2. city-search<br/>FR-SEARCH-*"]
  Forecast["3. forecast<br/>FR-FORECAST-*"]
  Map["4. map<br/>FR-MAP-*"]
  Comfort["5. comfort-score<br/>FR-COMFORT-*"]
  Anim["6. animated-bg<br/>FR-ANIM-*"]
  Compare["7. weekend-compare<br/>FR-COMPARE-*"]
  Shell --> Search
  Search --> Forecast
  Shell --> Map
  Forecast --> Comfort
  Forecast --> Anim
  Map -.-> Compare
  Forecast --> Compare
  Comfort --> Compare
```

<div class="text-sm opacity-80 mt-2">

One capability = one OpenSpec change = one branch = one PR = one demo recording. Solid arrows are hard dependencies; dotted arrows are useful but not blocking.

</div>

<!--
This is the BA's job: slice intent into shippable capabilities and order them.
Source: docs/mvp-capability-plan.md. Open it on screen.
-->

---
layout: two-cols
layoutClass: gap-6
---

# Phase 6 · meet a real change

**Folder:** `openspec/changes/add-top-clock-2026-05-15/`

```text
add-top-clock-2026-05-15/
├── proposal.md
├── design.md
├── tasks.md
└── specs/
    ├── top-clock/spec.md   ← ADDED
    └── shell/spec.md       ← MODIFIED
```

::right::

<div class="sdd-card">

### What we will look at

1. The **proposal** — why and what
2. The **design** — decisions and trade-offs
3. The **tasks** — checkbox plan
4. The **spec delta** — ADDED + MODIFIED
5. The **validation gate**
6. The **traceability** row
7. The **real-behavior proof**

</div>

<div class="sdd-tag mt-4">One requirement: `FR-CLOCK-01`. We trace it through every artifact.</div>

<!--
This is the centerpiece of the workshop. Slow down. Open each file.
The room should follow along in their own copies if they have the repo.
-->

---
layout: default
zoom: 0.82
---

# `proposal.md` · why and what

```text
## Why

The workshop demo needs a small, visible "agent can ship a tiny user-facing capability"
example that is easy to verify live. A top-page clock gives the app an immediately
observable UI change without touching weather data, maps, or deployment.

## What Changes

- Add a compact live local-time clock to the app header/top area.
- Add PRD requirement `FR-CLOCK-01` for the demo capability.
- Add centralised Ukrainian/English UI strings for the clock label.
- Add QA proof and traceability links for the capability.

## Capabilities

### New Capabilities
- `top-clock`: Shows a small accessible clock in the page header.

### Modified Capabilities
- `shell`: The header requirement is extended by an adjacent, non-blocking clock affordance.

## Impact

- Affects `components/shell/Header.tsx`, a new small client component, and i18n string tables.
- Updates documentation and QA artifacts only; no new dependencies, API routes, storage, or external services.
```

<div class="text-sm opacity-80 mt-2">

A stakeholder can read this in **30 seconds**. That is the BA-friendliness test.

</div>

<!--
Read aloud. Note structure: Why → What Changes → Capabilities → Impact.
Each section is short. The proposal is a *cover letter*, not the spec itself.
-->

---
layout: default
zoom: 0.78
---

# `design.md` · decisions and trade-offs

```text
## Context
The app already has a server-rendered shell header in components/shell/Header.tsx
and centralised strings in lib/i18n. A live clock is time-dependent UI, so
rendering the actual current time during server render would risk hydration mismatch.

## Goals / Non-Goals
**Goals:**
- Show a compact live local-time clock in the header/top page area.
- Keep the header accessible and stable on mobile.
- Keep all product copy in the central i18n tables.
**Non-Goals:**
- User-selectable time zones.
- Persistence or user preferences.
- Server-provided time synchronization.

## Decisions
- Implement the clock as a small client component nested inside the server-rendered header.
- Render a short Ukrainian label and a `time` element with an accessible label.
- Use existing DESIGN.md/Tailwind tokens. No custom CSS is needed.

## Risks / Trade-offs
- Hydration drift if time is rendered on the server → initialise with a placeholder
  and set the time after mount.
- Header crowding on small screens → hide the decorative label below `sm`.
```

<div class="sdd-tag mt-2">Non-Goals are gold for BAs — they prevent scope creep before it starts.</div>

<!--
Highlight Non-Goals. These are what a BA argues for hardest.
"User-selectable time zones" sounds nice — explicit Non-Goal saves a sprint.
-->

---
layout: two-cols
layoutClass: gap-6
---

# `tasks.md` · checkbox plan

```text
## 1. Product Contract

- [x] 1.1 Add FR-CLOCK-01 to the PRD
- [x] 1.2 Add traceability coverage with proof links

## 2. Implementation

- [x] 2.1 Add Ukrainian and English clock strings
- [x] 2.2 Implement a small accessible client-side header clock
- [x] 2.3 Place the clock in the existing header

## 3. Verification And Handoff

- [x] 3.1 Create QA recording text proof and paired video
- [x] 3.2 Run verification commands and record results
- [x] 3.3 Update current-state and append journal entry
```

::right::

<div class="sdd-card">

### Why this is BA-relevant

- Tasks group by **contract** type: product, implementation, verification
- BA owns 1.x — the **product contract**
- Engineering owns 2.x
- Both share 3.x — the **proof handoff**

The checkbox is the handoff token. No checkbox = not done.

</div>

<!--
A BA-friendly tasks file is structured by *who does what*. Note the
"Verification" section is shared — the BA is involved through to demo proof.
-->

---
layout: default
zoom: 0.78
---

# Spec delta · ADDED requirements

The new capability `top-clock` ADDS a requirement to the baseline:

```text
## ADDED Requirements

### Requirement: Header live clock

The app SHALL display a compact live local-time clock in the top page header.

#### Scenario: Clock appears in the header
- **WHEN** the user opens the homepage
- **THEN** the top header contains a visible clock using HH:MM:SS local-time format
- **AND** the clock is adjacent to existing header actions without hiding the app name

#### Scenario: Clock updates while page is open
- **WHEN** the page remains open for at least two seconds
- **THEN** the visible clock value changes without requiring a page refresh

#### Scenario: Clock is accessible
- **WHEN** assistive technology reads the header
- **THEN** the clock exposes an accessible Ukrainian label that identifies it as the local time
```

<div class="sdd-tag mt-2">Given/When/Then is from BDD (2003-04). It works with humans, agents, and tests.</div>

<!--
Read each scenario aloud. Note: each one is independently verifiable.
"At least two seconds" — concrete. Not "soon" or "eventually".
-->

---
layout: default
zoom: 0.82
---

# Spec delta · MODIFIED requirements

The same change MODIFIES the existing `shell` capability:

```text
## MODIFIED Requirements

### Requirement: Single-page shell

The app SHALL render a single-page shell composed of a top header,
a main content area, and a footer.

#### Scenario: Empty state on first load
- **Given** the user opens the homepage with no query parameters
- **When** the page loads
- **Then** the header shows the app name, a compact local-time clock,
  and the GitHub link
- **And** the main area renders a hero "Прогноз погоди для подорожей" copy
- **And** the search input is centered and prominent
- **And** the footer shows "Дані: Open-Meteo · Мапа: © OpenStreetMap contributors"
```

<div class="sdd-note mt-3">

**One change · two specs.** `top-clock` is born; `shell` is updated. Both deltas land in the same change folder.

</div>

<!--
This is the most powerful teaching slide in the deck.
A real change rarely affects only one capability. SDD makes that explicit.
-->

---
layout: two-cols
layoutClass: gap-6
---

# Validation gate

Before the change can archive:

```bash
npx @fission-ai/openspec validate --all --strict
```

Plus the project verification gates from `AGENTS.md`:

```bash
npm run lint
npx tsc --noEmit
npm test
npm run build
```

::right::

<div class="sdd-card">

### What this catches

- Spec syntax errors
- Missing scenarios
- Broken cross-references
- Schema violations on `proposal.md` / `design.md` / `tasks.md`

</div>

<div class="sdd-card is-warning mt-4">

### What it does NOT catch

The **executability gap** — a spec can validate cleanly and still be wrong.

That is your job.

</div>

<!--
Validation is necessary, not sufficient. The strict validate is structural —
it does not check whether the spec matches business intent. Humans do.
-->

---
layout: default
zoom: 0.78
---

# Traceability matrix · the spine

`docs/qa/traceability-matrix.md` — append-only, one row per requirement.

```text
| Requirement   | Capability     | Spec (change folder)                                            | Test / proof                                       | Status        |
| ------------- | -------------- | --------------------------------------------------------------- | -------------------------------------------------- | ------------- |
| FR-SHELL-01   | shell          | 2026-05-12-add-shell-and-search/specs/shell/spec.md              | shell-and-search.md + .webm                        | shipped       |
| FR-CLOCK-01   | top-clock      | add-top-clock-2026-05-15/specs/top-clock/spec.md                 | top-clock.md + .webm                               | proposed      |
| FR-SEARCH-01  | city-search    | 2026-05-12-add-shell-and-search/specs/city-search/spec.md        | shell-and-search.md + .webm                        | shipped       |
| FR-JOKES-01   | bottom-jokes   | add-bottom-jokes-2026-05-15/specs/bottom-jokes/spec.md           | bottom-jokes.md; video proof blocked               | proof-blocked |
| FR-FORECAST-01| forecast       | openspec/specs/forecast/spec.md                                  | forecast.md + .webm                                | shipped       |
```

<div class="sdd-tag mt-2">FR-CLOCK-01 → spec → test → status. One row, the entire story.</div>

<!--
This is the BA's deliverable. The matrix is what auditors, sponsors, and
new team members read to answer "are we done?". Append-only is sacred.
-->

---
layout: two-cols
layoutClass: gap-6
---

# Real behavior proof

`docs/qa/recordings/top-clock.md`:

```text
Capability: top-clock
Requirement: FR-CLOCK-01

## Browser observations
- Header showed: Weather Explorer,
  Локальний час, HH:MM:SS, GitHub
- Clock tick check:
  - first value: 17:12:51
  - second value (~2.1s):  17:12:53
  - changed: true
  - accessible label: Локальний час: 17:12:51
- Console: no warnings or errors

## Coverage
- FR-CLOCK-01: covered by snapshot,
  browser tick evaluation, and paired
  .webm recording.
```

::right::

<div class="sdd-card">

### Definition of Done

A capability is shipped only when **both** exist:

- `docs/qa/recordings/<capability>.md`
- `docs/qa/recordings/<capability>.webm` *(or `.mp4`)*

**Same basename. Always paired.**

</div>

<div class="sdd-tag mt-4">Text + video → undeniable evidence the capability works.</div>

<!--
The text proof is what auditors read. The video is what stakeholders watch.
Both reference FR-CLOCK-01. The BA closes the loop with this artifact.
-->

---
layout: default
---

# Anti-pattern · `FR-JOKES-01` is "proof-blocked"

A second in-flight change, `add-bottom-jokes-2026-05-15`, ships text proof but **no video**.

<div class="sdd-card is-warning mt-4">

### From `docs/qa/recordings/bottom-jokes.md`

> *"Blocked: Chrome DevTools MCP in this session exposes page snapshot, console, network, screenshot, and Lighthouse tools, but no video recording tool. No `.webm` / `.mp4` was created, so this capability is not full DoD-complete."*

</div>

<div class="grid grid-cols-2 gap-4 mt-4 text-sm">

<div class="sdd-card">

### What it shows
The DoD gates are **enforced** — text proof alone marks the row `proof-blocked` in the traceability matrix.

</div>

<div class="sdd-card">

### Why this is BA-relevant
This is exactly the conversation a BA owns: *"can we ship without the recording?"* The matrix forces the answer to be visible, not whispered.

</div>

</div>

<!--
This is a real, documented blocker in the live project.
SDD makes "almost done" impossible to hide. Powerful teaching moment.
-->

---
layout: default
---

# Reflection · trace one requirement

<div class="sdd-timer">3 minutes · individual</div>

<div class="grid grid-cols-2 gap-4 mt-4">

<div class="sdd-card">

### Pick one
Open the live app: [weather-explorer-lemon.vercel.app](https://weather-explorer-lemon.vercel.app)

Pick **one** thing you see — a button, a chart, the search box, the comfort badge.

</div>

<div class="sdd-card">

### Find it everywhere

1. PRD row in `docs/prd.md`
2. Spec scenario in `openspec/specs/<cap>/spec.md`
3. Traceability row in `docs/qa/traceability-matrix.md`
4. QA recording text + video

</div>

</div>

<div class="sdd-note mt-4">

Be ready to share **one ambiguity you spotted** — something that should have been clearer in the spec. Was catching it the BA's job?

</div>

<!--
Three minutes is short on purpose — pressure surfaces what matters fast.
Debrief: collect 2-3 ambiguities. They feed Part 5.
-->

---
layout: cover
class: text-center
background: ./assets/sdd-cover.png
---

# Break · 5 minutes

<div class="text-xl mt-6 opacity-90">Stretch · check the live app · talk to the person next to you</div>

<div class="sdd-timer mt-8">Resume in 5</div>

<!--
Hard cut. Resume on time. Use the break to reset the room.
-->

---
layout: section
---

# Part 5
## BA superpowers · pair activity

<div class="text-lg opacity-80 mt-4">15 minutes · apply on a toy capability</div>

---
layout: two-cols
layoutClass: gap-6
---

# Backlog readiness · before and after

**Before SDD**

- Story: *"As a user I want to see the time"*
- AC: *"Time displays correctly"*
- Open questions: ???
- Out of scope: ???
- Dependencies: ???

::right::

**After SDD (real `top-clock` change)**

- Capability: `top-clock`
- Requirement: `FR-CLOCK-01`
- Spec: 3 Given/When/Then scenarios
- Non-Goals: time zones, persistence, server time sync
- Risks: hydration drift (named, mitigated)
- Proof: `top-clock.md` + `.webm`

<div class="sdd-tag mt-4">Same feature. Same effort. Vastly different review experience.</div>

<!--
The "after" version is what we just toured. Note: it took ~1 hour of BA work
plus ~2 hours of agent + dev time. The clarity earns back days at every later phase.
-->

---
layout: two-cols
layoutClass: gap-6
---

# Prompt quality · vague vs structured

**Vague prompt**

```text
Add a clock to the header. Make it
look nice. Update tomorrow.
```

What the agent does: invents a design, picks a font, decides whether it ticks server-side, ships in 5 minutes — wrong on three of those choices.

::right::

**Structured prompt**

```text
Implement FR-CLOCK-01 per
openspec/changes/add-top-clock-2026-05-15/.
Honor the design.md Decisions and Risks.
Touch only files listed in the Impact section.
Update tasks.md as you go. Stop when 2.x is
checked and run npm run lint && npm test.
```

What the agent does: reads four files, ships exactly the change, checks boxes, asks if anything is unclear before deviating.

<div class="sdd-tag mt-4">Same agent. Same model. Specs change the prompt budget.</div>

<!--
Highlight: the structured prompt is *shorter* and *more powerful*.
Context engineering > prompt engineering. Specs ARE context.
-->

---
layout: default
---

# Pair activity · write a `proposal.md`

<div class="sdd-timer">15 minutes · pairs · drop into a real backlog Monday</div>

<div class="grid grid-cols-2 gap-4 mt-4 text-sm">

<div class="sdd-card">

### Toy capability
**`daylight-progress`** — a thin progress bar in the header showing how much of today's daylight has elapsed (between sunrise and sunset).

The same kind of small, demo-able change as `top-clock` — but with new ambiguity.

</div>

<div class="sdd-card">

### Your task
Open `workshop/pair-activity-proposal.md`. Fill the **proposal.md** template:

1. **Why** — one paragraph
2. **What Changes** — 3-5 bullets
3. **Capabilities** — new and modified
4. **Impact** — files and dependencies

</div>

</div>

<div class="sdd-note mt-4">

You will **not** write code. You will not write tests. You will draft an artifact a BA can hand to a real engineering team. Treat ambiguity as the deliverable.

</div>

<!--
Hand out the worksheet from workshop/pair-activity-proposal.md.
Tell pairs: the goal is not a perfect proposal. The goal is to surface the
ambiguity *before* you imagine code.
-->

---
layout: default
zoom: 0.85
---

# Pair activity · scaffold

```text
# Proposal · daylight-progress

## Why
[one paragraph: what user problem, why now, what changes if we ship it]

## What Changes
- Add a [...] capability that [...]
- Add PRD requirement FR-DAYLIGHT-01 for [...]
- Modify [shell] capability to host the affordance
- Add QA proof and traceability links

## Capabilities

### New Capabilities
- `daylight-progress`: [one sentence]

### Modified Capabilities
- `shell`: [one sentence]

## Impact
- Affects: [file paths]
- New dependencies: [none expected]
- Risks: [data source? a11y? hydration? night-time behavior?]

## Open Questions
- Q-DAYLIGHT-01: [...]
- Q-DAYLIGHT-02: [...]
```

<div class="sdd-tag mt-2">Open Questions section is non-optional — name what you do not yet know.</div>

<!--
Walk through the scaffold. Note: Open Questions section is the BA's signature.
Stakeholders agree to the proposal *because* the unknowns are visible.
-->

---
layout: default
---

# Debrief · what surfaced?

<div class="grid grid-cols-3 gap-3 text-sm mt-4">

<div class="sdd-card">

### Ambiguities you named
What did your "Why" or "What Changes" make obvious that the prose hadn't?

</div>

<div class="sdd-card">

### Open questions you listed
Which ones surprised you? Which ones did your pair disagree on?

</div>

<div class="sdd-card">

### Non-Goals you wished you had
What did you almost include — and then catch yourself?

</div>

</div>

<div class="sdd-note mt-6">

**Round-robin · 60 seconds per pair.** Share **one** ambiguity caught **and** one open question. Facilitator captures on flip chart.

</div>

<!--
The proposal does not need to be finished. The conversation it enables is
the deliverable. Capture 4-5 ambiguities on the board — these become Q-## items.
-->

---
layout: section
---

# Part 6
## Limits and anti-patterns

<div class="text-lg opacity-80 mt-4">10 minutes · when SDD hurts more than it helps</div>

---
layout: two-cols
layoutClass: gap-6
---

# Over-specifying too early

The waterfall trap dressed in markdown.

- Spec'ing 14 requirements before the team has shipped one
- Adding `MUST` and `SHALL` to every line
- Treating the proposal as a contract before it is a draft
- Refusing to start work until "the spec is complete"

::right::

<div class="sdd-card is-warning">

### Why it kills SDD

Specs that are **never wrong** are specs that are **never read**. The point of a `proposal.md` is that it surfaces ambiguity *before* delivery — not that it solves it forever.

</div>

<div class="sdd-tag mt-4">Ship the proposal at "good enough to argue". Iterate via deltas.</div>

<!--
SDD inherits from Agile, not from V-Model. A proposal at 80% confidence
is more valuable than a perfect spec a sprint later.
-->

---
layout: two-cols
layoutClass: gap-6
---

# Pseudo-architecture creep

When BAs accidentally write the CTO's job.

- "We will use PostgreSQL" in a proposal.md
- "Implement with Server Components" in scope
- "Cache for 60 seconds" in a business rule
- "Use react-query" in acceptance signals

::right::

<div class="sdd-card is-warning">

### The signal

If your spec only an engineer can read, you have written design — not requirements.

</div>

<div class="sdd-card">

### The fix
Move technical decisions to:
- `design.md` (per change)
- `docs/adr/*.md` (architecture)
- `AGENTS.md` (stack pin)

Keep `proposal.md` and `spec.md` framework-free.

</div>

<!--
This is the most common BA failure mode in SDD. The cure is the file map:
proposal = stakeholder. design = engineer. ADR = architect. Don't mix them.
-->

---
layout: default
---

# Stakeholder readability erosion

<div class="grid grid-cols-2 gap-4 text-sm mt-4">

<div class="sdd-card is-warning">

### Symptoms
- Proposals nobody outside the team reads
- Specs full of acronyms and references
- Stakeholders sign off on summaries instead of artifacts
- "I trust you, just ship it"

</div>

<div class="sdd-card">

### The fix

- Put the `Why` in **plain language**
- Quote the user, not the framework
- One artifact per ticket (a stakeholder will read **one** file)
- Maintain a glossary of IDs and capabilities

</div>

</div>

<div class="sdd-tag mt-6">If your VP cannot read your proposal in 90 seconds, your proposal is wrong.</div>

<!--
Test: read the top-clock proposal.md aloud to your partner. Did it make sense
to a non-technical listener? If yes, you have a real spec. If not, rewrite the Why.
-->

---
layout: default
---

# When NOT to use SDD

<div class="grid grid-cols-3 gap-3 text-sm mt-4">

<div class="sdd-card">

### Exploratory spikes
Time-boxed research, throwaway prototypes, A/B tests where the question matters more than the artifact.

</div>

<div class="sdd-card">

### One-off ops scripts
Three lines of Bash to clean up logs. Don't write a `proposal.md` for it.

</div>

<div class="sdd-card">

### Ultra-personal tools
Solo developer, one-day automation, no audit trail required.

</div>

<div class="sdd-card">

### Pre-commitment phase
Strategy and roadmap belong in different artifacts (BMAD product brief, OKRs, leadership memos).

</div>

<div class="sdd-card">

### Crisis response
Production is on fire — fix first, document the change after.

</div>

<div class="sdd-card">

### When stakeholders won't read it
SDD without a reader is overhead. Build the reading habit first.

</div>

</div>

<!--
SDD is a tool, not a religion. Knowing when to skip it is a senior BA skill.
-->

---
layout: default
---

# Hybrid playbook · pick the tool per phase

<div class="grid grid-cols-2 gap-4 mt-4 text-sm">

<div class="sdd-card">

### Discovery (before commit)
- BMAD analyst + brainstorming
- One product brief
- Optional PRFAQ for execs

</div>

<div class="sdd-card">

### Refinement (per ticket)
- OpenSpec proposal
- Validated, mergeable diff against baseline

</div>

<div class="sdd-card">

### Cross-team alignment
- Spec Kit constitution
- Once per org, rarely changed

</div>

<div class="sdd-card">

### Delivery
- OpenSpec apply + archive
- Traceability matrix update

</div>

<div class="sdd-card">

### Architecture
- ADRs in `docs/adr/`
- Independent of framework

</div>

<div class="sdd-card">

### Verification
- Per-capability QA proof
- Same-basename `.md` + `.webm`

</div>

</div>

<div class="sdd-tag mt-6">No framework loyalty. Phase-aware tool choice. The BA is the conductor.</div>

<!--
This is the most defensible mature pattern. Don't pitch one framework; pitch
the discipline of phase-aware artifacts.
-->

---
layout: default
---

# Key takeaways

<div class="grid grid-cols-1 gap-3 mt-4">

<div class="sdd-card">

### 1 · Specs are contracts, not memos
A spec everyone signs is a spec the agent will follow. Prose lets each reader keep their own version.

</div>

<div class="sdd-card">

### 2 · The eight artifacts are universal
Problem · scope · actors · workflow · rules · constraints · open questions · acceptance signals. The frameworks differ on packaging, not substance.

</div>

<div class="sdd-card">

### 3 · BAs own the ambiguity gate
Spec Kit `clarify`, OpenSpec `propose`, BMAD PM persona — every framework has a moment that asks the BA to surface what's missing. That moment is the deliverable.

</div>

<div class="sdd-card">

### 4 · Traceability is the spine
One stable ID per requirement, cited in spec, test, PR, and demo. The traceability matrix is the BA's signed work.

</div>

<div class="sdd-card">

### 5 · SDD does not replace BAs — it gives them tooling
AI agents made writing code cheap. Knowing what to write stays human work, and SDD is the first toolset that respects it.

</div>

</div>

<!--
Round-robin: each participant says one thing they will change Monday.
A template, a guardrail line, a proposal habit. One small change beats one big plan.
-->

---
layout: two-cols
layoutClass: gap-6
---

# Resources

### Frameworks
- [GitHub Spec Kit](https://github.com/github/spec-kit)
- [OpenSpec](https://github.com/Fission-AI/OpenSpec)
- [BMAD-METHOD](https://github.com/bmad-code-org/BMAD-METHOD)

### Reading
- *Spec-driven development with AI* — GitHub blog
- *Spec-driven development unpacked* — Thoughtworks
- *Effective context engineering* — Anthropic
- Brian Madison on Tech Lead Journal #255

### Reference project
- App: [weather-explorer-lemon.vercel.app](https://weather-explorer-lemon.vercel.app)
- Repo: github.com/koldovsky/weather-explorer

::right::

### In this workshop folder

| Path | Contents |
|------|----------|
| `slides.md` | This deck |
| `workshop/README.md` | Facilitator run sheet |
| `workshop/walkthrough-script.md` | Part 4 file paths + cues |
| `workshop/participant-followalong.md` | Tab order for the tour |
| `workshop/pair-activity-proposal.md` | Part 5 worksheet |
| `workshop/reflection-prompts.md` | Checkpoint prompts |
| `workshop/legacy/` | Previous workshop materials |

### Commands

```bash
npm install
npm run dev      # presenter mode
npm run export   # PDF (--per-slide)
```

<!--
Encourage forking the workshop folder.
The reference project is the most valuable artifact — point people there for the long tail of learning.
-->

---
layout: cover
background: ./assets/sdd-cover.png
class: text-center
---

# Thank you

Questions · feedback · fork the materials

<div class="text-lg opacity-90 mt-4 max-w-2xl mx-auto">

**AI made writing code cheap.<br/>You make knowing what to write valuable.**

</div>

<div class="mt-8 flex justify-center gap-2 flex-wrap">
<span class="sdd-tag">Spec Kit</span>
<span class="sdd-tag">OpenSpec</span>
<span class="sdd-tag">BMAD</span>
<span class="sdd-tag">Weather Explorer</span>
</div>

<!--
End on the thesis. PDF export: npm run export uses --per-slide for full-page slides.
-->
