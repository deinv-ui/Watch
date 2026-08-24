import { ArrowUp, ArrowDown, Minus } from "lucide-react";
import { cn } from "@/lib/utils";
import { deltaDirection, formatCurrency, formatPercent, formatSigned } from "@/lib/format";

interface DeltaBadgeProps {
  value: number;
  kind?: "percent" | "currency";
  className?: string;
  iconClassName?: string;
}

const ICONS = { up: ArrowUp, down: ArrowDown, flat: Minus } as const;

const COLOR_CLASS: Record<"up" | "down" | "flat", string> = {
  up: "text-up-text",
  down: "text-down-text",
  flat: "text-muted-foreground",
};

export function DeltaBadge({ value, kind = "percent", className, iconClassName }: DeltaBadgeProps) {
  const direction = deltaDirection(value);
  const Icon = ICONS[direction];
  const formatted = kind === "percent" ? formatSigned(value, formatPercent) : formatSigned(value, formatCurrency);

  return (
    <span className={cn("inline-flex items-baseline gap-1 font-medium font-mono-num", COLOR_CLASS[direction], className)}>
      <Icon className={cn("size-3 self-center", iconClassName)} aria-hidden="true" />
      {formatted}
    </span>
  );
}
