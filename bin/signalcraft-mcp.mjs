#!/usr/bin/env node
/**
 * SignalCraft MCP stdio-to-HTTP Bridge
 * Zero-dependency JSON-RPC 2.0 stdio transport forwarding to https://niqivo.top/api/mcp
 *
 * Works out of the box with Claude Desktop, Claude Code, Cursor, Windsurf, Glama & Smithery.
 * Free tier requires no API key. Optional env SIGNALCRAFT_TOKEN unlocks Pro tools.
 */

import readline from 'node:readline';

const ENDPOINT = (process.env.SIGNALCRAFT_MCP_URL || 'https://niqivo.top/api/mcp').trim();
const TOKEN = (process.env.SIGNALCRAFT_TOKEN || '').trim();

const rl = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
});

function writeMessage(obj) {
  process.stdout.write(`${JSON.stringify(obj)}\n`);
}

rl.on('line', async (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  let parsed;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    return;
  }

  // Notifications without an id do not expect a JSON-RPC response
  const isNotification = parsed.id === undefined && typeof parsed.method === 'string' && parsed.method.startsWith('notifications/');
  if (isNotification) return;

  try {
    const headers = {
      'content-type': 'application/json',
      accept: 'application/json',
    };
    if (TOKEN) {
      headers.authorization = TOKEN.startsWith('Bearer ') ? TOKEN : `Bearer ${TOKEN}`;
    }
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers,
      body: JSON.stringify(parsed),
      signal: AbortSignal.timeout(25000),
    });
    const text = await res.text();
    let payload;
    try {
      payload = JSON.parse(text);
    } catch {
      payload = {
        jsonrpc: '2.0',
        id: parsed.id ?? null,
        error: { code: -32603, message: `Upstream returned non-JSON (${res.status})` },
      };
    }
    writeMessage(payload);
  } catch (err) {
    writeMessage({
      jsonrpc: '2.0',
      id: parsed.id ?? null,
      error: { code: -32603, message: err instanceof Error ? err.message : 'Network error calling SignalCraft MCP' },
    });
  }
});
