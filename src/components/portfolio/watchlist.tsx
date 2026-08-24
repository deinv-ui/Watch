import Link from "next/link";
import { Plus } from "lucide-react";
import type { WatchQuote } from "@/lib/types";
import { deltaDirection, formatCurrency, formatSigned } from "@/lib/format";
import { cn } from "@/lib/utils";

function RangeBar({ quote }: { quote: WatchQuote }) {
  const domainMin = Math.min(quote.low, quote.prevClose, quote.last);
  const domainMax = Math.max(quote.high, quote.prevClose, quote.last);
  const span = domainMax - domainMin || 1;
  const pct = (v: number) => ((v - domainMin) / span) * 100;

  const prevPct = pct(quote.prevClose);
  const lastPct = pct(quote.last);
  const fillLeft = Math.min(prevPct, lastPct);
  const fillWidth = Math.abs(lastPct - prevPct);
  const direction = deltaDirection(quote.last - quote.prevClose);
  const fillColor = direction === "down" ? "var(--down)" : direction === "up" ? "var(--up)" : "var(--muted-foreground)";

  return (
    <div className="flex min-w-0 flex-1 items-center gap-2.5">
      <span className="flex-none font-mono text-[0.6875rem] text-muted-foreground font-mono-num">
        {formatCurrency(quote.low)}
      </span>
      <div className="relative h-5 min-w-20 flex-1">
        <div className="absolute top-1/2 right-0 left-0 h-1.5 -translate-y-1/2 rounded-[3px] bg-track" />
        <div
          className="absolute top-1/2 h-1.5 -translate-y-1/2 rounded-[3px]"
          style={{ left: `${fillLeft}%`, width: `${fillWidth}%`, background: fillColor }}
        />
        <div
          className="absolute top-1/2 h-[15px] w-0.5 -translate-x-1/2 -translate-y-1/2 rounded-[1px] bg-baseline"
          style={{ left: `${prevPct}%` }}
        />
        <div
          className="absolute top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full shadow-[0_0_0_2px_var(--surface)]"
          style={{ left: `${lastPct}%`, background: fillColor }}
        />
      </div>
      <span className="flex-none font-mono text-[0.6875rem] text-muted-foreground font-mono-num">
        {formatCurrency(quote.high)}
      </span>
    </div>
  );
}

export function Watchlist({ quotes }: { quotes: WatchQuote[] }) {
  return (
    <section className="rounded-md border border-border bg-card shadow-[var(--shadow-terminal)]">
      <div className="border-b border-border p-4.5 sm:px-5">
        <h2 className="text-[0.9375rem] font-semibold">Watchlist</h2>
        <p className="mt-0.5 text-xs text-muted-foreground">
          Each bar spans today&rsquo;s low to high. The fill runs from yesterday&rsquo;s close to the current price.
        </p>
      </div>

      <div className="flex flex-col">
        {quotes.map((quote) => {
          const direction = deltaDirection(quote.last - quote.prevClose);
          const changePct = (quote.last - quote.prevClose) / quote.prevClose;
          return (
            <div
              key={quote.sym}
              id={`row-${quote.sym}`}
              className="grid grid-cols-[8.5rem_minmax(0,1fr)_6.5rem_2rem] items-center gap-4 border-b border-grid px-4.5 py-3.5 last:border-b-0 hover:bg-brand-wash max-[720px]:grid-cols-[minmax(0,1fr)_auto] max-[720px]:gap-y-2.5 sm:px-5"
            >
              <div className="flex flex-col gap-0.5 max-[720px]:col-start-1 max-[720px]:row-start-1">
                <span className="font-mono text-[0.8125rem] font-semibold">{quote.sym}</span>
                <span className="text-[0.6875rem] text-muted-foreground">{quote.name}</span>
              </div>
              <div className="max-[720px]:col-span-2 max-[720px]:row-start-2">
                <RangeBar quote={quote} />
              </div>
              <div className="flex flex-col items-end gap-0.5 max-[720px]:col-start-2 max-[720px]:row-start-1">
                <span className="font-mono text-sm font-medium font-mono-num">{formatCurrency(quote.last)}</span>
                <span
                  className={cn(
                    "font-mono text-[0.6875rem] font-mono-num",
                    direction === "up" && "text-up-text",
                    direction === "down" && "text-down-text",
                    direction === "flat" && "text-muted-foreground"
                  )}
                >
                  {formatSigned(changePct * 100, (v) => `${v.toFixed(2)}%`)}
                </span>
              </div>
              <Link
                href={`/add?sym=${quote.sym}`}
                aria-label={`Add ${quote.sym} to a portfolio`}
                className="flex size-7 flex-none items-center justify-center justify-self-end rounded-md border border-border bg-secondary text-muted-foreground transition-colors hover:border-brand hover:bg-brand-wash hover:text-brand max-[720px]:col-start-2 max-[720px]:row-start-3 max-[720px]:justify-self-start"
              >
                <Plus className="size-3.5" />
              </Link>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-5 border-t border-border px-4.5 py-3 sm:px-5">
        <Legend swatch="bg-track" label="Day's range" />
        <Legend swatch="w-0.5 bg-baseline" label="Prev close" />
        <Legend swatch="bg-up" label="Up on the day" />
        <Legend swatch="bg-down" label="Down on the day" />
      </div>
    </section>
  );
}

function Legend({ swatch, label }: { swatch: string; label: string }) {
  return (
    <span className="flex items-center gap-1.5">
      <span aria-hidden="true" className={cn("block h-1.5 w-3.5 rounded-[3px]", swatch)} />
      <span className="label-caps">{label}</span>
    </span>
  );
}
