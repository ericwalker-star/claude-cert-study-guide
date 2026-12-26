# Claude Certification Study Guide (December 2026)

> Open-source, blueprint-aligned study checklists and exam-day references for all **5 official Anthropic Claude Certification tracks** — verified against December 2026 official Anthropic Partner Academy exam guides and Pearson VUE policies.

[![License: CC BY 4.0](https://img.shields.io/badge/License-CC%20BY%204.0-lightgrey.svg)](LICENSE)
[![Free MCP Server](https://img.shields.io/badge/MCP%20Server-Streamable%20HTTP-2563EB)](https://aicertmocks.com/api/mcp)
[![claude-cert-study-guide MCP server](https://glama.ai/mcp/servers/ericwalker-star/claude-cert-study-guide/badges/score.svg)](https://glama.ai/mcp/servers/ericwalker-star/claude-cert-study-guide)
[![AI Cert Mocks MCP connector](https://glama.ai/mcp/connectors/io.github.ericwalker-star/claude-cert-study-guide/badges/score.svg)](https://glama.ai/mcp/connectors/io.github.ericwalker-star/claude-cert-study-guide)
[![Practice Simulator](https://img.shields.io/badge/Free%20Diagnostics-aicertmocks.com-C25E2E)](https://aicertmocks.com/)

**Independent resource:** Maintained by [AI Cert Mocks](https://aicertmocks.com/). Not affiliated with, endorsed by, or sponsored by Anthropic, PBC or Pearson VUE. Contains **zero leaked exam questions** — every checklist and diagnostic item is mapped strictly to publicly published official blueprints.

---

## Free Read-Only MCP Server & Claude Code Skill

Drill December 2026 Claude Certification scenarios, check official blueprint weights, and avoid p. 41 out-of-scope traps **directly inside Claude Code, Cursor, Claude Desktop, or VS Code** — no API key or sign-up required.

### Option 1: Remote Streamable HTTP (Recommended — Zero Install)

**Claude Code CLI:**

```bash
claude mcp add --transport http aicertmocks https://aicertmocks.com/api/mcp
```

**Cursor / Claude Desktop / `.mcp.json`:**

```json
{
  "mcpServers": {
    "aicertmocks": {
      "type": "http",
      "url": "https://aicertmocks.com/api/mcp"
    }
  }
}
```

### Option 2: Local stdio MCP Server (Node 18+, Zero Dependencies)

Prefer running a local stdio server from this repository?

```json
{
  "mcpServers": {
    "aicertmocks": {
      "command": "npx",
      "args": ["-y", "github:ericwalker-star/claude-cert-study-guide"]
    }
  }
}
```

Or clone and run `node mcp/server.mjs` directly (override endpoint via `AICERTMOCKS_MCP_URL`).

### Browse & Test Online on Glama

This MCP server is published in the Official MCP Registry (`io.github.ericwalker-star/claude-cert-study-guide`) and indexed on Glama as both an open-source **[Glama MCP Server](https://glama.ai/mcp/servers/ericwalker-star/claude-cert-study-guide)** and a hosted **[Glama MCP Connector](https://glama.ai/mcp/connectors/io.github.ericwalker-star/claude-cert-study-guide)**. Before installing anything locally, you can visit the Glama listing to:

- Browse all 5 tools and 2 prompts and check the server's quality score
- Test the live endpoint online using [MCP Inspector](https://glama.ai/mcp/inspector)

[![claude-cert-study-guide MCP server](https://glama.ai/mcp/servers/ericwalker-star/claude-cert-study-guide/badges/score.svg)](https://glama.ai/mcp/servers/ericwalker-star/claude-cert-study-guide) [![AI Cert Mocks MCP connector](https://glama.ai/mcp/connectors/io.github.ericwalker-star/claude-cert-study-guide/badges/score.svg)](https://glama.ai/mcp/connectors/io.github.ericwalker-star/claude-cert-study-guide)

### Available MCP Tools & Prompts

| Tool / Prompt | What it does |
|---|---|
| `list_claude_cert_exams` | Lists all 5 December 2026 Anthropic tracks (+ 3 cross-vendor AI governance/cloud/audit tracks), item counts, fees, CPN tier credit rules, and Pearson VUE retake/renewal policies |
| `get_exam_blueprint` | Returns weighted domains, objectives, Dec 2026 changelog (`REVIEW.md`, `--max-turns`, hooks, sliding windows), and official out-of-scope traps across all 8 supported AI certifications |
| `get_diagnostic_questions` | Fetches 1–10 free original scenario-based diagnostic items across 8 tracks (80 free items total, with `include_answers=false` for spoiler-free interactive quizzing) |
| `check_diagnostic_answer` | Grades any diagnostic question ID with full explanation + option-by-option distractor rationales |
| `recommend_cert_track` | Recommends CCAR-F v1.2 vs CCDV-F v1.1 vs CCAO-F vs Professional or cross-vendor AI tracks (`AIGP`, `AIB-C01`, `AAIA`) based on role, coding focus, and CPN credit needs |
| Prompt: `claude_cert_quick_quiz` | Launches a guided 5-question interactive scenario drill (1 question at a time) |
| Prompt: `claude_cert_study_plan` | Builds a domain-weighted study schedule + out-of-scope avoidance checklist |

### Claude Code Skill: `/claude-cert-drill`

This repo also ships a ready-to-use Claude Code Skill at [`.claude/skills/claude-cert-drill/SKILL.md`](.claude/skills/claude-cert-drill/SKILL.md). Copy `.claude/skills/claude-cert-drill` into your project or `~/.claude/skills/`, then run:

```text
/claude-cert-drill ccar-f quiz
/claude-cert-drill ccdv-f blueprint
/claude-cert-drill compare
```

---

## All 5 Official Claude Certification Tracks (Dec 2026)

| Code | Exam Name | Blueprint Version | Items | Time | Pass Score | Fee | CPN Tier Credit | Study Checklist | Free 10-Q Diagnostic |
|---|---|---|---:|---:|---:|---:|:---:|---|---|
| **CCAR-F** | Claude Certified Architect – Foundations | **v1.2** (Dec 2026) | 60 scored | 120 min | 720 / 1,000 | $125 | Yes | [CCAR-F v1.2 Guide](tracks/ccar-f-v1.2.md) | [Take CCAR-F Diagnostic →](https://aicertmocks.com/ccar-f/) |
| **CCDV-F** | Claude Certified Developer – Foundations | **v1.1** (Dec 7, 2026) | 70 (60 + 10 trial) | 120 min | 720 / 1,000 | $125 | Yes | [CCDV-F v1.1 Guide](tracks/ccdv-f-v1.1.md) | [Take CCDV-F Diagnostic →](https://aicertmocks.com/ccdv-f/) |
| **CCAO-F** | Claude Certified Associate – Foundations | **v1.1** (Dec 7, 2026) | 70 (60 + 10 trial) | 120 min | 720 / 1,000 | $99 | **No**\* | [CCAO-F v1.1 Guide](tracks/ccao-f-v1.1.md) | [Take CCAO-F Diagnostic →](https://aicertmocks.com/ccao-f/) |
| **CCAR-P** | Claude Certified Architect – Professional | **v1.1** (Dec 7, 2026) | 70 (60 + 10 trial) | 120 min | 720 / 1,000 | $175 | Yes | [CCAR-P v1.1 Guide](tracks/ccar-p-v1.1.md) | [Take CCAR-P Diagnostic →](https://aicertmocks.com/ccar-p/) |
| **CCDV-P** | Claude Certified Developer – Professional | **v1.0** (Nov 2026) | 70 (60 + 10 trial) | 120 min | 720 / 1,000 | $175 | Yes | [CCDV-P v1.0 Guide](tracks/ccdv-p-v1.0.md) | [Take CCDV-P Diagnostic →](https://aicertmocks.com/ccdv-p/) |

*\*Per Anthropic Partner Academy, **CCAO-F** does not count toward Claude Partner Network (CPN) tier eligibility.*
- **Looking for "Claude Code Certification"?** Anthropic awards official proctored Claude Code credentials through **CCAR-F v1.2** (20% dedicated Claude Code Configuration & CI domain) and **CCDV-F v1.1** (CLI/IDE + MCP + Messages API), distinct from the free unproctored Skilljar course badge — see the [Claude Code Certification Path & Free Practice Test](https://aicertmocks.com/claude-code-certification/) and [CCAR-F vs CCDV-F Recommender](https://aicertmocks.com/ccar-f-vs-ccdv-f/).

---

## What Changed in December 2026?

Many third-party blog posts and older prep sheets still reference pre-December 2026 drafts. See also the [full December 2026 Claude Certification Blueprint Diff & Out-of-Scope Table](https://aicertmocks.com/claude-certification-december-2026-changes/). Key updates verified directly from the latest official PDFs:

1. **CCAR-F updated to v1.2 (December 2026)**:
   - Expanded Domain 3 (Claude Code Configuration & Workflows) with **`REVIEW.md`** for repository-scoped code review instructions, **`--max-turns`** and **`--max-budget-usd`** CLI caps, **`--system-prompt` / `--append-system-prompt`** flags, settings permission rules, and **Claude Code hooks** for deterministic enforcement.
   - Expanded Domain 5 (Context Management & Reliability) with **sliding windows** over conversation history/retrieved results and **tool-definition context budget** tradeoffs.
   - Official **Out-of-Scope list (p. 41)** explicitly excludes SSE streaming, OAuth/API key rotation, prompt-caching implementation mechanics, vision, rate limiting, and cloud-provider specifics (AWS Bedrock / Vertex AI / Foundry) — those belong to **CCDV-F** or **CCAR-P** instead.
2. **CCDV-F, CCAO-F, and CCAR-P updated to v1.1 (December 7, 2026)**:
   - Standardized at **70 total scenario items (60 scored + 10 unidentified unscored trial items)** in 120 minutes (`1.71 min/question` pacing vs `2.0 min/question` on CCAR-F).
   - **CCDV-F v1.1** puts **20%** on Applications & Integration (SSE terminal events `message_stop` vs `content_block_stop`, Anthropic error classes, Files API ingestion) and **17%** on Agents & Workflows (self-hosted vs Claude Managed Agents).
   - **CCAR-P v1.1** puts **21%** on Integration (contextual RAG vs agentic search vs full context, idempotency, progressive discovery) and explicitly compares first-party Anthropic API vs Bedrock, Vertex AI, and Microsoft Foundry.
3. **CCDV-P launched at v1.0 (November 2026)**:
   - Focuses on operating live production Claude services and **Agent Fleet Operations** (Domain 8, 10%: parallel coding agents on isolated Git worktrees, shadow-mode AI code review, unattended incident responders, enterprise MCP allowlists).
4. **Japanese Exam Guides added across all 5 tracks (December 25, 2026)**:
   - Anthropic Partner Academy published official **Japanese-language PDF Exam Guides** for all five tracks; a full-text diff confirmed the five English PDFs kept identical versions, domain weights, item counts, and objectives.

---

## Which Exam Should You Take?

Not sure between Architect and Developer? Compare domain weights, p. 41 out-of-scope traps, and study order in the interactive [CCAR-F vs CCDV-F Track Recommender & Comparison Guide](https://aicertmocks.com/ccar-f-vs-ccdv-f/).

| Your Day-to-Day Role | Recommended First Exam | Next Step |
|---|---|---|
| Solutions architect / AI engineer designing multi-agent workflows, MCP servers, and Claude Code CI/CD | **[CCAR-F (v1.2)](tracks/ccar-f-v1.2.md)** | [CCAR-P (v1.1)](tracks/ccar-p-v1.1.md) |
| Backend / full-stack / AI engineer shipping Messages API apps, streaming, prompt caching, evals, and security | **[CCDV-F (v1.1)](tracks/ccdv-f-v1.1.md)** | [CCDV-P (v1.0)](tracks/ccdv-p-v1.0.md) |
| Non-developer consultant, PM, ops, marketing, or delivery lead using `claude.ai` (Projects, Artifacts, Skills, Connectors) | **[CCAO-F (v1.1)](tracks/ccao-f-v1.1.md)** | — |
| Enterprise architect owning Bedrock / Vertex AI / Foundry deployments, compliance, ZDR, and ADRs | **[CCAR-P (v1.1)](tracks/ccar-p-v1.1.md)** | — |
| Senior/staff engineer or SRE running production LLM SLOs, distributed tracing, and coding-agent fleets | **[CCDV-P (v1.0)](tracks/ccdv-p-v1.0.md)** | — |

---

## Official Program Policies Quick Reference

- **Eligibility:** Open to individuals affiliated with an organization in the **Claude Partner Network (CPN)** via Anthropic Partner Academy.
- **Delivery:** Pearson VUE (**OnVUE** online proctored or physical Pearson VUE test center).
- **Scoring:** Scaled **100–1,000**; **720** required to pass on all 5 exams. No penalty for guessing — never leave an item blank.
- **Cancel / Reschedule Windows:** **1 hour** before OnVUE online appointments; **48 hours** before physical test center appointments (late cancellations or no-shows forfeit the exam fee).
- **Retake Policy:** **14-day** wait after 1st failed attempt, **30-day** wait after 2nd, **90-day** wait after 3rd; max **4 attempts per exam per rolling 12-month period** (full fee applies each attempt).
- **Validity & Renewal:** Valid for **12 months** (Credly digital badge). On-time renewal is a **free, non-proctored assessment** on the Anthropic Partner Academy unless Anthropic requires a full retake for major blueprint changes.

- **Fee & Retake Budget Planner:** See the interactive [Claude Certification Cost, Cooling-Off & Retake Calculator](https://aicertmocks.com/claude-certification-cost/) for side-by-side fees (`$99` / `$125` / `$175`), cooling-off timelines, and multi-track budgeting.
- See [checklists/exam-day-and-study-plan.md](checklists/exam-day-and-study-plan.md) for time-pacing math, OnVUE room prep, and a 7-day study schedule.

---

## Official Primary Sources

- [Anthropic Partner Certifications Hub (Official Exam Guides & PDFs)](https://anthropic-partners.skilljar.com/page/partner-certifications)
- [Pearson VUE – Anthropic Testing Portal](https://www.pearsonvue.com/us/en/anthropic.html)
- [Claude Partner Network](https://claude.com/partners)

---

## Interactive Practice & Timed Mock Exams

Want to test your readiness under real Pearson VUE pacing?

- **[AI Cert Mocks](https://aicertmocks.com/)** offers free, no-signup **10-question diagnostics** across 8 AI certification blueprints (80 free items) with domain-by-domain scoring, persistent **Wrong-Answer Drill mode**, and **7 full-length 120-minute timed mock exams (460 additional original scenario items — 540 total)** aligned to December 2026 official guides:
  - **[CCAR-F v1.2](https://aicertmocks.com/ccar-f/)**: 3 full-length 60-question mocks (180 items)
  - **[CCDV-F v1.1](https://aicertmocks.com/ccdv-f/)**: 2 full-length 70-question mocks (140 items, incl. Select-TWO multi-select)
  - **[CCAO-F v1.1](https://aicertmocks.com/ccao-f/)**: 2 full-length 70-question non-developer workplace mocks (140 items, incl. Select-TWO multi-select)
- **Additional Multi-Vendor AI Certification Free Diagnostics (also queryable via `/api/mcp`)**:
  - **[IAPP AIGP (BoK v2.1)](https://aicertmocks.com/aigp/)**: AI Governance Professional blueprint breakdown + free 10-question scenario diagnostic
  - **[AWS AI Business Strategist (AIB-C01 Beta)](https://aicertmocks.com/aib-c01/)**: AWS AIB-C01 v1.0 domain guide + free 10-question diagnostic
  - **[ISACA Advanced in AI Audit (AAIA)](https://aicertmocks.com/aaia/)**: ISACA AAIA ECO domain guide + free 10-question diagnostic
- Deciding between tracks or planning fees? Compare [CCAR-F vs CCDV-F (Architect vs Developer Interactive Chooser)](https://aicertmocks.com/ccar-f-vs-ccdv-f/), read the [Claude Code Certification Guide](https://aicertmocks.com/claude-code-certification/), or try the [Claude Certification Cost & Retake Fee Calculator](https://aicertmocks.com/claude-certification-cost/).

---

## Contributing & License

Spotted a new official exam guide version or a blueprint update on Anthropic Partner Academy? Open an issue or PR with a link to the official guide!

Licensed under **[CC BY 4.0](LICENSE)** — free to share, adapt, and use in internal team study groups with attribution to [AI Cert Mocks (aicertmocks.com)](https://aicertmocks.com/).
