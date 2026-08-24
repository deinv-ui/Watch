import type { AllocationSlice } from "@/lib/calculations";
import { formatPercent } from "@/lib/format";

const COLOR: Record<string, string> = {
  equity: "var(--series)",
  "fixed-income": "var(--cat1)",
  cash: "var(--cat-cash)",
};

export function AssetMix({ mix }: { mix: AllocationSlice[] }) {
  return (
    <section className="rounded-md border border-border bg-card shadow-[var(--shadow-terminal)]">
      <div className="border-b border-border p-4.5 sm:px-5">
        <h2 className="text-[0.9375rem] font-semibold">Asset mix</h2>
        <p className="mt-0.5 text-xs text-muted-foreground">Equity, fixed income and idle cash.</p>
      </div>
      <div className="flex flex-col gap-1 p-4.5 sm:px-5">
        {mix.map((slice) => (
          <div key={slice.key} className="grid grid-cols-[7rem_minmax(0,1fr)_4rem] items-center gap-3.5 py-2">
            <span className="text-sm font-medium">{slice.label}</span>
            <div className="h-2 overflow-hidden rounded-full bg-track">
              <span
                className="block h-full rounded-full"
                style={{ width: `${Math.max(slice.pct * 100, 1)}%`, background: COLOR[slice.key] }}
              />
            </div>
            <span className="text-right font-mono text-xs font-mono-num">{formatPercent(slice.pct)}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
