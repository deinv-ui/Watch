"use client";

import { useActivePortfolio } from "@/store/portfolio-store";
import { computeAssetMix, computePortfolioMetrics, computeSectorAllocation, generateFindings } from "@/lib/calculations";
import { formatCurrency } from "@/lib/format";
import { PageHeader } from "@/components/common/page-header";
import { FindingsList } from "@/components/analysis/findings-list";
import { SectorAllocation } from "@/components/analysis/sector-allocation";
import { AssetMix } from "@/components/analysis/asset-mix";
import { Contribution } from "@/components/analysis/contribution";

export default function AnalysisPage() {
  const portfolio = useActivePortfolio();
  const metrics = computePortfolioMetrics(portfolio);
  const sectors = computeSectorAllocation(metrics);
  const mix = computeAssetMix(metrics);
  const findings = generateFindings(metrics, sectors);

  const isEmpty = portfolio.holdings.length === 0;

  return (
    <div className="flex flex-col gap-5">
      <PageHeader
        title="Analysis"
        subtitle={`${portfolio.name} · ${formatCurrency(metrics.totalValue)} total`}
      />

      {isEmpty ? (
        <div className="rounded-md border border-dashed border-baseline bg-card p-10 text-center text-sm text-muted-foreground">
          Add holdings to {portfolio.name} to see allocation, concentration and return findings.
        </div>
      ) : (
        <>
          <FindingsList findings={findings} />
          <SectorAllocation sectors={sectors} />
          <AssetMix mix={mix} />
          <Contribution holdings={metrics.holdings} />
          <p className="max-w-[70ch] pb-2 text-xs leading-relaxed text-muted-foreground">
            Findings are rules of thumb applied to this snapshot, not advice. Concentration thresholds (25% single
            name, 40% single sector) are conventions, not law — a deliberate high-conviction book will trip them on
            purpose.
          </p>
        </>
      )}
    </div>
  );
}
