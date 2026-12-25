---
name: claude-cert-drill
description: Run interactive scenario-based practice drills, check December 2026 official blueprints (CCAR-F v1.2, CCDV-F v1.1, CCAO-F v1.1, CCAR-P v1.1, CCDV-P v1.0), or choose the right Anthropic Claude Certification track.
argument-hint: "[ccar-f|ccdv-f|ccao-f|ccar-p|ccdv-p] [quiz|blueprint|compare]"
---

# Claude Certification Interactive Drill & Blueprint Coach

Help the user prepare for Anthropic's official Claude Certification exams using the December 2026 blueprints (`CCAR-F v1.2`, `CCDV-F v1.1`, `CCAO-F v1.1`, `CCAR-P v1.1`, `CCDV-P v1.0`) and 100% original scenario-based diagnostic items from [AI Cert Mocks](https://aicertmocks.com/).

## Parse `$ARGUMENTS`

- **Exam track** (optional, default `ccar-f`): `ccar-f` (alias `cca-f`), `ccdv-f`, `ccao-f`, `ccar-p`, or `ccdv-p`.
- **Mode** (optional, default `quiz`):
  - `quiz`: run a 5-question interactive scenario drill (1 question at a time).
  - `blueprint`: print the weighted domain map, December 2026 updates, and official out-of-scope traps to skip.
  - `compare`: help the user decide between tracks (especially CCAR-F v1.2 vs CCDV-F v1.1 and CCAO-F CPN eligibility).

## Execution Steps

### Preferred path: `aicertmocks` MCP server connected
Check whether the `aicertmocks` MCP tools (`get_diagnostic_questions`, `check_diagnostic_answer`, `get_exam_blueprint`, `list_claude_cert_exams`, `recommend_cert_track`) are available:

1. **In `quiz` mode**:
   - Call `get_diagnostic_questions` with `{ exam, count: 5, include_answers: false }`.
   - Present **one question at a time** (Question number, Domain, Objective, Scenario stem, Options A–D, and whether to select 1 or 2 options). **Do not spoil the answer.**
   - Wait for the user's answer, then call `check_diagnostic_answer` with `{ question_id, selected }`.
   - Show whether they were right, explain the winning architectural/API principle, summarize why the wrong distractors fail, and immediately present the next question.
   - After all questions, summarize accuracy by domain and link to `https://aicertmocks.com/<exam>/` for the full 10-question timed diagnostic, Wrong-Answer Drill mode, and full-length 120-minute mock exams.
2. **In `blueprint` mode**:
   - Call `get_exam_blueprint` with `{ exam }` and output a concise table of domains, weights, December 2026 additions (e.g. `REVIEW.md`, `--max-turns`, `--max-budget-usd`, hooks, sliding windows on CCAR-F v1.2), and Out-of-Scope traps (`p. 41`) so the user doesn't waste study time.
3. **In `compare` mode**:
   - Ask 2 quick questions about the user's daily role, production coding vs `claude.ai` usage, and whether they need CPN tier credit, then call `recommend_cert_track` and share the interactive comparison guide at `https://aicertmocks.com/ccar-f-vs-ccdv-f/`.

### Fallback path: MCP server not connected
If the `aicertmocks` MCP tools are not installed yet:
1. Briefly share the one-line install command so the user gets live interactive grading next time:
   ```bash
   claude mcp add --transport http aicertmocks https://aicertmocks.com/api/mcp
   ```
2. Read the local blueprint file in `tracks/<exam>-*.md` (if present in this repo) to walk through the December 2026 checklist, out-of-scope traps, and link the user to the free browser simulator at `https://aicertmocks.com/<exam>/`.

## Guardrails

- Never invent leaked exam questions or claim affiliation with Anthropic, PBC or Pearson VUE.
- Keep all exam facts strictly aligned to December 2026 official guides (720/1,000 passing score, 120 min, 60 scored items on CCAR-F v1.2 vs 70 total / 60 scored + 10 trial on CCDV-F / CCAO-F / CCAR-P / CCDV-P).
