# Pair Activity — Draft a `proposal.md`

**Time:** 15 minutes · **Format:** pairs · **Output:** one filled proposal you
could drop into a real backlog Monday.

## The toy capability

> **`daylight-progress`** — A thin progress bar in the page header showing
> how much of today's daylight (between sunrise and sunset) has elapsed.
>
> The bar fills from 0% at sunrise to 100% at sunset. Outside daylight hours,
> behavior is undefined — that is part of what you will decide in the proposal.

## Why this capability

It is intentionally similar to the `top-clock` change you just toured:

- Same shape — small, header-level, demo-able
- Same family of trade-offs — hydration drift, time zone questions, a11y
- New ambiguity — sunrise/sunset come from a service; what happens at night?

You do **not** need to write code. You write the spec-shaped artifact a BA
hands to engineering. The deliverable is the **conversation it enables**, not
a polished document.

## Your proposal

Fill the template below. Aim for *good enough to argue*, not perfect.

```text
# Proposal · daylight-progress

## Why
[one paragraph — what user problem, why now, what changes if we ship it]

## What Changes
- Add a [...] capability that [...]
- Add PRD requirement FR-DAYLIGHT-01 for [...]
- Modify [shell] capability to host the affordance
- Add QA proof and traceability links

## Capabilities

### New Capabilities
- `daylight-progress`: [one sentence — what shows, where, when]

### Modified Capabilities
- `shell`: [one sentence — how the header changes]

## Impact
- Affects: [files you expect engineering to touch]
- New dependencies: [none expected — you should be able to defend "none"]
- Risks: [pick 2-3 you can name]

## Open Questions
- Q-DAYLIGHT-01: [what you can't answer without product owner]
- Q-DAYLIGHT-02: [...]
- Q-DAYLIGHT-03: [...]
```

## What to focus on

You have 15 minutes. Spend them like this:

| Minutes | Section | Focus |
|---------|---------|-------|
| 0–3 | **Why** | Make it stakeholder-readable. Not technical. |
| 3–6 | **What Changes** | One bullet per atomic change. No code. |
| 6–9 | **Capabilities** | Split correctly: new vs modified. |
| 9–12 | **Open Questions** | This is the BA-signature section. Aim for 3–5 questions. |
| 12–15 | Polish | Read your Why aloud — does it pass the VP test? |

## Useful prompts (if you get stuck)

- *"Where does the sunrise/sunset data come from?"* (Reuse from forecast?)
- *"What happens at night when the bar is 100%?"* (Hide? Roll over?)
- *"Whose time zone — user's browser, server's, the city's?"*
- *"What about a11y — does a screen reader announce progress?"*
- *"Is this useful when the page is open at 3am?"*
- *"Does it show on `/compare` pages too?"*
- *"What if the user has no location selected yet?"*

Each question that surfaces here is one Q-## item that does **not** become
a 2am Slack message during sprint week.

## After the timer

The facilitator will run a **round-robin debrief** — 60 seconds per pair.
Share:

1. **One ambiguity** your proposal made obvious (that prose would have hidden)
2. **One open question** you listed (and what would unblock it)

Captured on the flip chart, these become a real Q-## list any team could
adopt for their own backlog.

## Worked example (do not peek before the timer)

Below is what a partial proposal might look like for orientation only — your
pair should produce a **different** Why and **different** Open Questions
based on your team context.

<details>
<summary>Click to expand a partial example</summary>

```text
# Proposal · daylight-progress

## Why
The Weather Explorer markets to weekend trip planners. Showing how much
daylight remains at the user's current location adds a small, glanceable
dimension to "should I go now?" decisions — without touching forecast logic.

## What Changes
- Add a `daylight-progress` capability that renders a thin progress bar in
  the header, filling from sunrise to sunset
- Add PRD requirement FR-DAYLIGHT-01
- Modify `shell` capability so the header includes the bar adjacent to the clock
- Reuse the existing `forecast` sunrise/sunset data — no new API calls
- Add QA proof and traceability links

## Capabilities

### New Capabilities
- `daylight-progress`: Header progress bar reflecting elapsed daylight in
  the active location's local time.

### Modified Capabilities
- `shell`: The header layout accommodates a 4 px progress bar below the title row.

## Impact
- Affects: components/shell/Header.tsx, lib/i18n/{uk,en}.ts,
  app/page.tsx (compute current ratio from forecast.daily)
- New dependencies: none — sunrise/sunset already in forecast response
- Risks:
  - No active location yet (empty state) → bar hidden? skeleton?
  - Outside daylight (before sunrise / after sunset) → 0% / 100%? hidden?
  - Mid-flight location change (UTC offset jump) → render glitch
  - Hydration: bar position depends on `Date.now()` — same trap as top-clock

## Open Questions
- Q-DAYLIGHT-01: Should the bar appear before a location is selected? If yes,
  whose sunrise/sunset (browser geolocation? a default city)?
- Q-DAYLIGHT-02: What is the visual at night — hidden, full, or a "moon mode"?
- Q-DAYLIGHT-03: A11y — is the bar pure decoration (aria-hidden) or do we
  expose "67% of daylight elapsed" to screen readers?
- Q-DAYLIGHT-04: Does the bar appear on `/compare` (3 columns of weekend
  weather)? If yes, one bar per column or one merged?
- Q-DAYLIGHT-05: Refresh cadence — every 60s? on tab focus?
```

</details>
