# Matthew Sovereign x402 MCP Server & Cross-Chain Bridge Hub

Live Non-Custodial **Cross-Chain Bridge (LI.FI `matt-vans` & Relay) + 8-DEX Aggregator + HTTP 402 (`x402 v2`) Intelligence Hub**:
- **Live Terminal:** https://matthew-x402-protocol-hub.pages.dev
- **Bridge Quote API (with human symbols & amounts):**
  ```bash
  curl -s "https://matthew-x402-protocol-hub.pages.dev/api/bridge/quote?fromChain=base&toChain=solana&fromToken=USDC&toToken=USDC&humanAmount=100&tier=agent"
  ```
- **Swap Quote API:**
  ```bash
  curl -s "https://matthew-x402-protocol-hub.pages.dev/api/swap/quote?fromChain=base&toChain=base&fromToken=USDC&toToken=ETH&humanAmount=50&tier=agent"
  ```
- **Embeddable Zero-Custody Bridge/Swap Widget:**
  ```html
  <div data-matthew-swap-widget data-from-chain="base" data-to-chain="solana" data-from-token="USDC" data-to-token="USDC" data-amount="100"></div>
  <script src="https://matthew-x402-protocol-hub.pages.dev/widget.js"></script>
  ```

## Supported Venues & Fee Tiers
- **Venues:** LI.FI Omnichain (`matt-vans`), Relay Instant Solver, 1inch v6.1, Odos SOR v2, 0x Swap v2 RFQ, OpenOcean v4, KyberSwap v1, Jupiter v1 Pro (Solana `VersionedTransaction` builder).
- **Fees:** 0.25% Cross-Chain UI (0.15% M2M Agent) / 0.20% Same-Chain UI (0.10% M2M Agent) — 0% custody, fail-closed audited router allowlist.
- **Discovery & Oracles:** `/.well-known/x402`, `/openapi.json`, `/mcp/server.json`, `/llms.txt`, `/.well-known/agent-card.json`.
