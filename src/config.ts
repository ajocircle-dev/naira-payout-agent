// Celo mainnet constants. Sources: loops.house/agents-open-for-business,
// docs.celo.org/build-on-celo/build-with-ai/8004, docs.self.xyz/docs/agent-id/overview
export const CHAIN_ID = 42220;

export const TOKENS = {
  USDT: '0x48065fbBE25f71C9282ddf5e1cD6D6A887483D5e',
  cNGN: '0xF6829D7393dAe24509eb1E52eE8e572e2E271a4f',
} as const;

export const CONTRACTS = {
  textileLimitOrderReactor: '0xa9AA0a64769cBed4d3B1Ceb4Df01CdE915C235b3',
  erc8004IdentityRegistry: '0x8004A169FB4a3325136EB29fA0ceB6D2e539a432',
  erc8004ReputationRegistry: '0x8004BAa17C55a88189AE136b182e5fdA19dE9b63',
  selfAgentRegistry: '0xaC3DF9ABf80d0F5c020C06B04Cced27763355944',
} as const;

// Team prize payout address. Receives hackathon prizes only; the agent never signs with it.
export const TEAM_PAYOUT_ADDRESS = '0xc9b74b55fa9213e458cd04a848f4288529d42552';

export const TEXTILE_API = 'https://api.textilecredit.com';

// Agent working wallet (public address only). Key lives in the gitignored .env.agent, never in code.
// Funded from the hackathon faucets plus up to 2 USDT approved by the team owner.
export const AGENT_ADDRESS = '0x773283c00489dC7395D43B6023a339fed6e0Db78';

// cNGN payout recipient. PLACEHOLDER until the real outside recipient is named.
// Set PAYOUT_RECIPIENT in the environment; the agent refuses to pay the placeholder.
export const PLACEHOLDER_RECIPIENT = '0x0000000000000000000000000000000000000000';
export const PAYOUT_RECIPIENT = (process.env.PAYOUT_RECIPIENT ?? PLACEHOLDER_RECIPIENT) as `0x${string}`;

export function requireRealRecipient(): `0x${string}` {
  if (PAYOUT_RECIPIENT.toLowerCase() === PLACEHOLDER_RECIPIENT) {
    throw new Error('PAYOUT_RECIPIENT is still the placeholder; refusing to send a payout');
  }
  return PAYOUT_RECIPIENT;
}
