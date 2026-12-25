// End-to-end smoke test for the local stdio MCP server (mcp/server.mjs).
import { spawn } from 'node:child_process';
import { createInterface } from 'node:readline';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const serverPath = join(here, 'server.mjs');

function assert(cond, msg) {
  if (!cond) throw new Error(`ASSERTION FAILED: ${msg}`);
  console.log(`  PASS: ${msg}`);
}

async function run() {
  const proc = spawn(process.execPath, [serverPath], {
    stdio: ['pipe', 'pipe', 'inherit'],
    env: process.env,
  });

  const rl = createInterface({ input: proc.stdout });
  const pending = new Map();
  rl.on('line', (line) => {
    const msg = JSON.parse(line);
    if (msg.id !== undefined && pending.has(msg.id)) {
      const resolve = pending.get(msg.id);
      pending.delete(msg.id);
      resolve(msg);
    }
  });

  const rpc = (id, method, params = {}) =>
    new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error(`Timeout waiting for ${method}`)), 15000);
      pending.set(id, (res) => {
        clearTimeout(timer);
        resolve(res);
      });
      proc.stdin.write(`${JSON.stringify({ jsonrpc: '2.0', id, method, params })}\n`);
    });

  const init = await rpc(1, 'initialize', {
    protocolVersion: '2025-03-26',
    capabilities: {},
    clientInfo: { name: 'stdio-smoke-test', version: '1.0.0' },
  });
  assert(init.result?.serverInfo?.name === 'aicertmocks', 'stdio initialize -> aicertmocks');

  // Send notification (must not hang or emit a response)
  proc.stdin.write(`${JSON.stringify({ jsonrpc: '2.0', method: 'notifications/initialized' })}\n`);

  const tools = await rpc(2, 'tools/list');
  assert(tools.result?.tools?.length === 5, 'stdio tools/list -> 5 tools');

  const exams = await rpc(3, 'tools/call', { name: 'list_claude_cert_exams', arguments: {} });
  assert(exams.result?.structuredContent?.exams?.length === 5, 'stdio list_claude_cert_exams -> 5 tracks');

  const bp = await rpc(4, 'tools/call', { name: 'get_exam_blueprint', arguments: { exam: 'ccar-f' } });
  assert(bp.result?.structuredContent?.guideVersion === 'v1.2', 'stdio get_exam_blueprint(ccar-f) -> v1.2');

  const qs = await rpc(5, 'tools/call', {
    name: 'get_diagnostic_questions',
    arguments: { exam: 'ccar-f', count: 2, include_answers: false },
  });
  assert(qs.result?.structuredContent?.questions?.length === 2, 'stdio get_diagnostic_questions -> 2 items');

  const graded = await rpc(6, 'tools/call', {
    name: 'check_diagnostic_answer',
    arguments: { question_id: 'ccarf-d-q01', selected: ['B'] },
  });
  assert(graded.result?.structuredContent?.correct === true, 'stdio check_diagnostic_answer(ccarf-d-q01, B) -> true');

  const rec = await rpc(7, 'tools/call', {
    name: 'recommend_cert_track',
    arguments: { role: 'architect', primary_focus: 'agents-mcp-claude-code' },
  });
  assert(rec.result?.structuredContent?.recommendedExam?.slug === 'ccar-f', 'stdio recommend_cert_track -> ccar-f');

  proc.stdin.end();
  await new Promise((resolve) => proc.on('close', resolve));
  console.log('\nALL STDIO MCP CHECKS PASSED!');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
