#!/usr/bin/env node
// Zero-dependency stdio MCP bridge for AI Cert Mocks (https://aicertmocks.com/api/mcp).
// Reads newline-delimited JSON-RPC 2.0 messages on stdin, forwards them to the
// read-only Streamable HTTP endpoint, and writes JSON-RPC responses on stdout.

import { createInterface } from 'node:readline';

const ENDPOINT = (process.env.AICERTMOCKS_MCP_URL || 'https://aicertmocks.com/api/mcp').trim();

function writeMessage(obj) {
  process.stdout.write(`${JSON.stringify(obj)}\n`);
}

async function handleLine(line) {
  const trimmed = line.trim();
  if (!trimmed) return;

  let msg;
  try {
    msg = JSON.parse(trimmed);
  } catch {
    writeMessage({
      jsonrpc: '2.0',
      id: null,
      error: { code: -32700, message: 'Parse error: invalid JSON on stdin' },
    });
    return;
  }

  const hasId = msg && typeof msg === 'object' && Object.prototype.hasOwnProperty.call(msg, 'id');

  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        accept: 'application/json, text/event-stream',
        'user-agent': 'claude-cert-mcp/1.0.0',
      },
      body: JSON.stringify(msg),
    });

    if (res.status === 202 || res.status === 204 || !hasId) {
      return;
    }

    const text = await res.text();
    if (!text) return;
    const parsed = JSON.parse(text);
    writeMessage(parsed);
  } catch (err) {
    if (!hasId) return;
    writeMessage({
      jsonrpc: '2.0',
      id: msg.id,
      error: {
        code: -32000,
        message: `Failed to reach ${ENDPOINT}: ${err?.message || String(err)}`,
      },
    });
  }
}

const rl = createInterface({ input: process.stdin, crlfDelay: Infinity });
let chain = Promise.resolve();
rl.on('line', (line) => {
  chain = chain.then(() => handleLine(line));
});
rl.on('close', () => {
  chain.finally(() => process.exit(0));
});
