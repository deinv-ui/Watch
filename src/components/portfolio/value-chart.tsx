"use client";

import { useId, useMemo, useRef, useState } from "react";
import { generateSeries } from "@/lib/calculations";
import { formatCurrency } from "@/lib/format";
import type { TimeRange } from "@/lib/types";
import { RangeToggle } from "@/components/common/range-toggle";
import { DeltaBadge } from "@/components/common/delta-badge";

const VB_W = 1000;
const VB_H = 220;
const PAD_Y = 12;

const RANGE_LABEL: Record<TimeRange, string> = {
  "1D": "Today",
  "1W": "Past week",
  "1M": "Past month",
  "3M": "Past 3 months",
  "1Y": "Past year",
  ALL: "All time",
};

export function ValueChart({ seedKey, totalValue }: { seedKey: string; totalValue: number }) {
  const [range, setRange] = useState<TimeRange>("1D");
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const gradientId = useId();

  const series = useMemo(() => generateSeries(seedKey, range, totalValue), [seedKey, range, totalValue]);

  const { min, max } = useMemo(() => {
    const values = series.map((p) => p.value);
    return { min: Math.min(...values), max: Math.max(...values) };
  }, [series]);

  const span = max - min || 1;
  const points = useMemo(
    () =>
      series.map((p, i) => {
        const x = (i / (series.length - 1)) * VB_W;
        const y = VB_H - PAD_Y - ((p.value - min) / span) * (VB_H - PAD_Y * 2);
        return { x, y, value: p.value };
      }),
    [series, min, span]
  );

  const linePath = points.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(" ");
  const areaPath = `${linePath} L${VB_W},${VB_H} L0,${VB_H} Z`;

  const periodChange = series.length > 1 ? series[series.length - 1].value - series[0].value : 0;
  const periodChangePct = series[0]?.value ? periodChange / series[0].value : 0;

  const active = hoverIndex != null ? points[hoverIndex] : null;

  function handlePointerMove(event: React.PointerEvent<SVGSVGElement>) {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const fraction = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    const index = Math.round(fraction * (series.length - 1));
    setHoverIndex(index);
  }

  return (
    <section className="rounded-md border border-border bg-card shadow-[var(--shadow-terminal)]">
      <div className="flex flex-wrap items-end justify-between gap-4 p-4.5 pb-2 sm:p-5 sm:pb-2">
        <div>
          <p className="label-caps">Total portfolio value</p>
          <div className="mt-1 flex flex-wrap items-baseline gap-5">
            <div className="text-[clamp(2.25rem,5vw,3.25rem)] leading-none font-semibold tracking-tight font-mono-num">
              {formatCurrency(active ? active.value : totalValue)}
            </div>
            <div className="flex items-baseline gap-2 text-base font-medium">
              <DeltaBadge value={periodChangePct} kind="percent" />
              <span className="label-caps">{RANGE_LABEL[range]}</span>
            </div>
          </div>
        </div>
        <RangeToggle value={range} onChange={setRange} />
      </div>

      <div className="relative px-1 pb-1 sm:px-2">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${VB_W} ${VB_H}`}
          preserveAspectRatio="none"
          role="img"
          aria-label={`Portfolio value over ${RANGE_LABEL[range].toLowerCase()}`}
          tabIndex={0}
          className="block h-[220px] w-full touch-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          onPointerMove={handlePointerMove}
          onPointerLeave={() => setHoverIndex(null)}
        >
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--series)" stopOpacity="0.22" />
              <stop offset="100%" stopColor="var(--series)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={areaPath} fill={`url(#${gradientId})`} />
          <path d={linePath} fill="none" stroke="var(--series)" strokeWidth={2} vectorEffect="non-scaling-stroke" />
          {active && (
            <line
              x1={active.x}
              x2={active.x}
              y1={0}
              y2={VB_H}
              stroke="var(--baseline)"
              strokeWidth={1}
              vectorEffect="non-scaling-stroke"
            />
          )}
          {active && <circle cx={active.x} cy={active.y} r={4} fill="var(--series)" stroke="var(--surface)" strokeWidth={2} />}
        </svg>

        {active && hoverIndex != null && (
          <div
            className="pointer-events-none absolute top-2 z-10 -translate-x-1/2 rounded-md border border-border bg-popover px-2.5 py-1.5 shadow-lg"
            style={{ left: `${(active.x / VB_W) * 100}%` }}
          >
            <div className="label-caps">Point {hoverIndex + 1} of {series.length}</div>
            <div className="mt-0.5 font-mono text-[0.8125rem] font-medium font-mono-num">{formatCurrency(active.value)}</div>
          </div>
        )}
      </div>

      <details className="border-t border-border">
        <summary className="label-caps cursor-pointer px-4.5 py-2.5 hover:text-foreground sm:px-5">
          Show the plotted values as a table
        </summary>
        <div className="max-h-56 overflow-auto px-4.5 pb-4 sm:px-5">
          <table className="w-full border-collapse">
            <caption className="sr-only">Portfolio value at each plotted point</caption>
            <thead>
              <tr>
                <th scope="col" className="border-b border-border py-1.5 text-left font-mono text-[0.625rem] tracking-wider text-muted-foreground uppercase">
                  Point
                </th>
                <th scope="col" className="border-b border-border py-1.5 text-right font-mono text-[0.625rem] tracking-wider text-muted-foreground uppercase">
                  Value
                </th>
              </tr>
            </thead>
            <tbody>
              {series.map((p, i) => (
                <tr key={p.t}>
                  <td className="border-b border-grid py-1.5 text-left font-mono text-xs text-muted-foreground">{i + 1}</td>
                  <td className="border-b border-grid py-1.5 text-right font-mono text-xs font-mono-num">{formatCurrency(p.value)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </section>
  );
}
