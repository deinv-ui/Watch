"use client";

import { useMemo, useState } from "react";
import { ArrowDown, ArrowUp } from "lucide-react";
import type { HoldingMetrics, PortfolioMetrics } from "@/lib/calculations";
import { formatCurrency, formatPercent, formatShares } from "@/lib/format";
import { DeltaBadge } from "@/components/common/delta-badge";
import { cn } from "@/lib/utils";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

type SortKey = "sym" | "shares" | "avg" | "last" | "dayPct" | "mv" | "retPct" | "weight";

const COLUMNS: { key: SortKey; label: string }[] = [
  { key: "sym", label: "Symbol" },
  { key: "shares", label: "Shares" },
  { key: "avg", label: "Avg cost" },
  { key: "last", label: "Last" },
  { key: "dayPct", label: "Day" },
  { key: "mv", label: "Market value" },
  { key: "retPct", label: "Total return" },
  { key: "weight", label: "Weight" },
];

function sortValue(hm: HoldingMetrics, key: SortKey): number | string {
  switch (key) {
    case "sym":
      return hm.holding.sym;
    case "shares":
      return hm.holding.shares;
    case "avg":
      return hm.holding.avgCost;
    case "last":
      return hm.holding.last;
    case "dayPct":
      return hm.dayChangePct;
    case "mv":
      return hm.marketValue;
    case "retPct":
      return hm.unrealizedPct;
    case "weight":
      return hm.weight;
  }
}

export function HoldingsTable({ metrics, focusSym }: { metrics: PortfolioMetrics; focusSym?: string | null }) {
  const [sortKey, setSortKey] = useState<SortKey>("mv");
  const [descending, setDescending] = useState(true);

  const sorted = useMemo(() => {
    const rows = [...metrics.holdings];
    rows.sort((a, b) => {
      const av = sortValue(a, sortKey);
      const bv = sortValue(b, sortKey);
      const cmp = typeof av === "string" ? av.localeCompare(bv as string) : av - (bv as number);
      return descending ? -cmp : cmp;
    });
    return rows;
  }, [metrics.holdings, sortKey, descending]);

  function onSort(key: SortKey) {
    if (key === sortKey) {
      setDescending((d) => !d);
    } else {
      setSortKey(key);
      setDescending(true);
    }
  }

  return (
    <section className="rounded-md border border-border bg-card shadow-[var(--shadow-terminal)]">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border p-4.5 sm:px-5">
        <div>
          <h2 className="text-[0.9375rem] font-semibold">Holdings</h2>
          <p className="mt-0.5 text-xs text-muted-foreground">Sorted by market value. Click any column to re-sort.</p>
        </div>
        <span className="label-caps">{metrics.holdings.length} positions · {formatCurrency(metrics.investedValue)}</span>
      </div>

      <div className="overflow-x-auto">
        <Table className="min-w-[44rem]">
          <caption className="sr-only">
            Holdings with cost basis, current price, day change, market value, total return and portfolio weight
          </caption>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              {COLUMNS.map((col, i) => (
                <TableHead
                  key={col.key}
                  aria-sort={sortKey === col.key ? (descending ? "descending" : "ascending") : undefined}
                  className={cn(
                    "cursor-pointer font-mono text-[0.625rem] tracking-wider text-muted-foreground uppercase select-none hover:text-foreground",
                    i === 0 ? "text-left" : "text-right"
                  )}
                  onClick={() => onSort(col.key)}
                >
                  <span className={cn("inline-flex items-center gap-1", i > 0 && "flex-row-reverse")}>
                    {col.label}
                    {sortKey === col.key &&
                      (descending ? <ArrowDown className="size-3 text-brand" /> : <ArrowUp className="size-3 text-brand" />)}
                  </span>
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {sorted.map((hm) => (
              <TableRow
                key={hm.holding.id}
                id={`row-${hm.holding.sym}`}
                className={cn(focusSym === hm.holding.sym && "bg-brand-wash")}
              >
                <TableCell className="text-left">
                  <div className="flex flex-col gap-0.5">
                    <span className="font-mono text-[0.8125rem] font-semibold">{hm.holding.sym}</span>
                    <span className="text-[0.6875rem] text-muted-foreground">{hm.holding.name}</span>
                  </div>
                </TableCell>
                <TableCell className="text-right font-mono text-[0.8125rem] font-mono-num">
                  {formatShares(hm.holding.shares)}
                </TableCell>
                <TableCell className="text-right font-mono text-[0.8125rem] font-mono-num">
                  {formatCurrency(hm.holding.avgCost)}
                </TableCell>
                <TableCell className="text-right font-mono text-[0.8125rem] font-mono-num">
                  {formatCurrency(hm.holding.last)}
                </TableCell>
                <TableCell className="text-right">
                  <DeltaBadge value={hm.dayChangePct} className="justify-end" />
                </TableCell>
                <TableCell className="text-right font-mono text-[0.8125rem] font-mono-num">
                  {formatCurrency(hm.marketValue)}
                </TableCell>
                <TableCell className="text-right">
                  <DeltaBadge value={hm.unrealizedPct} className="justify-end" />
                </TableCell>
                <TableCell className="text-right font-mono text-[0.8125rem] font-mono-num">{formatPercent(hm.weight)}</TableCell>
              </TableRow>
            ))}
            {sorted.length === 0 && (
              <TableRow>
                <TableCell colSpan={8} className="py-8 text-center text-sm text-muted-foreground">
                  No holdings yet.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </section>
  );
}
