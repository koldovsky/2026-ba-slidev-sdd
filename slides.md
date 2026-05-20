---
theme: default
title: Structured Specification Design for BAs
titleTemplate: '%s — SDD Workshop'
author: Business Analysis Workshop
info: |
  ## Structured Specification Design for BAs
  Working with SDD frameworks — 2-hour practical workshop.
  Materials: workshop/ folder in repo.
transition: slide-left
mdc: true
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

# Structured Specification Design for BAs

Working with SDD frameworks — a practical 2-hour workshop

<div class="pt-4 opacity-90">
<span class="sdd-tag">Spec-driven decomposition</span>
<span class="sdd-tag ml-2">Traceability</span>
<span class="sdd-tag ml-2">AI-ready requirements</span>
</div>

<!--
Welcome participants. Set expectation: this is hands-on, not a framework sales pitch.
Ask: who writes requirements? who works with AI tools? who feels specs get "lost" in handoff?
-->

---
layout: center
class: text-center
---

# Welcome

<div class="text-xl opacity-80 max-w-2xl mx-auto leading-relaxed">

Requirements become **stronger** when they are **structured**, **traceable**, and **executable** — not when they are longer.

</div>

<!--
Frame the session around BA craft, not developer tooling.
Goal: leave with templates and a comparison lens for three SDD approaches.
-->

---
layout: two-cols
layoutClass: gap-8
---

# Agenda · 2 hours

| Block | Time | Focus |
|-------|------|-------|
| Why SDD for BAs | 25 min | Concepts + failure modes |
| Framework comparison | 25 min | Spec Kit · OpenSpec · BMAD |
| Structured artifacts | 20 min | From vague ask → spec |
| **Exercise 1** | 25 min | Triple rewrite |
| Break | 10 min | |
| **Exercise 2** | 15 min | BA refinement template |
| **Exercise 3** | 15 min | AI expansion |
| Wrap-up | 5 min | Takeaways |

::right::

## You'll leave with

- A **comparison lens** for three SDD frameworks
- A **BA-ready refinement template**
- **Facilitator + participant** exercise packs
- **AI prompts** for acceptance criteria & edge cases

<div class="sdd-timer mt-6">Total: 120 min</div>

<!--
Point people to workshop/ folder on their machines or shared drive.
Confirm everyone can open the sample vague request before Exercise 1.
-->

---
layout: default
---

# Session goals

<div class="grid grid-cols-2 gap-4 mt-2">

<div class="sdd-card">

### 1 · Stronger BA work
Show how structured specs beat loose prose for clarity, decisions, and change impact.

</div>

<div class="sdd-card">

### 2 · SDD in BA terms
Introduce spec-driven decomposition — business intent, rules, scope, traceability.

</div>

<div class="sdd-card">

### 3 · Choose the right structure
Match framework shape to **discovery**, **refinement**, or **handoff**.

</div>

<div class="sdd-card">

### 4 · Practice today
Rewrite one vague ask three ways; build a template; use AI on structured input.

</div>

</div>

<!--
Reiterate: we compare structures, not declare a single winner.
-->

---
layout: section
---

# Part 1
## What SDD means for Business Analysts

---
layout: default
---

# SDD in BA context

**Spec-Driven Design / Development** for BAs means:

- **Decomposing** business intent into named, linked artifacts
- Making **rules, scope, and assumptions** explicit — not buried in narrative
- Designing specs so they can be **traced** from ask → design → delivery → test
- Enabling **AI-assisted elaboration** without losing human judgment

<div class="mt-6 p-4 rounded-lg bg-slate-50 border border-slate-200 text-sm">

Not "write for developers only" — **write for decision quality** across product, design, engineering, and operations.

</div>

<!--
Contrast with traditional BRD: one long document vs modular living spec.
-->

---
layout: default
---

# Spec-driven decomposition

```mermaid
flowchart LR
  A[Vague business ask] --> B[Problem & outcome]
  B --> C[Scope & exclusions]
  C --> D[Actors & workflow]
  D --> E[Rules & constraints]
  E --> F[Open questions]
  F --> G[Acceptance signals]
  G --> H[Backlog-ready work]
  H --> I[Traceable change]
```

Each box is a **first-class artifact** — not a paragraph lost on page 47.

<!--
Walk the diagram left-to-right with a familiar example (subscription pause, approval workflow, etc.).
-->

---
layout: two-cols
layoutClass: gap-6
---

# Why unstructured requirements fail

**Loose prose hides:**

- Conflicting rules
- Missing actors
- Unstated assumptions
- Scope creep disguised as detail
- "Done" with no observable signal

::right::

## In AI-assisted workflows

| Gap | Effect |
|-----|--------|
| Ambiguous scope | AI invents features |
| Missing rules | AI picks arbitrary defaults |
| No trace IDs | Can't map output to intent |
| No acceptance signals | Can't validate elaboration |
| Mixed concerns | Prompts become noisy |

<div class="sdd-tag mt-4">Garbage in → confident garbage out</div>

<!--
Ask room: where has an AI summary or ticket generator surprised you?
-->

---
layout: default
---

# The cost of "we'll clarify in dev"

<div class="grid grid-cols-3 gap-3 text-sm">

<div class="sdd-card">

**Discovery**
Stakeholders agree on words, not decisions.

</div>

<div class="sdd-card">

**Refinement**
Tickets duplicate or contradict each other.

</div>

<div class="sdd-card">

**Handoff**
Design/engineering reverse-engineer intent.

</div>

<div class="sdd-card">

**Change**
Impact analysis becomes archaeology.

</div>

<div class="sdd-card">

**AI assist**
Model fills gaps with plausible fiction.

</div>

<div class="sdd-card">

**Testing**
"No clear pass/fail" acceptance.

</div>

</div>

<!--
Structured specs front-load ambiguity detection — cheaper than rework.
-->

---
layout: section
---

# Part 2
## Three SDD frameworks — BA lens

---
layout: default
---

# Comparison at a glance

| Dimension | GitHub Spec Kit | OpenSpec | BMAD |
|-----------|-----------------|----------|------|
| **Primary intent** | Idea → implementation-ready spec in GitHub flow | Transparent modular specs across analysis/design/delivery | Vague ask → testable requirement packages |
| **Business intent** | Product brief + constitution | Capability / requirement modules | Mission + success criteria |
| **Rules / scope** | Spec sections + constraints | Scoped modules with explicit boundaries | Business rules + in/out scope blocks |
| **Traceability** | Git-native, PR-linked evolution | Versioned modules, cross-refs | Package IDs linking rules → AC |
| **AI elaboration** | Strong in repo workflow | Strong for incremental module expansion | Strong for decomposition prompts |
| **Best BA moment** | Pre-build alignment in eng-led teams | Cross-phase living documentation | Early shaping of fuzzy asks |

<!--
Emphasize: same business problem, different packaging conventions.
-->

---
layout: two-cols
layoutClass: gap-6
---

# GitHub Spec Kit

<span class="sdd-tag">Lightweight · GitHub-native</span>

**BA read:** a structured path from idea to build-ready spec inside familiar PR/review workflows.

- **Product brief** — problem, users, success
- **Constitution** — principles, non-negotiables
- **Spec** — requirements, design notes, tasks
- **Traceability** — commits & reviews on spec changes

::right::

### Strengths for BAs
- Low ceremony for eng-aligned teams
- Clear "ready to build" checkpoint
- AI can elaborate within spec template

### Watch outs
- Can skew technical if BA voice drops out
- Needs discipline to keep business rules explicit

<!--
Link mentally to: spec.md + plan.md patterns in Spec Kit repos.
-->

---
layout: two-cols
layoutClass: gap-6
---

# OpenSpec

<span class="sdd-tag">Modular · Transparent evolution</span>

**BA read:** specs as **living modules** that evolve across analysis, design, and delivery — visible to all disciplines.

- Capabilities decomposed into **named modules**
- Explicit **boundaries** and dependencies
- **Change history** visible per module
- Supports cross-team alignment without one monolith doc

::right::

### Strengths for BAs
- Great for phased discovery → delivery
- Encourages explicit scope per module
- Traceability across handoffs

### Watch outs
- Module granularity decisions matter
- Needs governance so modules don't proliferate

<!--
Good when multiple teams consume different slices of the same capability.
-->

---
layout: two-cols
layoutClass: gap-6
---

# BMAD

<span class="sdd-tag">BA-friendly decomposition</span>

**BA read:** structured method to turn **vague asks** into **testable requirement packages** with explicit business rules.

- Start from **mission / outcome**
- Decompose to **epics → stories → rules**
- Package **assumptions, constraints, AC**
- Emphasizes **testability** early

::right::

### Strengths for BAs
- Natural language for fuzzy discovery
- Surfaces missing rules fast
- Links business rules to acceptance

### Watch outs
- Can feel heavy for tiny changes
- Requires training so teams use packages consistently

<!--
BMAD shines when the ask is "we need something for customers" with no structure yet.
-->

---
layout: default
---

# Choosing a structure — quick guide

```mermaid
flowchart TD
  Q1{Handoff primarily<br/>via GitHub PRs?}
  Q1 -->|Yes| SK[Consider Spec Kit shape]
  Q1 -->|No| Q2
  Q2{Need living modules<br/>across phases?}
  Q2 -->|Yes| OS[Consider OpenSpec shape]
  Q2 -->|No| Q3
  Q3{Ask still vague —<br/>need testable packages?}
  Q3 -->|Yes| BM[Consider BMAD shape]
  Q3 -->|No| HY[Mix: BA template + team convention]
```

You can **blend** — the workshop teaches **comparison**, not loyalty.

<!--
Teams often adopt a house template inspired by one or more frameworks.
-->

---
layout: section
---

# Part 3
## From business request to structured artifacts

---
layout: default
---

# Eight artifacts that unlock clarity

<div class="grid grid-cols-2 gap-3 text-sm">

<div class="sdd-card"><strong>1. Problem statement</strong> — who hurts, why now, desired outcome</div>
<div class="sdd-card"><strong>2. Scope / exclusions</strong> — in, out, deferred</div>
<div class="sdd-card"><strong>3. Actors & workflow</strong> — who does what, when</div>
<div class="sdd-card"><strong>4. Business rules</strong> — conditions, calculations, permissions</div>
<div class="sdd-card"><strong>5. Constraints & dependencies</strong> — legal, tech, data, upstream</div>
<div class="sdd-card"><strong>6. Assumptions</strong> — believed true, needs validation</div>
<div class="sdd-card"><strong>7. Open questions</strong> — decisions needed before build</div>
<div class="sdd-card"><strong>8. Acceptance signals</strong> — observable done / metrics</div>

</div>

<!--
These eight appear in all three frameworks — different labels and file shapes.
-->

---
layout: two-cols
layoutClass: gap-6
---

# Example — vague ask

<div class="sdd-card text-sm">

"We need customers to **pause** their subscription when they're away. Sales promised it for Q3. Shouldn't be too hard — just a pause button somewhere in the account area."

</div>

::right::

## Unstructured reading

Sounds clear. **Structured reading** asks:

- Who is "customer"? All plans?
- Pause vs cancel vs downgrade?
- Billing behavior while paused?
- Max pause duration? Resume rules?
- Impact on entitlements & support SLAs?
- What did Sales actually promise?

<div class="sdd-tag mt-4">Ambiguity is the real scope</div>

<!--
This is the sample used in Exercise 1 — workshop/exercises/sample-vague-request.md
-->

---
layout: default
---

# Same ask — structured skeleton

| Artifact | Draft content |
|----------|---------------|
| **Problem** | Paid subscribers need temporary suspension without losing account history when travel/lifecycle gaps occur |
| **Scope in** | Self-serve pause for direct B2C monthly plans |
| **Scope out** | Enterprise contracts, annual prepay refunds |
| **Actors** | Subscriber, billing system, support agent (override) |
| **Rule** | Max 2 pauses/year, 30 days each; no partial-month credit |
| **Constraint** | Must comply with auto-renewal disclosure regulations |
| **Open Q** | Grace period for failed resume payment? |
| **Acceptance** | User can pause/resume; billing state matches rules; audit log entry |

<!--
Show how the table exposes work for discovery — not implementation tasks yet.
-->

---
layout: default
---

# Where structure pays off

<div class="grid grid-cols-2 gap-4">

<div>

### Backlog readiness
- Epics tie to **problem & scope**
- Stories cite **rule IDs**
- AC map to **acceptance signals**

### Cross-team alignment
- Design: workflows & actors
- Engineering: constraints & dependencies
- Ops/legal: rules & exclusions

</div>

<div>

### AI prompt quality
Structured fields → **bounded** elaboration:

```
Given RULE-03 (max pause 30 days) and
SCOPE-OUT (enterprise plans),
generate edge-case questions only.
```

### Consistency
Same skeleton across tickets, handoffs, and change logs.

</div>

</div>

<!--
Exercise 3 will practice exactly this prompt pattern.
-->

---
layout: default
---

# Where frameworks help most

| Phase | SDD value |
|-------|-----------|
| **Discovery** | Forces explicit out-of-scope & open questions |
| **Pre-refinement** | Separates rules from solution guessing |
| **Cross-team alignment** | Shared artifact names & IDs |
| **Change impact** | Diff rules/scope, not re-read 80 pages |
| **AI-assisted elaboration** | Ground models in scoped modules |

<div class="mt-4 text-sm opacity-80">

Peak ROI: **before** solutioning hardens — while stakeholders can still cheaply say "no, that's out."

</div>

<!--
Invite examples from room: last minute "oh we forgot legal."
-->

---
layout: default
---

# Limits & anti-patterns

<div class="grid grid-cols-2 gap-4 text-sm">

<div class="sdd-card border-red-200">

### Over-specifying too early
Pseudo-design, fake certainty, frozen discovery.

**Antidote:** label assumptions & open questions; time-box spikes.

</div>

<div class="sdd-card border-red-200">

### Pseudo-architecture
BA spec dictating tech stack unprompted.

**Antidote:** constraints yes, implementation choices later.

</div>

<div class="sdd-card border-red-200">

### Losing stakeholder readability
IDs and modules without plain-language summaries.

**Antidote:** every module starts with **why** in business language.

</div>

<div class="sdd-card border-red-200">

### Spec theater
Templates filled with boilerplate nobody validates.

**Antidote:** acceptance signals stakeholders can demo or observe.

</div>

</div>

<!--
Good specs are **decision tools**, not compliance wallpaper.
-->

---
layout: center
class: text-center
---

# Break

<div class="sdd-timer text-2xl mt-4">10 minutes</div>

<div class="opacity-70 mt-6 text-sm">

Stretch · grab water · skim `workshop/exercises/sample-vague-request.md`

</div>

<!--
Optional: show QR or path to materials folder during break.
-->

---
layout: section
---

# Part 4
## Exercises

---
layout: default
---

# Exercise 1 — Triple rewrite

<div class="sdd-timer">25 minutes · small groups</div>

### Task
Take the **subscription pause** vague request (or your own) and rewrite it as:

1. **Plain BA user story** pack (narrative)
2. **GitHub Spec Kit-style** brief + spec sections
3. **OpenSpec or BMAD-style** modular / package structure

### Compare
Which version surfaced **ambiguities**, **missing rules**, **dependencies**, and **stakeholder questions** first?

<!--
Materials: workshop/exercises/01-triple-rewrite-brief.md + three templates.
Assign roles: writer, challenger, scribe for debrief.
-->

---
layout: two-cols
layoutClass: gap-6
---

# Exercise 1 — debrief prompts

- Which structure made **billing rules** hardest to hide?
- Where did **scope exclusions** appear without being asked?
- Which format would **Sales** actually read?
- Which format would you **paste into an AI tool** — and why?
- Did any version **over-specify** technical detail?

::right::

## Facilitator tip

Draw a 2×2 on the board:

|  | Easy for stakeholders |
|--|----------------------|
| **High traceability** | OpenSpec modules |
| **Low traceability** | Plain story dump |

Ask groups to place each rewrite on the map.

<!--
Capture 2–3 real open questions from groups on a flip chart — use in Exercise 3.
-->

---
layout: default
---

# Exercise 2 — BA refinement template

<div class="sdd-timer">15 minutes · individual or pairs</div>

### Task
Customize the **BA-ready template** for your product context:

`workshop/templates/ba-refinement-template.md`

- Add **2–3 domain-specific sections** (e.g., compliance, pricing, regional rules)
- Define **ID conventions** (RULE-01, Q-01, AC-01)
- Write **guidance** for when a field is "good enough" for refinement

### Output
A template your squad can reuse in the next refinement session.

<!--
Encourage copying to team wiki / Confluence — template is plain Markdown.
-->

---
layout: default
---

# Exercise 3 — AI expansion

<div class="sdd-timer">15 minutes · individual</div>

### Task
Using your **structured spec** from Exercise 1 or 2:

1. Run **Prompt A** → acceptance criteria
2. Run **Prompt B** → edge cases
3. Run **Prompt C** → clarification questions for stakeholders

Prompts: `workshop/ai-prompts.md`

### Reflect
- What did AI produce that was **genuinely useful**?
- What did it ** invent** because the spec was silent?
- What **one line** would you add to the spec to prevent that invention?

<!--
Require participants to paste structured spec into prompt — not the vague paragraph alone.
Compare outputs side by side if time allows.
-->

---
layout: default
---

# Sample AI guardrail

<div class="grid grid-cols-2 gap-4 text-sm">

<div class="sdd-card">

**Weak prompt**
> Write acceptance criteria for subscription pause.

</div>

<div class="sdd-card">

**Strong prompt**
> Use ONLY the structured spec below. Cite rule IDs. If information is missing, list questions — do not invent policy. Spec: …

</div>

</div>

<div class="mt-4 text-sm opacity-80">

See full prompt set in `workshop/ai-prompts.md` — includes validation checklist.

</div>

<!--
Discuss responsible use: AI accelerates elaboration; BA owns decisions.
-->

---
layout: default
---

# Key takeaways

1. **Structure exposes ambiguity** earlier than polished prose.
2. **SDD is a BA skill** — traceability and testability, not dev documentation.
3. **Spec Kit · OpenSpec · BMAD** differ in packaging, not in core artifacts.
4. **Match structure to phase** — discovery vs handoff vs GitHub-centric delivery.
5. **AI amplifies spec quality** — good or bad.

<div class="sdd-timer mt-6">You now have templates, exercises, and prompts to reuse.</div>

<!--
Offer 60-second round: one thing you'll change Monday.
-->

---
layout: two-cols
layoutClass: gap-6
---

# Resources in this repo

| Path | Contents |
|------|----------|
| `slides.md` | This deck |
| `workshop/README.md` | Facilitator guide & timing |
| `workshop/exercises/` | Briefs + sample request + templates |
| `workshop/templates/` | BA refinement template |
| `workshop/examples/` | Worked triple-rewrite example |
| `workshop/ai-prompts.md` | Exercise 3 prompts |

::right::

## Commands

```bash
npm install
npm run dev      # presenter mode
npm run build    # static SPA
npm run export   # PDF (--per-slide)
```

## Skills for editors

- `.cursor/skills/slidev-workshop-design/`
- `.cursor/skills/slidev-pdf-export/` (PDF tips)

<!--
Thank sponsors / host. Share contact or repo link for materials.
-->

---
layout: cover
background: https://cover.sli.dev
class: text-center
---

# Thank you

Questions · feedback · fork the templates

<div class="text-lg opacity-80 mt-4">

**Structured specs make better decisions — not just better documents.**

</div>

<!--
End slide. Optional Q&A. Remind PDF export uses npm run export for full-page slides.
-->
