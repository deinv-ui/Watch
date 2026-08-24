import { cn } from "@/lib/utils";
import type { TimeRange } from "@/lib/types";

const RANGES: TimeRange[] = ["1D", "1W", "1M", "3M", "1Y", "ALL"];

export function RangeToggle({ value, onChange }: { value: TimeRange; onChange: (range: TimeRange) => void }) {
  return (
    <div role="group" aria-label="Time range" className="flex gap-0.5 rounded-md border border-border bg-card p-0.5">
      {RANGES.map((range) => (
        <button
          key={range}
          type="button"
          aria-pressed={value === range}
          onClick={() => onChange(range)}
          className={cn(
            "rounded-[3px] px-2.5 py-1.5 font-mono text-[0.6875rem] tracking-wide text-muted-foreground transition-colors hover:text-foreground",
            value === range && "bg-brand-wash font-medium text-foreground"
          )}
        >
          {range === "ALL" ? "All" : range}
        </button>
      ))}
    </div>
  );
}
