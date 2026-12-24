# CCAO-F Study Guide — Claude Certified Associate – Foundations (v1.1, Dec 7, 2026)

> Blueprint checklist verified against the official **Version 1.1 (December 7, 2026)** Exam Guide.  
> **Practice:** [Free 10-Question Diagnostic & 2 Full 70-Q CCAO-F v1.1 Mocks →](https://aicertmocks.com/ccao-f/) · [Official Fee & Retake Calculator →](https://aicertmocks.com/claude-certification-cost/)

## Exam Snapshot

| Parameter | Official v1.1 Spec |
|---|---|
| Exam Code | `CCAO-F` |
| Blueprint Version | **v1.1 (effective December 7, 2026)** |
| Format | **70 scenario-based items** (**60 scored + 10 unscored trial items**) |
| Time Limit | **120 minutes** (~1.71 min per question) |
| Passing Score | **720 / 1,000** |
| Fee | **$99 USD** |
| CPN Tier Eligibility | **Does NOT count** toward Claude Partner Network tier eligibility (per Anthropic Partner Academy) |
| Official PDF | [CCAO-F Exam Guide v1.1 (PDF)](https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946609/Claude_Certified_Associate_-_Foundations_Exam_Guide_Updated_Dec_7.pdf) |

---

## Core Framework: Anthropic's 4 AI Fluency Competencies

Every domain in CCAO-F tests applied workplace judgment (no memorization of API pricing, rate limits, or exact context-window token numbers) grounded in **4 AI Fluency pillars**:

1. **Delegation** — Deciding what to delegate to Claude, what to co-create with review, and what must remain human-owned (reversibility, stakes, empathy, accountability).
2. **Description** — Communicating clear goals, audience, context, constraints, and output formats.
3. **Discernment** — Evaluating outputs critically, catching plausible hallucinations/fabricated citations, and calibrating review depth by risk.
4. **Diligence** — Protecting sensitive data, respecting organizational/Anthropic policies, and taking accountability for AI-assisted deliverables.

---

## Domain Weights & Study Checklist (6 Domains · 21 Workplace Skills)

### Domain 1: Task Definition and Prompting (15% · ~10 items)
- [ ] **Prompt Construction**: Supply role, business context, audience, constraints, and explicit output structure (avoid relying on assumed default context)
- [ ] **Task Decomposition & Sequencing**: Break complex deliverables into staged prompts with validation checkpoints
- [ ] **Prompt Diagnosis & Iteration**: Distinguish weak output caused by missing context vs wrong prompting strategy

### Domain 2: Output Evaluation and Quality Control (20% · ~14 items)
- [ ] **Fitness for Purpose**: Decide whether output is ready to ship, needs targeted revision, or requires human rewrite
- [ ] **Hallucination Detection & Verification**: Catch fabricated citations, unverified statistics, and confident errors via independent source checks
- [ ] **Review Depth & Escalation**: Calibrate scrutiny between internal brainstorms vs external client/executive/legal deliverables
- [ ] **Format & Tool Selection**: Choose inline chat, **Artifacts**, structured tables, or **code-executed analysis** (for exact math/spreadsheets rather than prose estimation)

### Domain 3: Capability, Model, and Context Selection (15% · ~10 items)
- [ ] **Capability Selection**: Pick the right `claude.ai` feature mix — standard chat, **Projects**, **Artifacts**, **Research**, **Code-Executed Analysis**, **Skills**, **Connectors**, and **Memory**
- [ ] **Model & Effort Selection**: Match model tier and effort to task stakes (knowing when faster tiers outperform heavyweight reasoning)
- [ ] **Context & Memory Hygiene**: Decide when to restart a clean chat vs summarize vs persist to a Project; edit/delete Memory entries and use **Incognito chats** for sensitive or one-off tasks

### Domain 4: Workflow Design and Integration (18% · ~13 items)
- [ ] **End-to-End Deliverable Workflows**: Chain requirements → cited research → code-executed quantitative checks → stakeholder-ready Artifact
- [ ] **Delegation & Workflow Redesign**: Avoid over-delegating irreversible, sensitive, or relationship-critical decisions
- [ ] **Repeatable Team Workflows**: Package durable Projects, approved Skills, and connectors so colleagues can run the workflow consistently
- [ ] **Stakeholder Communication**: Set honest expectations about AI capabilities and human oversight without overstating accuracy

### Domain 5: Configuration and Knowledge Management (15% · ~11 items)
- [ ] **Project Configuration**: Separate persistent Project instructions, curated knowledge files, and Skills; isolate distinct clients/workstreams to prevent cross-client bleed
- [ ] **Connectors vs File Uploads**: Choose live connectors (Google Drive, Gmail, Calendar) vs point-in-time uploads based on freshness and scope control
- [ ] **Persistent vs Per-Request Instructions**: Put stable global norms in Project instructions and task-specific instructions in individual prompts
- [ ] **Configuration Lifecycle & Drift**: Trace declining output quality to stale reference documents, outdated Skill versions, or polluted cross-project memory

### Domain 6: Responsible Use, Data Protection, and Governance (17% · ~12 items)
- [ ] **Use-Case Appropriateness**: Classify requests as appropriate, appropriate with safeguards, or inappropriate under Anthropic Usage Policy; vet third-party Skills/connectors
- [ ] **Data Protection in Practice**: Classify data sensitivity, **redact and de-identify sensitive files (including free-text note columns)** before upload, understand incognito & memory boundaries (incognito controls retention/memory, not upload disclosure)
- [ ] **Policy, Ethics, and Diligence**: Spot bias, transparency requirements, compliance lapses, and distinguish organizational policy gaps from user training gaps

---

## High-Yield CCAO-F v1.1 Exam Traps & Out-of-Scope Notes

- **No coding or API memorization**: You do **not** need to memorize API pricing tables, token limits, rate limits, HTTP status codes, or SDK flags. Every scenario lives inside workplace `claude.ai` usage (Projects, Artifacts, Skills, Research, Code-Executed Analysis, Connectors, Memory, Incognito).
- **Never ask Claude to self-verify citations**: For attributed quotes, legal/regulatory claims, or statistics, verify against primary sources independently — asking Claude *"Are you sure?"* is a classic distractor.
- **Use Code-Executed Analysis for exact arithmetic**: Whenever a spreadsheet, financial summary, or reconciliation requires exact totals/percentages, select code-executed analysis rather than prose estimation.
- **Incognito ≠ data redaction**: Incognito chats control conversation history and memory persistence; they do **not** make uploading unredacted PII/confidential spreadsheets compliant. Always strip identifiers **including free-text note/comment columns** before uploading.
- **Watch Select-TWO multi-select items**: Like CCDV-F v1.1, the 70-item exam includes multi-select workplace scenarios — check the required option count before moving on.
- **Isolate Projects across clients**: Put stable global norms in Project instructions, task-specific constraints in individual prompts, and separate Projects by client/workstream to stop cross-client knowledge or memory drift.

---

## Test Your Readiness

- **[CCAO-F v1.1 Practice Simulator](https://aicertmocks.com/ccao-f/)** — free no-signup **10-question diagnostic** (6-domain breakdown + persistent wrong-answer drill) plus **2 full-length 70-question / 120-minute timed mocks (140 non-developer workplace items, incl. Select-TWO)**.
- Check [Claude Certification Cost & Retake Policies](https://aicertmocks.com/claude-certification-cost/) (`$99` fee, CPN tier note, 14/30/90-day retake windows).
- Back to [All 5 Tracks Overview](../README.md).
