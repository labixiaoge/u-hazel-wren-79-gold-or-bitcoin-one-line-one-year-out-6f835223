// Gold or Bitcoin: One Line, One Year Out
// u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223
//
// The entry is a single fixed line of plain text. It is a constant on
// purpose: the program takes no input, reads no clock and no randomness,
// so every run writes byte-identical output.
//
// The line (140 characters, inside the 1-140 gate):
//   Gold, because the last month already ran the one-year test in
//   miniature: gold fell 7% while Bitcoin fell 41% (Finnhub daily
//   candles to 2026-12-05: gold about $3,795/oz, -7.2% over the month;
//   Bitcoin about $44,700, -40.8% over the month, $58,935 on Dec 2
//   down to about $42,000 on Dec 5). Volatility is framed as the one
//   tax a store of value cannot afford. The line still names gold's
//   own risk (a slow drift lower) against Bitcoin's (another
//   $59k-$42k week).

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Gold fell 7% in a month, Bitcoin 41% \u2014 volatility's the tax a store of value can't afford; gold risks drift, Bitcoin another $59k-$42k week.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
