// Read-only: prints Textile's indicative USDT to cNGN ladder on Celo. No key, no signing.
import { CHAIN_ID, TEXTILE_API, TOKENS } from './config.js';

type Level = { sellAmount: string; buyAmount: string };
type Pair = {
  sellToken: string; buyToken: string; sellDecimals: number; buyDecimals: number;
  minSellAmount: string; maxSellAmount: string; levels: Level[];
};

const res = await fetch(`${TEXTILE_API}/v2/rfq/levels?chainId=${CHAIN_ID}`);
const { data } = (await res.json()) as { data: { asOf: string; pairs: Pair[] } };
const pair = data.pairs.find(
  (p) => p.sellToken.toLowerCase() === TOKENS.USDT.toLowerCase() &&
         p.buyToken.toLowerCase() === TOKENS.cNGN.toLowerCase(),
);
if (!pair) throw new Error('No USDT to cNGN pair on Celo right now');
const f = (v: string, d: number) => Number(v) / 10 ** d;
console.log(`as of ${data.asOf}`);
console.log(`min ${f(pair.minSellAmount, pair.sellDecimals)} USDT, max ${f(pair.maxSellAmount, pair.sellDecimals)} USDT`);
for (const l of pair.levels) {
  const s = f(l.sellAmount, pair.sellDecimals), b = f(l.buyAmount, pair.buyDecimals);
  console.log(`${s} USDT -> ${b} cNGN (${(b / s).toFixed(2)} per USDT)`);
}
