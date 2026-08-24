import type { AllocationSlice } from "@/lib/calculations";
import { formatCurrency, formatPercent } from "@/lib/format";

const PALETTE = ["var(--series)", "var(--cat1)", "var(--cat2)", "var(--cat3)"];

function colorFor(slice: AllocationSlice, index: number): string {
  if (slice.key === "Cash") return "var(--cat-cash)";
  return PALETTE[index % PALETTE.length];
}

export function SectorAllocation({ sectors }: { sectors: AllocationSlice[] }) {
  return (
    <section className="rounded-md border border-border bg-card shadow-[var(--shadow-terminal)]">
      <div className="border-b border-border p-4.5 sm:px-5">
        <h2 className="text-[0.9375rem] font-semibold">Where the money sits</h2>
        <p className="mt-0.5 text-xs text-muted-foreground">Share of total portfolio value, cash included.</p>
      </div>
      <div className="p-4.5 sm:px-5">
        <div role="img" aria-label="Sector allocation" className="flex h-9 w-full gap-0.5 overflow-hidden rounded-md bg-secondary">
          {sectors.map((slice, i) => (
            <span
              key={slice.key}
              style={{ width: `${Math.max(slice.pct * 100, 0.5)}%`, background: colorFor(slice, i) }}
              className="min-w-0.5"
              title={`${slice.label} — ${formatPercent(slice.pct)}`}
            />
          ))}
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
          {sectors.map((slice, i) => (
            <span key={slice.key} className="flex items-center gap-1.5">
              <span aria-hidden="true" className="block size-2.5 rounded-[2px]" style={{ background: colorFor(slice, i) }} />
              <span className="text-xs font-medium">{slice.label}</span>
              <span className="font-mono text-[0.6875rem] text-muted-foreground font-mono-num">{formatPercent(slice.pct)}</span>
            </span>
          ))}
        </div>
      </div>

      <details className="border-t border-border">
        <summary className="label-caps cursor-pointer px-4.5 py-2.5 hover:text-foreground sm:px-5">
          Show allocation as a table
        </summary>
        <div className="overflow-x-auto px-4.5 pb-4 sm:px-5">
          <table className="w-full border-collapse">
            <caption className="sr-only">Allocation by sector</caption>
            <thead>
              <tr>
                <th scope="col" className="border-b border-border py-1.5 text-left font-mono text-[0.625rem] tracking-wider text-muted-foreground uppercase">
                  Sector
                </th>
                <th scope="col" className="border-b border-border py-1.5 text-right font-mono text-[0.625rem] tracking-wider text-muted-foreground uppercase">
                  Value
                </th>
                <th scope="col" className="border-b border-border py-1.5 text-right font-mono text-[0.625rem] tracking-wider text-muted-foreground uppercase">
                  Weight
                </th>
              </tr>
            </thead>
            <tbody>
              {sectors.map((slice) => (
                <tr key={slice.key}>
                  <td className="border-b border-grid py-1.5 text-left text-xs">{slice.label}</td>
                  <td className="border-b border-grid py-1.5 text-right font-mono text-xs font-mono-num">
                    {formatCurrency(slice.value)}
                  </td>
                  <td className="border-b border-grid py-1.5 text-right font-mono text-xs font-mono-num">
                    {formatPercent(slice.pct)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </section>
  );
}
