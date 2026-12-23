# CCDV-F Study Guide — Claude Certified Developer – Foundations (v1.1, Dec 7, 2026)

> Blueprint checklist verified against the official **Version 1.1 (December 7, 2026)** Exam Guide.  
> **Practice:** [Free 10-Question CCDV-F v1.1 Diagnostic & Timed Mocks →](https://aicertmocks.com/ccdv-f/)

## Exam Snapshot

| Parameter | Official v1.1 Spec |
|---|---|
| Exam Code | `CCDV-F` (also referenced as `CCD-F`) |
| Blueprint Version | **v1.1 (effective December 7, 2026)** |
| Format | **70 scenario-based items** (**60 scored + 10 unscored trial items**); includes single-select and multi-select items |
| Time Limit | **120 minutes** (~1.71 min per question) |
| Passing Score | **720 / 1,000** |
| Fee | **$125 USD** (counts toward CPN tier eligibility) |
| Official PDF | [CCDV-F Exam Guide v1.1 (PDF)](https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946771/Claude_Certified_Developer_-_Foundations_Exam_Guide_Updated_Dec_7.pdf) |

---

## CCAR-F vs CCDV-F: Key Differences

| Dimension | CCAR-F (v1.2) | CCDV-F (v1.1) |
|---|---|---|
| Total Questions | 60 (all scored) | **70** (60 scored + 10 trial) |
| Domains | 5 domains | **8 domains** |
| Multi-select Items | Single-select | Includes **"Select TWO"** items |
| Primary Focus | System architecture, multi-agent orchestration, Claude Code workflows | **Messages API mechanics**, streaming/SSE, error classes, Files API, prompt caching, eval harnesses, security |
| SSE Streaming, Caching Mechanics, Key Proxying | Explicitly **Out of Scope** | **Core tested competencies** |

---

## Domain Weights & Approximate Item Breakdown (70 Items)

| Domain | Weight | Approx. Items |
|---|---:|---:|
| 1. Agents and Workflows | **17%** | ~12 |
| 2. Applications and Integration | **20%** | ~14 |
| 3. Claude Code | **8%** | ~6 |
| 4. Eval, Testing, and Debugging | **10%** | ~7 |
| 5. Model Selection and Optimization | **12%** | ~8 |
| 6. Prompt and Context Engineering | **15%** | ~10 |
| 7. Security and Safety | **8%** | ~6 |
| 8. Tools and MCP | **10%** | ~7 |
| **Total** | **100%** | **70** |

---

## 8-Domain Competency Checklist

### Domain 1: Agents and Workflows (17% · ~12 items)
- [ ] **Architecture & Runtime Selection**: Decide between deterministic workflows vs open-ended agents under audit/error constraints; choose self-hosted harness vs **Claude Managed Agents** sandboxed runtime
- [ ] **Agent SDK Construction & Hooks**: Enforce deterministic invariants via `PreToolUse` / `PostToolUse` hooks rather than relying solely on prompt text
- [ ] **Agent Pattern Diagnosis**: Debug runaway loops, missing stop conditions, subagent state leakage, memory bloat, and context exhaustion directly from execution traces

### Domain 2: Applications and Integration (20% · ~14 items)
- [ ] **Messages API Mechanics**: Message roles, `tool_use` / `tool_result` pairing, streaming, vision, extended/adaptive thinking, prompt caching, structured output, `stop_reason` (`end_turn`, `tool_use`, `max_tokens`, `refusal`), realtime vs Message Batches API
- [ ] **Application Boundaries & Surfaces**: Cross-surface instruction precedence, schema enforcement, session isolation
- [ ] **Configuration & SDLC Integration**: `CLAUDE.md`, `settings.json`, explicit model version pinning (avoiding unpinned aliases in prod), prompt versioning, plugins, CI integration
- [ ] **Integration Resilience**: SSE streaming terminal semantics (`message_stop` vs `content_block_stop` vs `message_delta`), branching retry logic across Anthropic HTTP error classes (`429 rate_limit_error`, `529 overloaded_error`, `400 invalid_request_error`, timeouts), and **Files API** document ingestion

### Domain 3: Claude Code (8% · ~6 items)
- [ ] **Multi-Surface Operation**: CLI, desktop, IDE, web, and mobile workflows; `CLAUDE.md` precedence; `settings.json`; permission modes; headless (`-p`) and streaming CLI modes
- [ ] **Customization & Extension**: Choosing and packaging the right mechanism — Skills (`SKILL.md`), plugins, `.claude/rules/`, hooks, subagents, or slash commands

### Domain 4: Eval, Testing, and Debugging (10% · ~7 items)
- [ ] **Evaluation Design**: Golden sets, regression suites, deterministic behavioral assertions, and human-calibrated LLM-as-judge harnesses
- [ ] **Failure-Mode Diagnosis**: Isolating defects between integration code (malformed tool loop, dropped state, broken JSON parsing) and model behavior (hallucination, refusal, under-acting, context drift)

### Domain 5: Model Selection and Optimization (12% · ~8 items)
- [ ] **Generation Mechanics**: Tokenization, context windows, sampling/non-determinism, **adaptive thinking**, and **effort** controls
- [ ] **Model Tier Selection & Release Planning**: Balancing Opus / Sonnet / Haiku across quality, latency, and cost; running regression evals before migrating model snapshots
- [ ] **Cost Diagnosis & Optimization**: **Single, layered, and rolling prompt-cache breakpoints** (static prefix ordering, TTL awareness), Message Batches API (50% savings), and token budgets

### Domain 6: Prompt and Context Engineering (15% · ~10 items)
- [ ] **Long-Running Context Management**: Compaction, verbose tool-output pruning, subagent isolation, and knowing when to start a fresh session
- [ ] **Regression-Driven Prompt Revision**: Closing eval gaps via system vs user prompt placement, targeted few-shot examples, constraints, and input sanitization
- [ ] **Structured Output & Defensive Parsing**: Strict JSON schema enforcement paired with defensive application-layer validation
- [ ] **Grounding & Source Citation**: Verifiable citations, explicit `"not found"` abstention, and full-context vs retrieval tradeoffs

### Domain 7: Security and Safety (8% · ~6 items)
- [ ] **Prompt Injection & Jailbreak Defense**: Layered defenses against direct and indirect prompt injection on untrusted web/document/tool outputs (data/instruction separation, output validation, privilege boundaries)
- [ ] **Deterministic Guardrails & Least Privilege**: Programmatic hook enforcement and human approval gates so adversarial text cannot trigger destructive tools
- [ ] **API Key & Credential Handling**: Server-side backend proxying (never expose API keys in browser/mobile clients), workspace vs admin key separation, environment isolation, rotation, and anomaly monitoring

### Domain 8: Tools and MCP (10% · ~7 items)
- [ ] **Tool Design & Response Shaping**: Tight schemas, actionable descriptions, minimal response payloads (avoid dumping raw megabytes into context), structured errors, client vs server execution, approval gates
- [ ] **MCP Server Development & Integration**: Exposing MCP `tools`, `resources`, and `prompts`; choosing `stdio` (local) vs Streamable HTTP (remote) transport and authentication
- [ ] **Capability Mechanism Selection**: Deciding cleanly between built-in tools, custom API tools, Skills, and MCP servers

---

## Test Your Readiness

- **[Take the Free 10-Question CCDV-F v1.1 Diagnostic](https://aicertmocks.com/ccdv-f/)** — no sign-up, instant 8-domain score breakdown, aligned to v1.1.
- Back to [All 5 Tracks Overview](../README.md).
