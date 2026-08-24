import type { Finding, Holding, Portfolio, TimeRange } from "./types";

export interface HoldingMetrics {
  holding: Holding;
  costBasis: number;
  marketValue: number;
  dayChangeAbs: number;
  dayChangePct: number;
  unrealizedAbs: number;
  unrealizedPct: number;
  weight: number;
}

export interface PortfolioMetrics {
  totalValue: number;
  investedValue: number;
  cash: number;
  dayChangeAbs: number;
  dayChangePct: number;
  totalReturnAbs: number;
  totalReturnPct: number;
  costBasis: number;
  holdings: HoldingMetrics[];
  best: HoldingMetrics | null;
}

export function computePortfolioMetrics(portfolio: Portfolio): PortfolioMetrics {
  const investedValue = portfolio.holdings.reduce((sum, hd) => sum + hd.shares * hd.last, 0);
  const totalValue = investedValue + portfolio.cash;
  const costBasis = portfolio.holdings.reduce((sum, hd) => sum + hd.shares * hd.avgCost, 0);
  const dayChangeAbs = portfolio.holdings.reduce((sum, hd) => sum + hd.shares * (hd.last - hd.prevClose), 0);
  const prevInvested = investedValue - dayChangeAbs;
  const prevTotal = prevInvested + portfolio.cash;
  const dayChangePct = prevTotal > 0 ? dayChangeAbs / prevTotal : 0;
  const totalReturnAbs = investedValue - costBasis;
  const totalReturnPct = costBasis > 0 ? totalReturnAbs / costBasis : 0;

  const holdings: HoldingMetrics[] = portfolio.holdings.map((holding) => {
    const marketValue = holding.shares * holding.last;
    const hCostBasis = holding.shares * holding.avgCost;
    const hDayChangeAbs = holding.shares * (holding.last - holding.prevClose);
    return {
      holding,
      costBasis: hCostBasis,
      marketValue,
      dayChangeAbs: hDayChangeAbs,
      dayChangePct: holding.prevClose > 0 ? (holding.last - holding.prevClose) / holding.prevClose : 0,
      unrealizedAbs: marketValue - hCostBasis,
      unrealizedPct: hCostBasis > 0 ? (marketValue - hCostBasis) / hCostBasis : 0,
      weight: totalValue > 0 ? marketValue / totalValue : 0,
    };
  });

  const best = holdings.reduce<HoldingMetrics | null>((acc, cur) => {
    if (!acc || cur.dayChangePct > acc.dayChangePct) return cur;
    return acc;
  }, null);

  return {
    totalValue,
    investedValue,
    cash: portfolio.cash,
    dayChangeAbs,
    dayChangePct,
    totalReturnAbs,
    totalReturnPct,
    costBasis,
    holdings,
    best,
  };
}

export interface AllocationSlice {
  key: string;
  label: string;
  value: number;
  pct: number;
}

export function computeSectorAllocation(metrics: PortfolioMetrics): AllocationSlice[] {
  const bySector = new Map<string, number>();
  metrics.holdings.forEach((hm) => {
    bySector.set(hm.holding.sector, (bySector.get(hm.holding.sector) ?? 0) + hm.marketValue);
  });
  if (metrics.cash > 0) bySector.set("Cash", (bySector.get("Cash") ?? 0) + metrics.cash);

  return Array.from(bySector.entries())
    .map(([key, value]) => ({
      key,
      label: key,
      value,
      pct: metrics.totalValue > 0 ? value / metrics.totalValue : 0,
    }))
    .sort((a, b) => b.value - a.value);
}

export function computeAssetMix(metrics: PortfolioMetrics): AllocationSlice[] {
  let equity = 0;
  let fixedIncome = 0;
  metrics.holdings.forEach((hm) => {
    if (hm.holding.kind === "bond") fixedIncome += hm.marketValue;
    else equity += hm.marketValue;
  });
  const slices: AllocationSlice[] = [
    { key: "equity", label: "Equity", value: equity, pct: metrics.totalValue > 0 ? equity / metrics.totalValue : 0 },
    {
      key: "fixed-income",
      label: "Fixed income",
      value: fixedIncome,
      pct: metrics.totalValue > 0 ? fixedIncome / metrics.totalValue : 0,
    },
    { key: "cash", label: "Cash", value: metrics.cash, pct: metrics.totalValue > 0 ? metrics.cash / metrics.totalValue : 0 },
  ];
  return slices.filter((s) => s.value > 0);
}

const CONCENTRATION_SINGLE = 0.25;
const CONCENTRATION_SECTOR = 0.4;
const CASH_DRAG = 0.2;

export function generateFindings(metrics: PortfolioMetrics, sectors: AllocationSlice[]): Finding[] {
  const findings: Finding[] = [];

  const largest = metrics.holdings.reduce<HoldingMetrics | null>((acc, cur) => {
    if (!acc || cur.weight > acc.weight) return cur;
    return acc;
  }, null);
  if (largest && largest.weight >= CONCENTRATION_SINGLE) {
    findings.push({
      id: "concentration-single",
      level: "critical",
      icon: "!",
      title: "Single-name concentration",
      body: `${largest.holding.sym} is ${(largest.weight * 100).toFixed(1)}% of the portfolio, above the ${(
        CONCENTRATION_SINGLE * 100
      ).toFixed(0)}% convention. A large move here dominates the total.`,
    });
  }

  const topSector = sectors[0];
  if (topSector && topSector.key !== "Cash" && topSector.pct >= CONCENTRATION_SECTOR) {
    findings.push({
      id: "concentration-sector",
      level: "critical",
      icon: "!",
      title: "Sector concentration",
      body: `${topSector.label} makes up ${(topSector.pct * 100).toFixed(1)}% of the portfolio, above the ${(
        CONCENTRATION_SECTOR * 100
      ).toFixed(0)}% convention.`,
    });
  }

  const cashPct = metrics.totalValue > 0 ? metrics.cash / metrics.totalValue : 0;
  if (cashPct >= CASH_DRAG) {
    findings.push({
      id: "cash-drag",
      level: "watch",
      icon: "$",
      title: "Cash is a large share of the book",
      body: `${(cashPct * 100).toFixed(1)}% of the portfolio is sitting in cash. Fine if that is deliberate dry powder, a drag otherwise.`,
    });
  }

  const losers = metrics.holdings.filter((hm) => hm.unrealizedPct < -0.1);
  if (losers.length > 0) {
    const worst = losers.reduce((a, b) => (b.unrealizedPct < a.unrealizedPct ? b : a));
    findings.push({
      id: "underwater",
      level: "watch",
      icon: "↓",
      title: "A position is well underwater",
      body: `${worst.holding.sym} is down ${Math.abs(worst.unrealizedPct * 100).toFixed(
        1
      )}% from cost — worth a deliberate decision to hold or cut, rather than drift.`,
    });
  }

  if (findings.filter((f) => f.level === "critical").length === 0) {
    findings.push({
      id: "diversified",
      level: "healthy",
      icon: "✓",
      title: "No single position dominates",
      body: `The largest position is ${largest ? (largest.weight * 100).toFixed(1) : "0"}% of the book, and no sector clears the ${(
        CONCENTRATION_SECTOR * 100
      ).toFixed(0)}% convention.`,
    });
  }

  return findings;
}

/* ---------------------------------------------------------------------
   Deterministic demo series for charts.
   Prices are a frozen snapshot, so history is synthesised from a seeded
   PRNG that always lands on today's actual total — not live market data.
   --------------------------------------------------------------------- */

function mulberry32(seed: number) {
  let a = seed;
  return function random() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hashSeed(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i += 1) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return hash;
}

const RANGE_POINTS: Record<TimeRange, number> = {
  "1D": 26,
  "1W": 28,
  "1M": 30,
  "3M": 36,
  "1Y": 48,
  ALL: 60,
};

const RANGE_VOLATILITY: Record<TimeRange, number> = {
  "1D": 0.0028,
  "1W": 0.006,
  "1M": 0.011,
  "3M": 0.018,
  "1Y": 0.03,
  ALL: 0.045,
};

export interface SeriesPoint {
  t: number;
  value: number;
}

export function generateSeries(seedKey: string, range: TimeRange, endValue: number): SeriesPoint[] {
  const points = RANGE_POINTS[range];
  const vol = RANGE_VOLATILITY[range];
  const rand = mulberry32(hashSeed(`${seedKey}:${range}`));

  const walk: number[] = [endValue];
  for (let i = 1; i < points; i += 1) {
    const prev = walk[i - 1];
    const drift = (rand() - 0.47) * vol * prev;
    walk.push(prev - drift);
  }
  walk.reverse();

  const drift = endValue - walk[walk.length - 1];
  const adjusted = walk.map((v, i) => v + (drift * i) / (walk.length - 1));

  return adjusted.map((value, i) => ({ t: i, value: Math.max(0, value) }));
}

export function generateSparkline(seedKey: string, endValue: number, points = 14): SeriesPoint[] {
  const rand = mulberry32(hashSeed(`spark:${seedKey}`));
  const walk: number[] = [endValue];
  for (let i = 1; i < points; i += 1) {
    const prev = walk[i - 1];
    walk.push(prev - (rand() - 0.5) * 0.02 * prev);
  }
  walk.reverse();
  const drift = endValue - walk[walk.length - 1];
  return walk.map((v, i) => ({ t: i, value: v + (drift * i) / (walk.length - 1) }));
}
