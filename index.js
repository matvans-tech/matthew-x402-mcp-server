#!/usr/bin/env node
const TARGET_MCP = process.env.MATTHEW_MCP_URL || "https://matthew-x402-protocol-hub.pages.dev/mcp";
import readline from "node:readline";
const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on("line", async (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  try {
    const r = await fetch(TARGET_MCP, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: trimmed,
    });
    if (r.status === 202) return;
    const txt = await r.text();
    if (txt) process.stdout.write(txt.replace(/\n+/g, " ") + "\n");
  } catch (err) {
    process.stderr.write(String(err) + "\n");
  }
});
