# naira-payout-agent

Status: skeleton. Work in progress for the Agents Open for Business hackathon (Loops House x Celo, build window 20 Nov to 7 Dec 2026).

All code in this repository was written in December 2026, during the hackathon build window. Nothing here predates 20 Nov 2026.

## What it will do

A payout agent that receives USDT on Celo mainnet, converts it to cNGN (the naira stablecoin) through Textile FX request-for-quote, and pays a named recipient in cNGN.

Planned tracks:

- Stablecoin Corridors (Textile FX): USDT to cNGN conversion on Celo mainnet, cNGN payout to a recipient outside the team.
- Self Agent ID, Verified Agent Payments: payout requests are served only to agents backed by a Self Agent ID human proof, with payments over x402.

## Planned stack

- TypeScript, Node.js 22+, viem
- `@celo/attribution-tags` (ERC-8021 tag on every transaction)
- ERC-8004 Identity Registry on Celo mainnet
- Textile FX RFQ API v2
- `@selfxyz/agent-sdk`
- Celo x402 facilitator (x402.celo.org)

## Key addresses (Celo mainnet, chain 42220)

| What | Address |
|---|---|
| USDT | `0x48065fbBE25f71C9282ddf5e1cD6D6A887483D5e` |
| cNGN | `0xF6829D7393dAe24509eb1E52eE8e572e2E271a4f` |
| Textile LimitOrderReactor | `0xa9AA0a64769cBed4d3B1Ceb4Df01CdE915C235b3` |
| ERC-8004 Identity Registry | `0x8004A169FB4a3325136EB29fA0ceB6D2e539a432` |
| ERC-8004 Reputation Registry | `0x8004BAa17C55a88189AE136b182e5fdA19dE9b63` |
| Self Agent ID registry | `0xaC3DF9ABf80d0F5c020C06B04Cced27763355944` |
| Agent working wallet | `0x773283c00489dC7395D43B6023a339fed6e0Db78` |
| Team prize payout address (receives prizes only, not used by the agent) | `0xc9b74b55fa9213e458cd04a848f4288529d42552` |

The agent's working wallet is a separate address, funded from the hackathon faucets plus a small owner-approved USDT amount. Its key is stored only in a local gitignored file. The cNGN payout recipient is a placeholder (`PAYOUT_RECIPIENT` env var) until a real outside recipient is named; the agent refuses to pay the placeholder.

## Development

```bash
npm install
cp .env.example .env   # fill locally, never commit
npm run typecheck
npm run rates          # read-only: prints the live Textile USDT to cNGN ladder on Celo
```

## License

MIT
