# Exam-Day Checklist, Pacing Math & 7-Day Study Plan

> Applies to all 5 Pearson VUE Claude Certification exams (`CCAR-F`, `CCDV-F`, `CCAO-F`, `CCAR-P`, `CCDV-P`).

## 1. Time Pacing Table (120 Minutes Total)

| Exam Format | Total Items | Avg. Time / Item | Checkpoint Q20 | Checkpoint Q40 | Checkpoint Q60 | Buffer for Flagged Review |
|---|---:|---:|---:|---:|---:|---:|
| **CCAR-F (v1.2)** | 60 items | **2.00 min** | 35 min elapsed | 70 min elapsed | 105 min elapsed | **15 min** |
| **CCDV-F / CCAO-F / CCAR-P / CCDV-P** | 70 items | **1.71 min** | 30 min elapsed | 60 min elapsed | 90 min elapsed | **12–15 min** |

**Rule of thumb:** Never spend more than **2.5 minutes** on a single scenario question on your first pass. Pick your best-supported answer, flag it for review, and keep moving. There is **no guessing penalty** — never leave an item blank.

---

## 2. How to Read Scenario Questions Fast

1. **Read the final question sentence first** (e.g., *"Which architectural change fixes the root cause without breaking latency SLOs?"*).
2. **Identify the binding constraint** in the stem (deterministic enforcement? cost? zero data retention? multi-tenant isolation? multi-select count?).
3. **Eliminate anti-pattern distractors immediately**:
   - *"Add stronger wording in the system prompt"* when a **deterministic guarantee** is required → choose **hooks / programmatic gates / JSON schema** instead.
   - *"Ask the model to rate its own confidence"* for escalation or calibration → choose **explicit escalation rules / stratified human sampling** instead.
   - *"Give all 20 tools to one general agent"* → choose **focused subagents (~4–5 tools each)** or progressive discovery.
   - *"Expose API keys client-side"* or *"retry `400 invalid_request_error` with exponential backoff"* → immediate elimination.
4. **Watch multi-select counts on 70-item exams** (`Select TWO`) — read the option count carefully before moving on.

---

## 3. Pearson VUE Logistics Checklist

### Before Booking / Rescheduling
- [ ] Confirm your organization is enrolled in the **Claude Partner Network (CPN)** and register through **Anthropic Partner Academy**.
- [ ] Know the cancellation deadlines so you don't forfeit the exam fee:
  - **OnVUE (Online Proctored):** Cancel or reschedule at least **1 hour** before appointment time.
  - **Physical Test Center:** Cancel or reschedule at least **48 hours** before appointment time.
- [ ] Know retake waiting periods: **14 days** (after 1st fail) → **30 days** (after 2nd) → **90 days** (after 3rd); max **4 attempts per exam per 12 months** (estimate multi-exam or retake costs with the [Claude Certification Cost Calculator](https://aicertmocks.com/claude-certification-cost/)).

### 24 Hours Before OnVUE
- [ ] Run the official Pearson VUE **OnVUE System Test** on the exact laptop, webcam, mic, and network you will use (disable corporate VPNs/firewalls that block proctoring streams).
- [ ] Prepare a valid, unexpired government-issued photo ID matching your exact registration name.
- [ ] Clear your desk completely (no second monitor plugged in, no sticky notes, no scratch paper, no smartwatch).
- [ ] Check in **30 minutes early** for ID photos and 360° room check.

---

## 4. Focused 7-Day Exam Prep Plan

| Day | Goal | Concrete Action |
|---|---|---|
| **Day 1** | Baseline diagnostic | Take a free 10-question baseline diagnostic on [aicertmocks.com](https://aicertmocks.com/) (no prep first) to spot your weakest domains immediately. |
| **Day 2** | Top 2 highest-weight domains | Work through Domain 1 + Domain 2 objectives in your track checklist (45% of CCAR-F / 37% of CCDV-F). Read official docs for any unfamiliar API/CLI flags. |
| **Day 3** | Remaining high-weight domains | Cover Domains 3–4 (CCAR-F: Claude Code v1.2 `REVIEW.md`, hooks, CLI caps + structured output/batches; CCDV-F: Claude Code, evals, prompt caching). |
| **Day 4** | Reliability, context & security | Cover Domain 5 (CCAR-F: sliding windows, provenance, escalation) or Domains 6–8 (CCDV-F: context, injection defense, MCP transports). Review the **Out-of-Scope** list so you don't over-study irrelevant topics. |
| **Day 5** | Full timed simulation #1 | Sit a strict 120-minute timed mock exam without looking up docs. Log every missed item by domain and error reason (misread constraint vs knowledge gap). |
| **Day 6** | Targeted remediation + mock #2 | Drill only your weakest 2 domains, then sit a second full timed mock aiming for **≥ 80% raw** (healthy margin above the 720/1,000 scaled cut score). |
| **Day 7** | Light review & logistics | Review your missed-concept notes (no marathon cramming), run the OnVUE system check, and rest. |
