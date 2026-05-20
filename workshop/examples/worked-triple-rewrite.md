# Worked example — subscription pause (facilitator reference)

Partial answers for debrief — not definitive policy. Real teams would validate with Legal, Billing, Sales.

---

## A. Plain BA story (excerpt)

**Narrative:** B2C subscribers want to suspend paid access temporarily without canceling account history, especially during travel. Success if self-serve pause/resume exists before Q3 public marketing.

**Story:** As a monthly subscriber, I want to pause my subscription, so that I am not billed while not using the service.

**Open questions surfaced late in narrative:** Enterprise plans? Billing freeze vs reduced rate? What Sales promised?

★ **Gap found here:** Billing behavior buried in AC drafts — easy to skip.

---

## B. Spec Kit style (excerpt)

**Problem:** Direct B2C monthly subscribers need controlled suspension without account deletion.

**Non-goals:** Enterprise contract changes; prorated refunds for annual plans.

| ID | Rule |
|----|------|
| BR-01 | Max 2 pauses per rolling 12 months |
| BR-02 | Each pause max 30 days |

| ID | Question | Blocks |
|----|----------|--------|
| Q-01 | Exact Sales webinar promise wording? | Marketing comms |
| Q-02 | Failed payment on auto-resume — grace period? | Billing |

★ **Gap found here:** Constitution forced explicit non-goals — enterprise exclusion visible early.

---

## C. OpenSpec / BMAD modules (excerpt)

**PKG-SUB-PAUSE-001 — OUT-01:** Enterprise SSO-managed accounts (Sales must contract separately)

**RULE-01:** When subscriber requests pause AND pauses_used < 2 AND duration ≤ 30d → billing state = PAUSED, access = read-only archive

**SC-01:** 95% of eligible self-serve pause requests complete without support ticket (30d post-launch)

★ **Gap found here:** Workflow module exposed read-only vs full entitlements during pause.

---

## Comparison summary (for debrief)

| Criterion | BA story | Spec Kit | Modular |
|-----------|----------|----------|---------|
| Fast for Sales to read | ★★★ | ★★ | ★ |
| Surfaces exclusions early | ★ | ★★★ | ★★★ |
| Trace IDs for backlog | ★ | ★★★ | ★★★ |
| AI prompt grounding | ★ | ★★★ | ★★★ |

**Suggested squad pattern:** BMAD/OpenSpec modules for discovery → Spec Kit-shaped handoff doc for eng-led GitHub delivery.

---

## D. PoC slice excerpt (Exercise 4 reference)

| Field | Draft |
|-------|-------|
| **Type** | PoC (learn billing + eligibility rules) |
| **Hypothesis H-01** | Self-serve pause for B2C monthly plans can complete without support ticket in >90% of eligible attempts |
| **IN-P-01** | Pause/resume UI for direct B2C monthly | 
| **IN-P-02** | Billing state = PAUSED per RULE-01/02 | 
| **OUT-P-01** | Enterprise SSO accounts | 
| **OUT-P-02** | Auto-resume payment retry logic | 
| **SIG-P-01 PoC** | 20 internal test accounts complete pause/resume | 
| **SIG-P-01 Production** | 90% eligible self-serve success (30d post-launch) | 

★ **Teaching point:** PoC threshold is achievable in 2 weeks; production threshold stays in parent spec.
