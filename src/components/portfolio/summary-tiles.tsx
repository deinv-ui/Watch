import type { PortfolioMetrics } from "@/lib/calculations";
import { deltaDirection, formatCurrency, formatPercent, formatSigned } from "@/lib/format";
import { DeltaBadge } from "@/components/common/delta-badge";
import { Sparkline } from "@/components/common/sparkline";

export function SummaryTiles({ seedKey, metrics }: { seedKey: string; metrics: PortfolioMetrics }) {
  const cashPct = metrics.totalValue > 0 ? metrics.cash / metrics.totalValue : 0;
  const best = metrics.best;

  return (
    <section aria-label="Portfolio summary" className="grid grid-cols-[repeat(auto-fit,minmax(13.5rem,1fr))] gap-4">
      <Tile label="Day change">
        <div className="my-1.5 text-2xl leading-tight font-semibold tracking-tight font-mono-num">
          {formatSigned(metrics.dayChangeAbs, formatCurrency)}
        </div>
        <div className="flex min-h-6 items-center justify-between gap-3">
          <DeltaBadge value={metrics.dayChangePct} />
          <Sparkline seedKey={`${seedKey}:day`} endValue={metrics.totalValue} direction={deltaDirection(metrics.dayChangePct)} />
        </div>
      </Tile>

      <Tile label="Total return">
        <div className="my-1.5 text-2xl leading-tight font-semibold tracking-tight font-mono-num">
          {formatSigned(metrics.totalReturnAbs, formatCurrency)}
        </div>
        <div className="flex min-h-6 items-center justify-between gap-3">
          <DeltaBadge value={metrics.totalReturnPct} />
          <Sparkline
            seedKey={`${seedKey}:ret`}
            endValue={metrics.investedValue}
            direction={deltaDirection(metrics.totalReturnPct)}
          />
        </div>
      </Tile>

      <Tile label="Cash available">
        <div className="my-1.5 text-2xl leading-tight font-semibold tracking-tight font-mono-num">
          {formatCurrency(metrics.cash)}
        </div>
        <div className="flex min-h-6 items-center text-xs text-muted-foreground">{formatPercent(cashPct)} of total</div>
      </Tile>

      <Tile label="Best today">
        <div className="my-1.5 text-2xl leading-tight font-semibold tracking-tight font-mono-num">
          {best ? best.holding.sym : "—"}
        </div>
        <div className="flex min-h-6 items-center gap-2">
          {best && <DeltaBadge value={best.dayChangePct} />}
          {best && <span className="text-xs text-muted-foreground">{best.holding.name}</span>}
        </div>
      </Tile>
    </section>
  );
}

function Tile({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="rounded-md border border-border bg-card p-4 shadow-[var(--shadow-terminal)]">
      <p className="label-caps">{label}</p>
      {children}
    </div>
  );
}
