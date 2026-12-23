# CCDV-P Study Guide — Claude Certified Developer – Professional (v1.0, Nov 2026)

> Blueprint checklist verified against the official **Version 1.0 (November 2026)** Exam Guide.  
> **Practice:** [Free 10-Question CCDV-P v1.0 Diagnostic →](https://aicertmocks.com/ccdv-p/)

## Exam Snapshot

| Parameter | Official v1.0 Spec |
|---|---|
| Exam Code | `CCDV-P` (also referenced as `CCD-P`) |
| Blueprint Version | **v1.0 (November 2026)** |
| Format | **70 scenario-based** single- and multiple-response items (**60 scored + 10 unscored trial items**) |
| Time Limit | **120 minutes** (~1.71 min per question) |
| Passing Score | **720 / 1,000** |
| Fee | **$175 USD** (counts toward CPN tier eligibility) |
| Official PDF | [CCDV-P Exam Guide v1.0 (PDF)](https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794947325/Claude_Certified_Developer-Professional_Exam_Guide.pdf) |

---

## Domain Weights & Study Checklist (8 Domains · 23 SRE / Production Competencies)

### Domain 1: Advanced Agent Architecture and Orchestration (17% · ~12 items)
- [ ] **Multi-Agent Orchestration at Scale**: Supervisor/worker hierarchies, bounded fan-out, and graceful partial-failure handling
- [ ] **Durable Execution & State Management**: Checkpointing, idempotent retries, and deterministic crash resumption for long-running agents
- [ ] **Architecture Evolution & Cache-Safe Memory**: Evolving live systems between deterministic workflows and autonomous agents while keeping prompt-cache hit rates intact

### Domain 2: Production Integration, Reliability, and Knowledge Grounding (20% · ~14 items — Largest Domain)
- [ ] **Reliability Engineering**: Circuit breakers and cross-model / cross-region / cross-platform fallbacks with **distinct branching for `429` rate limits vs `max_tokens` truncation vs safety refusals**
- [ ] **Scale & Throughput Management**: Backpressure, queue isolation, and fair multi-tenant token/request quotas
- [ ] **Production MCP & Change Management**: Remote MCP server versioning, schema compatibility, and progressive canary rollouts
- [ ] **Retrieval & Grounding at Scale**: Diagnosing hybrid RAG, chunking, and reranking regressions in production

### Domain 3: Observability and Production Monitoring (12% · ~8 items)
- [ ] **ZDR-Compliant Telemetry**: Instrumenting distributed traces across multi-turn agent loops, tool calls, latency, and cache hit metrics without violating **Zero Data Retention (ZDR)** / PII rules
- [ ] **SLIs, SLOs & Drift Alerting**: Defining LLM quality/latency/cost SLOs and catching silent quality drift early
- [ ] **High-Volume Trace Analysis**: Cohort analysis and stratified sampling across production traffic

### Domain 4: Advanced Debugging and Incident Response (10% · ~7 items)
- [ ] **Complex Failure Isolation**: Separating non-deterministic model defects from harness bugs, flaky MCP tools, stale retrieval data, and refusal edge cases
- [ ] **Incident Response & Learning Loops**: Safe triage, rapid config/prompt rollback, and converting every production outage into permanent regression evals

### Domain 5: Evaluation Engineering and Quality Assurance (12% · ~8 items)
- [ ] **CI/CD Evaluation Systems**: Gating deployments with contamination-resistant, non-saturated eval suites covering groundedness and retrieval accuracy
- [ ] **LLM-as-Judge Engineering**: Correcting position/verbosity bias, validating inter-rater reliability against human labels, and tracking judge drift
- [ ] **Online Quality Measurement**: Shadow traffic and controlled live A/B testing

### Domain 6: Cost and Latency Optimization at Scale (8% · ~6 items)
- [ ] **Cost Architecture at Scale**: Fleet spend forecasting, model cascades (Haiku → Sonnet → Opus routing), prompt-cache diagnostics, batch vs realtime splits, per-tenant cost caps
- [ ] **Latency Engineering**: Optimizing **TTFT (Time to First Token)** vs end-to-end latency with streaming, parallel tool execution, cache checkpoints, and reasoning effort tuning

### Domain 7: Runtime Guardrails and Production Security (11% · ~8 items)
- [ ] **Runtime Guardrail Systems**: Input/output PII redaction, sandboxed execution, deterministic approval gates, and graceful refusal handling
- [ ] **Threat Defense & Adversarial Testing**: Defending the **lethal triad** (access to private data + exposure to untrusted input + ability to communicate externally) aligned with **OWASP LLM Top 10** and **NIST AI RMF** red-teaming
- [ ] **Identity, Secrets & Audit at Scale**: Replacing static API keys with workload identity federation and tamper-evident least-privilege audit logs

### Domain 8: Agent Fleet Operations for Software Delivery (10% · ~7 items)
- [ ] **Parallel Agent Orchestration**: Running coding-agent fleets in isolated **Git worktrees**, managing merge conflicts, and monitoring fleet telemetry
- [ ] **AI Code Review Operations**: Shadow-mode rollouts, precision/recall calibration against human reviewers, and maintaining human merge ownership
- [ ] **Unattended Operations & Enterprise Governance**: Event-driven/scheduled incident responders, organization-wide managed settings, and centralized **MCP allowlists**

---

## Test Your Readiness

- **[Take the Free 10-Question CCDV-P v1.0 Diagnostic](https://aicertmocks.com/ccdv-p/)** — no sign-up, instant 8-domain breakdown.
- Back to [All 5 Tracks Overview](../README.md).
