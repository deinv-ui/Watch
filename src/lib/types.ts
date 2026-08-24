export type AssetKind = "stock" | "etf" | "bond";
export type Region = "US" | "Intl";
export type TimeRange = "1D" | "1W" | "1M" | "3M" | "1Y" | "ALL";

export interface Holding {
  id: string;
  sym: string;
  name: string;
  sector: string;
  kind: AssetKind;
  region: Region;
  shares: number;
  avgCost: number;
  prevClose: number;
  last: number;
  open: number;
  high: number;
  low: number;
  tags: string[];
}

export interface Portfolio {
  id: string;
  name: string;
  cash: number;
  holdings: Holding[];
}

export interface WatchQuote {
  sym: string;
  name: string;
  prevClose: number;
  last: number;
  open: number;
  high: number;
  low: number;
}

/** A holding staged in the Add-a-holding flow, not yet committed to a portfolio. */
export interface StagedHolding {
  id: string;
  sym: string;
  shares: number;
  avgCost: number;
  purchaseDate: string | null;
  tags: string[];
}

export type FindingLevel = "critical" | "watch" | "healthy";

export interface Finding {
  id: string;
  level: FindingLevel;
  icon: string;
  title: string;
  body: string;
}

/** A parsed row from an imported CSV, before it is committed. */
export interface ImportRow {
  raw: Record<string, string>;
  sym: string | null;
  shares: number | null;
  avgCost: number | null;
  date: string | null;
  status: "ok" | "bad";
  reason?: string;
}

export type ImportField = "sym" | "shares" | "avgCost" | "date" | "ignore";
