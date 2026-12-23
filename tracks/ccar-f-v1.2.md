# CCAR-F Study Guide — Claude Certified Architect – Foundations (v1.2, Dec 2026)

> Blueprint checklist verified against the official **Version 1.2 (December 2026)** Exam Guide.  
> **Practice:** [Free 10-Question CCAR-F v1.2 Diagnostic & Timed Mocks →](https://aicertmocks.com/ccar-f/)

## Exam Snapshot

| Parameter | Official v1.2 Spec |
|---|---|
| Exam Code | `CCAR-F` (also referenced as `CCA-F`) |
| Blueprint Version | **v1.2 (December 2026)** |
| Format | **60 scored** scenario-based multiple-choice items (4 scenarios drawn from 6) |
| Time Limit | **120 minutes** (~2.0 min per question) |
| Passing Score | **720 / 1,000** |
| Fee | **$125 USD** (counts toward CPN tier eligibility) |
| Official PDF | [CCAR-F Exam Guide v1.2 (PDF)](https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf) |

---

## What Changed in Version 1.2 (December 2026)

If you are studying from older notes or v1.0/v1.1 guides, make sure you add these v1.2 additions:

- **`REVIEW.md`**: Repository-scoped instructions for automated code review workflows in Claude Code CI/CD.
- **CLI guardrails & prompt flags**: `--max-turns`, `--max-budget-usd`, `--system-prompt`, and `--append-system-prompt` alongside `-p`, `--output-format json`, and `--json-schema`.
- **Deterministic Claude Code enforcement**: Settings permission rules and **Claude Code hooks** (distinct from prompt-only instructions).
- **Context budget mechanics**: **Sliding windows** over conversation history and retrieved tool results, plus the context cost consumed by large **tool definitions**.

---

## Domain Weights & Approximate Item Breakdown (60 Items)

| Domain | Weight | Approx. Items |
|---|---:|---:|
| 1. Agentic Architecture & Orchestration | **27%** | ~16 |
| 2. Tool Design & MCP Integration | **18%** | ~11 |
| 3. Claude Code Configuration & Workflows | **20%** | ~12 |
| 4. Prompt Engineering & Structured Output | **20%** | ~12 |
| 5. Context Management & Reliability | **15%** | ~9 |
| **Total** | **100%** | **60** |

---

## All 30 Official Task Statements (Interactive Study Checklist)

### Domain 1: Agentic Architecture & Orchestration (27% · ~16 items)
- [ ] **1.1** Design and implement agentic loops for autonomous task execution (`stop_reason` handling: `tool_use` vs `end_turn`, avoiding text-parsing termination anti-patterns)
- [ ] **1.2** Orchestrate multi-agent systems with coordinator-subagent (hub-and-spoke) patterns
- [ ] **1.3** Configure subagent invocation (`Task` tool), explicit context passing, and parallel spawning
- [ ] **1.4** Implement multi-step workflows with programmatic prerequisite gates and handoff patterns
- [ ] **1.5** Apply Agent SDK hooks (`PreToolUse` / `PostToolUse`) for deterministic tool interception, policy enforcement, and data normalization
- [ ] **1.6** Design task decomposition strategies (prompt chaining vs adaptive decomposition)
- [ ] **1.7** Manage session state, named session resumption, and `fork_session` branching

### Domain 2: Tool Design & MCP Integration (18% · ~11 items)
- [ ] **2.1** Design unambiguous tool interfaces, clear descriptions, and decide when to split vs consolidate tools
- [ ] **2.2** Implement structured MCP `isError` responses distinguishing transient, validation, business, and permission errors
- [ ] **2.3** Scope tools per agent (keep agents focused at ~4–5 tools) and configure `tool_choice` (`auto`, `any`, forced tool)
- [ ] **2.4** Integrate MCP servers via `.mcp.json` (project) vs `~/.claude.json` (user), env var expansion, and MCP resources
- [ ] **2.5** Select and apply built-in tools (`Read`, `Write`, `Edit`, `Bash`, `Grep`, `Glob`) appropriately

### Domain 3: Claude Code Configuration & Workflows (20% · ~12 items)
- [ ] **3.1** Configure `CLAUDE.md` hierarchy (user / project / directory), `@import` modularity, `/memory`, settings permission rules, and hooks *(v1.2)*
- [ ] **3.2** Create and configure custom slash commands and `SKILL.md` frontmatter (`context: fork`, `allowed-tools`, `argument-hint`)
- [ ] **3.3** Apply path-specific rules in `.claude/rules/` using YAML `paths` glob frontmatter
- [ ] **3.4** Determine when to use Plan Mode vs direct execution and when to use the Explore subagent
- [ ] **3.5** Apply iterative refinement techniques (concrete input/output examples, test-driven iteration, targeted feedback)
- [ ] **3.6** Integrate Claude Code into CI/CD pipelines (`-p`, `--output-format json`, `--json-schema`, `--max-turns`, `--max-budget-usd`, `--system-prompt`, `--append-system-prompt`, `REVIEW.md`) *(v1.2)*

### Domain 4: Prompt Engineering & Structured Output (20% · ~12 items)
- [ ] **4.1** Design prompts with explicit review/rubric criteria to improve precision and cut false positives
- [ ] **4.2** Apply targeted few-shot examples for ambiguous edge cases and output format consistency
- [ ] **4.3** Enforce guaranteed JSON Schema structured output via `tool_use` (nullable optional fields, `enum` + `"other"` detail patterns)
- [ ] **4.4** Implement semantic validation and retry-with-error-feedback loops for extraction quality
- [ ] **4.5** Design batch processing with the Message Batches API (50% cost savings, 24h SLA, `custom_id` correlation, no multi-turn tool loops)
- [ ] **4.6** Design multi-instance and multi-pass code review architectures (fresh context to eliminate author bias)

### Domain 5: Context Management & Reliability (15% · ~9 items)
- [ ] **5.1** Preserve critical transactional case facts outside progressive summaries, trim verbose tool outputs, manage lost-in-the-middle placement, apply **sliding windows**, and account for **tool-definition context cost** *(v1.2)*
- [ ] **5.2** Design explicit escalation criteria (policy gaps, ambiguous authority, explicit user requests for human agent — never rely on raw self-reported confidence)
- [ ] **5.3** Implement structured multi-agent error propagation distinguishing real failures from valid empty results
- [ ] **5.4** Manage context in large codebase exploration (scratchpad files, crash-recovery manifests, `/compact`)
- [ ] **5.5** Design human review workflows with stratified sampling and field-level confidence calibration
- [ ] **5.6** Preserve claim-source provenance and surface temporal/source conflicts in multi-source synthesis

---

## The 6 Official Production Scenarios

Each 60-item CCAR-F exam draws **4 of these 6 scenarios** (~15 items per scenario):

1. **Customer Support Resolution Agent** — Agent SDK + MCP tools (`get_customer`, `lookup_order`, `process_refund`, `escalate_to_human`)
2. **Code Generation with Claude Code** — `CLAUDE.md`, custom slash commands, path-scoped rules, Plan Mode vs direct execution
3. **Multi-Agent Research System** — Coordinator + web search, document analysis, synthesis, and report subagents
4. **Developer Productivity with Claude** — Agent SDK + built-in `Read`/`Write`/`Edit`/`Bash`/`Grep`/`Glob` + MCP servers
5. **Claude Code for Continuous Integration** — Automated PR review, test generation, `-p` / `--json-schema` / `REVIEW.md`
6. **Structured Data Extraction** — Unstructured documents → JSON schema validation, retry loops, human review routing

---

## Out-of-Scope Trap List (Official Guide p. 41)

**Do NOT waste CCAR-F study time on these topics** — they are explicitly excluded from CCAR-F (tested in `CCDV-F` or `CCAR-P` instead):

- Fine-tuning or training custom models
- Claude API authentication, billing, OAuth, or API key rotation
- Deploying or hosting MCP server infrastructure / containers
- Streaming API implementation or Server-Sent Events (SSE)
- Prompt-caching implementation details (beyond knowing caching exists)
- Rate limiting, quotas, API pricing math, or token counting algorithms
- Computer use, vision/image analysis, embeddings, or vector DB internals
- Cloud-provider specifics (Amazon Bedrock, Google Vertex AI, Microsoft Foundry)

---

## Test Your Readiness

- **[Take the Free 10-Question CCAR-F v1.2 Diagnostic](https://aicertmocks.com/ccar-f/)** — no sign-up, instant domain score breakdown, persistent Wrong-Answer Drill mode, plus **3 full-length 60-question CCAR-F v1.2 timed mocks (180 original scenario items)** with zero p. 41 out-of-scope filler.
- Back to [All 5 Tracks Overview](../README.md).
