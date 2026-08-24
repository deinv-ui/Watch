import type { HoldingMetrics } from "@/lib/calculations";
import { formatCurrency, formatSigned } from "@/lib/format";
import { cn } from "@/lib/utils";

export function Contribution({ holdings }: { holdings: HoldingMetrics[] }) {
  const sorted = [...holdings].sort((a, b) => b.unrealizedAbs - a.unrealizedAbs);
  const maxAbs = Math.max(...sorted.map((h) => Math.abs(h.unrealizedAbs)), 1);

  return (
    <section className="rounded-md border border-border bg-card shadow-[var(--shadow-terminal)]">
      <div className="border-b border-border p-4.5 sm:px-5">
        <h2 className="text-[0.9375rem] font-semibold">What drove the return</h2>
        <p className="mt-0.5 text-xs text-muted-foreground">
          Each position&rsquo;s unrealised gain or loss, measured from the zero line.
        </p>
      </div>
      <div className="flex flex-col p-4.5 sm:px-5">
        {sorted.map((hm) => {
          const isGain = hm.unrealizedAbs >= 0;
          const widthPct = (Math.abs(hm.unrealizedAbs) / maxAbs) * 50;
          return (
            <div key={hm.holding.id} className="grid grid-cols-[5.5rem_minmax(0,1fr)_7rem] items-center gap-3.5 py-1.5">
              <span className="font-mono text-xs font-semibold">{hm.holding.sym}</span>
              <div className="relative h-5.5">
                <span aria-hidden="true" className="absolute top-[-0.4rem] bottom-[-0.4rem] left-1/2 w-px -translate-x-1/2 bg-baseline" />
                <span
                  aria-hidden="true"
                  className={cn("absolute top-1/2 h-3.5 -translate-y-1/2 rounded-[2px]", isGain ? "bg-up" : "bg-down")}
                  style={
                    isGain
                      ? { left: "50%", width: `${widthPct}%` }
                      : { right: "50%", width: `${widthPct}%` }
                  }
                />
              </div>
              <span className={cn("text-right font-mono text-xs font-mono-num", isGain ? "text-up-text" : "text-down-text")}>
                {formatSigned(hm.unrealizedAbs, formatCurrency)}
              </span>
            </div>
          );
        })}
        {sorted.length === 0 && <p className="py-4 text-center text-sm text-muted-foreground">No holdings yet.</p>}
      </div>
    </section>
  );
}
