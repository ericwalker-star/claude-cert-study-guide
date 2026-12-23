# CCAR-P Study Guide — Claude Certified Architect – Professional (v1.1, Dec 7, 2026)

> Blueprint checklist verified against the official **Version 1.1 (December 7, 2026)** Exam Guide.  
> **Practice:** [Free 10-Question CCAR-P v1.1 Diagnostic →](https://aicertmocks.com/ccar-p/)

## Exam Snapshot

| Parameter | Official v1.1 Spec |
|---|---|
| Exam Code | `CCAR-P` (also referenced as `CCA-P`) |
| Blueprint Version | **v1.1 (effective December 7, 2026)** |
| Format | **70 scenario-based items** (**60 scored + 10 unscored trial items**) featuring architecture diagrams, config files, logs/traces, eval tables, and ADRs |
| Time Limit | **120 minutes** (~1.71 min per question) |
| Passing Score | **720 / 1,000** |
| Fee | **$175 USD** (counts toward CPN tier eligibility) |
| Official PDF | [CCAR-P Exam Guide v1.1 (PDF)](https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946420/Claude_Certified_Architect_-_Professional_Exam_Guide_Updated_Dec_7.pdf) |

---

## Domain Weights & Study Checklist (7 Domains · 36 Competencies)

### Domain 1: Solution Design and Architecture (18% · ~13 items)
- [ ] **Human vs Claude Task Delegation**: Partition responsibilities around reversibility, accountability, and latency/cost envelopes
- [ ] **End-to-End Architecture Evaluation & Pattern Selection**: Choose workflow vs agentic loop vs Skills vs hybrid architectures; spot binding system bottlenecks
- [ ] **Orchestrator / Subagent Decomposition**: Isolate context, narrow tool scopes, avoid cascading failures, make value-based SLA tradeoffs
- [ ] **Deployment Surface & Runtime Selection**: Compare **first-party Anthropic API** vs **Amazon Bedrock**, **Google Vertex AI**, and **Microsoft Foundry** across data residency, compliance, feature availability lag, billing, and managed vs self-hosted runtimes

### Domain 2: Claude Models, Prompting, and Context Engineering (13% · ~9 items)
- [ ] **Model Tier & System Prompt Engineering**: Select tiers under binding latency/cost/quality limits; diagnose and refactor defective system prompts
- [ ] **Prompting vs Native Thinking & Token Economics**: Decide when to use explicit reasoning prompts vs native thinking/effort controls; model token cost drivers
- [ ] **Cache Breakpoints, Packaging & Context Lifecycle**: Structure stable prefixes for prompt caching, package reusable Skills, and manage context editing, memory, and compaction

### Domain 3: Integration (21% · ~15 items — Largest Domain)
- [ ] **Least-Privilege Tools & Auth Posture**: Minimize tool write scopes, separate user vs service identities, enforce authorization server-side
- [ ] **Binding Constraints & Monitoring Gaps**: Identify accuracy/latency bottlenecks and missing observability hooks in architecture diagrams
- [ ] **Retrieval Architecture Selection**: Choose cleanly between **standard RAG**, **contextual retrieval**, **agentic search**, and **full-corpus context**
- [ ] **Connection Mechanisms, Progressive Discovery & Reliability**: Decide among MCP, direct REST API, CLI, or A2A handoff; use progressive tool discovery; enforce **idempotency keys**, retries with backoff, and fallbacks on side-effecting tools

### Domain 4: Evaluation, Testing, and Optimization (17% · ~12 items)
- [ ] **Eval Coverage & Business Release Gates**: Spot blind spots in pre-release eval suites and map release thresholds directly to business KPIs
- [ ] **LLM-as-Judge Bias & Experimental Design**: Mitigate **position bias, verbosity bias, self-preference, and rubric drift**; design multi-trial comparisons controlling variance
- [ ] **Trace Root-Cause Isolation, Telemetry & Model Migration**: Pinpoint root causes from logs/traces, cut cost/latency from telemetry, and run safe version migrations on model deprecation

### Domain 5: Governance, Safety, and Risk Management (16% · ~11 items)
- [ ] **Guardrail Placement & Prompt Injection Surfaces**: Place guardrails without degrading legitimate traffic; secure RAG corpora, MCP servers, and third-party Skills against indirect injection
- [ ] **Risk Ranking & Scoped HITL**: Prioritize risks by blast radius and place human-in-the-loop checkpoints strictly on **irreversible or high-impact actions**
- [ ] **Compliance Controls & Bias Mitigation**: Enforce data residency, **Zero Data Retention (ZDR)**, PII redaction, strict multi-tenant isolation, audit trails, and fairness checks

### Domain 6: Stakeholder Communication and Lifecycle Management (7% · ~5 items)
- [ ] **Catching Unsupportable SLAs in Discovery**: Push back on impossible accuracy/determinism/latency promises before build starts
- [ ] **ADRs & Operational Handoff**: Write Architecture Decision Records documenting honest residual risks and complete operational runbooks

### Domain 7: Developer Productivity and Operational Enablement (8% · ~5 items)
- [ ] **Enterprise Claude Code Distribution**: Package and govern plugins, private marketplaces, and org-wide managed settings
- [ ] **Permission Modes & Code Ownership**: Configure Agent SDK & Claude Code permission modes (`default`, `acceptEdits`, `plan`, `auto`, `dontAsk`, `bypassPermissions`) while preserving clear human accountability for AI-generated code

---

## Test Your Readiness

- **[Take the Free 10-Question CCAR-P v1.1 Diagnostic](https://aicertmocks.com/ccar-p/)** — no sign-up, instant 7-domain breakdown.
- Back to [All 5 Tracks Overview](../README.md).
