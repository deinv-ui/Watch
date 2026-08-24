import type { Holding, Portfolio, WatchQuote } from "./types";

let holdingSeq = 0;
function h(
  sym: string,
  name: string,
  sector: string,
  kind: Holding["kind"],
  region: Holding["region"],
  shares: number,
  avgCost: number,
  prevClose: number,
  last: number,
  open: number,
  high: number,
  low: number,
  tags: string[]
): Holding {
  holdingSeq += 1;
  return {
    id: `h${holdingSeq}`,
    sym,
    name,
    sector,
    kind,
    region,
    shares,
    avgCost,
    prevClose,
    last,
    open,
    high,
    low,
    tags,
  };
}

export const PORTFOLIOS: Portfolio[] = [
  {
    id: "main",
    name: "Main",
    cash: 12480.55,
    holdings: [
      h("AAPL", "Apple Inc.", "Technology", "stock", "US", 120, 268.1, 311.3, 309.35, 312.05, 312.38, 307.01, ["core"]),
      h("MSFT", "Microsoft Corp.", "Technology", "stock", "US", 55, 421.75, 481.15, 483.24, 479.88, 486.36, 478.53, ["core"]),
      h("GOOGL", "Alphabet Inc.", "Communication", "stock", "US", 90, 302.16, 340.67, 344.82, 342.57, 346.2, 340.4, ["core"]),
      h("AMZN", "Amazon.com Inc.", "Consumer Disc.", "stock", "US", 75, 231.44, 260.11, 258.63, 260.74, 261.09, 257.04, ["growth"]),
      h("TSLA", "Tesla Inc.", "Consumer Disc.", "stock", "US", 40, 388.2, 345.13, 362.86, 349.88, 366.5, 346.9, ["growth", "speculative"]),
    ],
  },
  {
    id: "retire",
    name: "Retirement",
    cash: 2140.0,
    holdings: [
      h("VTI", "Vanguard Total Stock Mkt", "US Equity", "etf", "US", 180, 268.4, 302.15, 303.88, 302.6, 304.4, 301.88, ["core"]),
      h("VXUS", "Vanguard Total Intl Stock", "Intl Equity", "etf", "Intl", 220, 61.2, 68.44, 68.12, 68.5, 68.61, 68.02, ["core"]),
      h("BND", "Vanguard Total Bond Mkt", "Bonds", "bond", "US", 300, 72.85, 71.9, 72.05, 71.95, 72.12, 71.88, ["core"]),
    ],
  },
  {
    id: "exp",
    name: "Experiments",
    cash: 0,
    holdings: [],
  },
];

export const WATCHLIST: WatchQuote[] = [
  { sym: "META", name: "Meta Platforms", prevClose: 749.83, last: 752.41, open: 748.2, high: 755.9, low: 741.05 },
  { sym: "NVDA", name: "NVIDIA Corp.", prevClose: 190.22, last: 188.44, open: 189.55, high: 192.8, low: 187.9 },
  { sym: "AMD", name: "Advanced Micro", prevClose: 252.88, last: 258.92, open: 254.1, high: 259.75, low: 253.6 },
  { sym: "NFLX", name: "Netflix Inc.", prevClose: 1109.75, last: 1092.16, open: 1105.0, high: 1112.4, low: 1088.3 },
];

/** Prices the manual "add a holding" flow can look up, pooled from every portfolio. */
export const QUOTES: Record<string, number> = Object.fromEntries(
  PORTFOLIOS.flatMap((p) => p.holdings.map((hd) => [hd.sym, hd.last] as const))
);

export const DEFAULT_TAGS = ["core", "growth", "speculative", "income", "hedge"];

export const SNAPSHOT_LABEL = "Snapshot 16:00 ET";
