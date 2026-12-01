import { createPublicClient, createWalletClient, http } from 'viem';
import { privateKeyToAccount } from 'viem/accounts';
import { celo } from 'viem/chains';
import { withAttribution } from '@celo/attribution-tags';

const rpc = process.env.CELO_RPC_URL ?? 'https://forno.celo.org';

export const publicClient = createPublicClient({ chain: celo, transport: http(rpc) });

// Every transaction sent through this client carries the ERC-8021 attribution tag.
// Refuses to build without the issued code so no untagged mainnet tx can go out.
export function agentWallet() {
  const key = process.env.AGENT_PRIVATE_KEY as `0x${string}` | undefined;
  const code = process.env.ATTRIBUTION_CODE;
  if (!key) throw new Error('AGENT_PRIVATE_KEY not set');
  if (!code) throw new Error('ATTRIBUTION_CODE not set; refusing to send untagged transactions');
  return createWalletClient({
    account: privateKeyToAccount(key),
    chain: celo,
    transport: http(rpc),
  }).extend(withAttribution(code));
}
