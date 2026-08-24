"use client";

import { useMemo } from "react";
import { generateSparkline } from "@/lib/calculations";

export function Sparkline({
  seedKey,
  endValue,
  direction,
  width = 76,
  height = 24,
}: {
  seedKey: string;
  endValue: number;
  direction: "up" | "down" | "flat";
  width?: number;
  height?: number;
}) {
  const points = useMemo(() => generateSparkline(seedKey, endValue), [seedKey, endValue]);

  const { min, max } = useMemo(() => {
    const values = points.map((p) => p.value);
    return { min: Math.min(...values), max: Math.max(...values) };
  }, [points]);

  const span = max - min || 1;
  const path = points
    .map((p, i) => {
      const x = (i / (points.length - 1)) * width;
      const y = height - ((p.value - min) / span) * height;
      return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  const color = direction === "down" ? "var(--down)" : direction === "up" ? "var(--up)" : "var(--muted-foreground)";

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} aria-hidden="true" className="block flex-none">
      <path d={path} fill="none" stroke={color} strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
