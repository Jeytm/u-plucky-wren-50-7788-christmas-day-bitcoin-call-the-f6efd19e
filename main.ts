// Christmas Day Bitcoin Call — entry generator.
// Builds the 785-char outlook from structured facts (all figures checked
// 7 Dec 2026: CoinGecko spot price; Farside/SoSoValue ETF flows; CoinGlass
// liquidations; Glassnode realised price) and writes it to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

type Driver = { label: string; fact: string };

const drivers: Driver[] = [
  { label: "price", fact: "Bitcoin trades near $48,700 on 7 December, rebounding from a $40,811 low on 5 December, down from $58,857 on 2 December." },
  { label: "trigger", fact: "The trigger was a joint NSA/CISA statement urging a faster shift to post-quantum cryptography, amid a fragile market: US spot ETFs lost a record $6.2bn in November, then $1.38bn more on 1–4 December, while $3.9bn of leveraged longs were liquidated on 4 December." },
  { label: "flows", fact: "Leverage is flushed, but flows are the tell: 14 outflow sessions to 4 December, and price sits below the ~$52,900 realised price." },
  { label: "catalyst", fact: "The Federal Reserve decision on 9 December is the next catalyst; a dovish hold eases pressure, a hawkish surprise renews it." },
];

const call = {
  headline: 52000,
  low: 44000,
  high: 58000,
  confidence: 55,
  falsifier:
    "Wrong if ETF outflows top $1bn in a week, or BTC closes below $40,800.",
};

function buildEntry(): string {
  const body = drivers.map((d) => d.fact).join(" ");
  const verdict =
    `Call: $${call.headline.toLocaleString("en-US")} on Christmas Day 2026, ` +
    `range $${call.low.toLocaleString("en-US")}–$${call.high.toLocaleString("en-US")}, ` +
    `confidence ${call.confidence}%. ${call.falsifier}`;
  return `${body} ${verdict}`;
}

const entry = buildEntry();

// Gate: the scorer accepts 1–800 UTF-8 characters, non-blank.
const length = [...entry].length;
if (length < 1 || length > 800) {
  throw new Error(`entry length ${length} chars is outside the 1–800 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote /output/entry.txt (${length} chars)`);
console.log(entry);
