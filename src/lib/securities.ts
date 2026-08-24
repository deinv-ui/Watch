import { PORTFOLIOS, WATCHLIST } from "./data";
import type { AssetKind, Holding, Region } from "./types";

export interface KnownSecurity {
  sym: string;
  name: string;
  sector: string;
  kind: AssetKind;
  region: Region;
  prevClose: number;
  last: number;
  open: number;
  high: number;
  low: number;
}

const REGISTRY = new Map<string, KnownSecurity>();

PORTFOLIOS.forEach((portfolio) => {
  portfolio.holdings.forEach((holding) => {
    REGISTRY.set(holding.sym, {
      sym: holding.sym,
      name: holding.name,
      sector: holding.sector,
      kind: holding.kind,
      region: holding.region,
      prevClose: holding.prevClose,
      last: holding.last,
      open: holding.open,
      high: holding.high,
      low: holding.low,
    });
  });
});

WATCHLIST.forEach((quote) => {
  if (REGISTRY.has(quote.sym)) return;
  REGISTRY.set(quote.sym, {
    sym: quote.sym,
    name: quote.name,
    sector: "Uncategorized",
    kind: "stock",
    region: "US",
    prevClose: quote.prevClose,
    last: quote.last,
    open: quote.open,
    high: quote.high,
    low: quote.low,
  });
});

/** Look up a symbol against the known demo universe (portfolios + watchlist). */
export function lookupSecurity(sym: string): KnownSecurity | null {
  return REGISTRY.get(sym.trim().toUpperCase()) ?? null;
}

/** Every symbol Watch knows about, held or merely watched. */
export const ALL_SECURITIES: KnownSecurity[] = Array.from(REGISTRY.values());

let generatedHoldingId = 0;

/**
 * Build a full Holding from a symbol + shares + avg cost. Known symbols pull
 * live-ish quote data from the demo universe; unknown ones get a flat quote
 * priced at cost, since there is nothing else to mark them against.
 */
export function buildHolding(sym: string, shares: number, avgCost: number, tags: string[]): Holding {
  generatedHoldingId += 1;
  const known = lookupSecurity(sym);
  const symbol = sym.trim().toUpperCase();
  if (known) {
    return {
      id: `staged-${generatedHoldingId}`,
      sym: known.sym,
      name: known.name,
      sector: known.sector,
      kind: known.kind,
      region: known.region,
      shares,
      avgCost,
      prevClose: known.prevClose,
      last: known.last,
      open: known.open,
      high: known.high,
      low: known.low,
      tags,
    };
  }
  return {
    id: `staged-${generatedHoldingId}`,
    sym: symbol,
    name: symbol,
    sector: "Uncategorized",
    kind: "stock",
    region: "US",
    shares,
    avgCost,
    prevClose: avgCost,
    last: avgCost,
    open: avgCost,
    high: avgCost,
    low: avgCost,
    tags,
  };
}
