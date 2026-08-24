"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Plus } from "lucide-react";
import { useActivePortfolio } from "@/store/portfolio-store";
import { computePortfolioMetrics } from "@/lib/calculations";
import { formatCurrency } from "@/lib/format";
import { WATCHLIST } from "@/lib/data";
import { PageHeader } from "@/components/common/page-header";
import { Button } from "@/components/ui/button";
import { ValueChart } from "@/components/portfolio/value-chart";
import { SummaryTiles } from "@/components/portfolio/summary-tiles";
import { HoldingsTable } from "@/components/portfolio/holdings-table";
import { Watchlist } from "@/components/portfolio/watchlist";
import { EmptyState } from "@/components/portfolio/empty-state";

export function PortfolioView() {
  const portfolio = useActivePortfolio();
  const metrics = computePortfolioMetrics(portfolio);
  const searchParams = useSearchParams();
  const focusSym = searchParams.get("focus");

  useEffect(() => {
    if (!focusSym) return;
    const el = document.getElementById(`row-${focusSym}`);
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [focusSym, portfolio.id]);

  const isEmpty = portfolio.holdings.length === 0 && portfolio.cash === 0;

  return (
    <div className="flex flex-col gap-5">
      <PageHeader
        title={portfolio.name}
        subtitle={`${portfolio.holdings.length} ${portfolio.holdings.length === 1 ? "position" : "positions"} · ${formatCurrency(
          metrics.totalValue
        )} total`}
        actions={
          <>
            <Button asChild size="sm" variant="outline">
              <Link href="/add">
                <Plus className="size-3.5" />
                Add holding
              </Link>
            </Button>
          </>
        }
      />

      {isEmpty ? (
        <EmptyState portfolioId={portfolio.id} portfolioName={portfolio.name} />
      ) : (
        <>
          <ValueChart seedKey={portfolio.id} totalValue={metrics.totalValue} />
          <SummaryTiles seedKey={portfolio.id} metrics={metrics} />
          <HoldingsTable metrics={metrics} focusSym={focusSym} />
          <Watchlist quotes={WATCHLIST} />
          <p className="max-w-[70ch] pb-2 text-xs leading-relaxed text-muted-foreground">
            Every figure is computed from one holdings table, so values, weights and totals always reconcile. Prices
            are a frozen demo snapshot — not live market data, and not investment advice.
          </p>
        </>
      )}
    </div>
  );
}
