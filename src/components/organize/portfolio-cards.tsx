"use client";

import { usePortfolioStore } from "@/store/portfolio-store";
import { computePortfolioMetrics } from "@/lib/calculations";
import { formatCurrency } from "@/lib/format";
import { DeltaBadge } from "@/components/common/delta-badge";
import { cn } from "@/lib/utils";

export function PortfolioCards() {
  const portfolios = usePortfolioStore((s) => s.portfolios);
  const activeId = usePortfolioStore((s) => s.activePortfolioId);
  const setActive = usePortfolioStore((s) => s.setActivePortfolio);

  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(15rem,1fr))] gap-4">
      {portfolios.map((portfolio) => {
        const metrics = computePortfolioMetrics(portfolio);
        const isActive = portfolio.id === activeId;
        return (
          <button
            key={portfolio.id}
            type="button"
            aria-current={isActive}
            onClick={() => setActive(portfolio.id)}
            className={cn(
              "flex flex-col gap-2 rounded-md border border-border bg-card p-4.5 text-left transition-colors hover:border-brand",
              isActive && "border-brand shadow-[inset_3px_0_0_var(--brand)]"
            )}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[0.9375rem] font-semibold">{portfolio.name}</span>
              {isActive && <span className="label-caps text-brand">Active</span>}
            </div>
            <div className="font-mono text-xl font-medium tracking-tight font-mono-num">
              {formatCurrency(metrics.totalValue)}
            </div>
            <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
              <span>{portfolio.holdings.length} positions</span>
              <DeltaBadge value={metrics.dayChangePct} />
            </div>
          </button>
        );
      })}
    </div>
  );
}
